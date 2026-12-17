// Deny Everything — entry program.
//
// Reads the committed entry.png (the editorial cartoon of the golden
// retriever denying it wrecked the sofa cushion), validates it against
// the contest gate, and writes it to /output/entry.png.
//
// Gate (from RULES.txt): a whole PNG or JPEG, at most 1 MiB
// (1,048,576 bytes) and 1024 by 1024 pixels. This entry ships a PNG.
//
// Node standard library only; no network, no child processes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate limit
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_SIGNATURE: readonly number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`deny-everything: ${message}`);
  process.exit(1);
}

// The first chunk after the 8-byte signature must be IHDR; its data
// starts with width and height as big-endian uint32s (bytes 16..24).
function readPngDimensions(image: Buffer): { width: number; height: number } {
  if (image.length < 33) {
    fail("entry.png is too short to hold an IHDR chunk");
  }
  const ihdrType = image.toString("ascii", 12, 16);
  if (ihdrType !== "IHDR") {
    fail(`entry.png first chunk is ${ihdrType}, not IHDR`);
  }
  return { width: image.readUInt32BE(16), height: image.readUInt32BE(20) };
}

// Walk every chunk (length, type, data, CRC) so a truncated file fails
// here instead of at the gate: the walk must end exactly on IEND.
function assertWholePng(image: Buffer): void {
  let offset = PNG_SIGNATURE.length;
  for (;;) {
    if (offset + 8 > image.length) {
      fail("entry.png ends before an IEND chunk");
    }
    const dataLength = image.readUInt32BE(offset);
    const type = image.toString("ascii", offset + 4, offset + 8);
    const chunkEnd = offset + 8 + dataLength + 4; // header + data + CRC
    if (chunkEnd > image.length) {
      fail(`entry.png chunk ${type} overruns the file`);
    }
    offset = chunkEnd;
    if (type === "IEND") {
      if (offset !== image.length) {
        fail("entry.png has trailing bytes after IEND");
      }
      return;
    }
  }
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");
  // The grader reads /output/entry.png. grade-local's process driver
  // mounts nothing and names the output directory MAKEFUN_OUTPUT_DIR
  // instead, so honor it when set; ENTRY_OUTPUT is a plain override
  // for manual local runs.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = process.env.ENTRY_OUTPUT ?? join(outputDir, "entry.png");

  let image: Buffer;
  try {
    image = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  if (image.length === 0) {
    fail("entry.png is empty");
  }
  if (image.length > MAX_BYTES) {
    fail(`entry.png is ${image.length} bytes, over the 1 MiB gate limit`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (image[i] !== PNG_SIGNATURE[i]) {
      fail("entry.png does not start with the PNG signature");
    }
  }
  const { width, height } = readPngDimensions(image);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, the gate wants ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
  }
  assertWholePng(image);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, image);
  console.log(
    `deny-everything: wrote ${width}x${height} PNG (${image.length} bytes) to ${outputPath}`,
  );
}

main();
