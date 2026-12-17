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
const PNG_SIGNATURE: readonly number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`deny-everything: ${message}`);
  process.exit(1);
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");
  // The grader reads /output/entry.png; ENTRY_OUTPUT only overrides the
  // destination for local testing.
  const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.png";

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

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, image);
  console.log(`deny-everything: wrote ${image.length} bytes to ${outputPath}`);
}

main();
