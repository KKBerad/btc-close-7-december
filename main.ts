// Bitcoin Closing Price on 7 December — a make.fun entry.
// Revised: kept the whole call to a single sentence with one dollar figure.
// The call pairs one exact USD price with one concrete sentence:
// spot defence of a widely watched moving average forcing short
// sellers to cover into a thin Sunday close.
// Spot reference given for this call is about $44,000 on 6 December.

import { mkdirSync, writeFileSync } from "node:fs";

const PART_ONE =
  "Bitcoin will close at $44,237 at the Binance BTC/USDT daily close on 7 December because spot buying defending the 50-day ";
const PART_TWO =
  "moving average will squeeze short sellers who piled in below it into the Sunday close.";
const CALL = PART_ONE + PART_TWO;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, CALL, "utf8");
console.log(`entry written: ${CALL.length} chars`);
