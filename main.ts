// Entry for make.fun "Sum up 5 December's world news in one image"
// (news-image-20261205), morning edition. Node 22, standard library only.
//
// The front page is pre-drawn and shipped as entry.png beside this file:
// a dense one-page newspaper for Saturday 5 December 2026 -- 45 sourced
// stories in regional sections (Europe, Asia-Pacific, the Middle East,
// the Americas, Africa, economy, science and sport), each with a source
// and a status, a UTC timeline of the day, a dotted world map and an
// explicit date check. Lead stories: militants take hostages at the
// Reko Diq mine in Pakistan, Kim Jong Un returns home from his first
// state visit to China, Nvidia misses its 10-Q deadline after finding
// material weaknesses in its controls, the US sheds 6,000 jobs in
// November, and the Fort Hood execution is due today at 1pm CST.
//
// This program only carries that picture to the grader's output: it reads
// entry.png, checks it is a whole PNG inside the gate's limits, and writes
// the exact same bytes to /output/entry.png (or $MAKEFUN_OUTPUT_DIR when
// set, for local runs). Same input, same output, every run: the morning
// edition is deterministic by construction, with no clock, no randomness
// and no network anywhere in the copy path.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BYTE_LIMIT = 1_048_576;
const EDGE_LIMIT = 1024;

// Every failure below is a hard stop, not a fallback: a half-written or
// oversized picture must never reach the grader, so each guard throws
// with the exact reason instead of writing a best-effort file.
function fail(message) {
  throw new Error(`entry.png failed its gate check: ${message}`);
}

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const picturePath = join(repoRoot, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

const picture = readFileSync(picturePath);

// A PNG starts with its 8-byte signature; width and height live in the
// IHDR chunk right after it (bytes 16-23, big-endian).
const SIGNATURE_BYTES = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPngFile =
  picture.length >= 24 &&
  SIGNATURE_BYTES.every((byte, i) => picture[i] === byte) &&
  picture.toString("latin1", 12, 16) === "IHDR";
if (!isPngFile) {
  fail("not a PNG file");
}
// The smallest whole PNG is its 8-byte signature plus a 25-byte IHDR
// chunk (4 length + 4 type + 13 data + 4 CRC) plus a 12-byte IEND chunk,
// and the IHDR length field itself must read 13.
if (picture.length < 45 || picture.readUInt32BE(8) !== 13) {
  fail("too small or malformed to be a whole PNG");
}
const pictureWidth = picture.readUInt32BE(16);
const pictureHeight = picture.readUInt32BE(20);
if (pictureWidth === 0 || pictureHeight === 0) {
  fail("zero dimension in its IHDR");
}
if (picture.length > BYTE_LIMIT) {
  fail(`${picture.length} bytes, over the 1 MiB cap`);
}
if (pictureWidth > EDGE_LIMIT || pictureHeight > EDGE_LIMIT) {
  fail(`${pictureWidth}x${pictureHeight}, over the 1024x1024 cap`);
}
// The gate reads every PNG chunk, so a truncated file is refused even when
// its header looks fine: the last 12 bytes must be the IEND chunk
// (length 0, type IEND, CRC 0xAE426082).
const lastChunk = picture.subarray(picture.length - 12);
const hasIendChunk =
  lastChunk.readUInt32BE(0) === 0 &&
  lastChunk.toString("latin1", 4, 8) === "IEND" &&
  lastChunk.readUInt32BE(8) === 0xae426082;
if (!hasIendChunk) {
  fail("missing its IEND chunk");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, picture);
// Verify the copy landed whole: the bytes on disk must match the source.
const writtenBack = readFileSync(outputPath);
if (!writtenBack.equals(picture)) {
  fail("did not copy to the output intact");
}
console.log(`wrote ${outputPath} (${picture.length} bytes, ${pictureWidth}x${pictureHeight})`);
