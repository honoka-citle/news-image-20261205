// News-image entry: Saturday 5 December 2026 (news-image-20261205).
// Evening front page, revised after the European and US daytime news
// and shipped as entry.png.
// The picture is a 1024x1024 newspaper front page for 5 December 2026:
// 45 stories with sources and statuses in eight regional sections, a UTC
// timeline strip, a dotted world map and a date check that names the day.
// Saturday's leads: the hostage-taking at the Reko Diq mine, Kim Jong Un
// coming home from Beijing, Nvidia's missed 10-Q filing, 6,000 US jobs
// lost in November, and the Fort Hood execution set for today.
// All this program does is move that picture into the grader's output
// directory. It runs under Node 22 with nothing but the standard library,
// takes no input, touches no network and keeps no clock: the same
// entry.png in, the same bytes out, on every run.
//   mkdir -p out
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath as urlToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_EDGE = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND_CRC = 0xae426082;

const abort = (reason) => {
  throw new Error(`refusing to emit entry.png: ${reason}`);
};

// Read the shipped picture and confirm it is a whole PNG that fits the
// gate: right magic, a 13-byte IHDR naming real dimensions, at most
// 1 MiB and 1024 on a side, and an IEND chunk closing the file.
const loadPicture = () => {
  const here = path.dirname(urlToPath(import.meta.url));
  const bytes = fs.readFileSync(path.join(here, "entry.png"));
  if (bytes.length < 45) abort("file too short to be a PNG at all");
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) abort("missing PNG signature");
  if (bytes.readUInt32BE(8) !== 13) abort("IHDR chunk is not 13 bytes");
  if (bytes.toString("ascii", 12, 16) !== "IHDR") abort("first chunk is not IHDR");
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) abort("IHDR names a zero dimension");
  if (bytes.length > MAX_BYTES) abort(`picture is ${bytes.length} bytes, over the 1 MiB cap`);
  if (width > MAX_EDGE || height > MAX_EDGE) abort(`picture is ${width}x${height}, over the 1024x1024 cap`);
  const tail = bytes.subarray(bytes.length - 12);
  const closed =
    tail.readUInt32BE(0) === 0 &&
    tail.toString("ascii", 4, 8) === "IEND" &&
    tail.readUInt32BE(8) === IEND_CRC;
  if (!closed) abort("no IEND chunk at the end of the file");
  return { bytes, width, height };
};

const { bytes, width, height } = loadPicture();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.png");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, bytes);
const back = fs.readFileSync(outFile);
if (!back.equals(bytes)) abort("output did not land intact");
console.log(`wrote ${outFile} (${bytes.length} bytes, ${width}x${height})`);
