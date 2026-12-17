# Deny Everything — Wasn't Me

Entry for [Deny Everything](https://make.fun/c/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f): one editorial cartoon of a golden retriever sitting proudly in the middle of a sofa cushion that has well and truly exploded, white fluff everywhere, both paws raised in an innocent shrug — the calm of a dog who is certain nothing happened.

[![rank](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/marwankickup/deny-everything-retriever/rank.svg)](https://make.fun/c/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)
[![reward](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/marwankickup/deny-everything-retriever/reward.svg)](https://make.fun/c/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)
[![competition](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f.svg)](https://make.fun/c/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)

## How it works

`main.ts` (Node standard library only) reads the committed `entry.png`, validates it against the contest gate — PNG signature, a whole chunk walk ending exactly on `IEND`, 1024×1024 dimensions from the `IHDR` header, and at most 1 MiB — then writes it to `/output/entry.png`. It fails loudly instead of emitting an image the gate would refuse.

## The picture

A golden retriever planted in the wreckage of a burst teal sofa cushion: torn fabric flaps open beneath it, a fountain of white stuffing still erupting behind its head, fluff on its nose, its head, the sofa arms and the rug. Chin high, heavy-lidded side-eye, both front paws up in a shrug, one small speech bubble: "Wasn't me."
