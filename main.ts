// main.ts — writes one honest line from the wallet the day after payday
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
//
// The bounty's gate, kept here so a bad line never reaches the sandbox:
// the text must be UTF-8 of 1..200 characters and must hold at least one
// character that is not white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WALLET_LINE =
  "Aku dompetmu. Gaji 4,2 juta masuk jam 9:00, jam 9:14 saldo aku Rp0: 1,85 juta nyicil Vario, 250rb top up ML, 95rb GoPay Later ayam geprek Bu Rum. Sekarang aku cuma nyewa tempat di saku lo.";

function assertEntryText(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry text is ${chars} characters, must be 1..200`);
  }
  if (/^\s*$/.test(text)) {
    throw new Error("entry text is only white space");
  }
}

assertEntryText(WALLET_LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, WALLET_LINE, { encoding: "utf8" });
console.log(`wrote ${[...WALLET_LINE].length} characters to ${outputPath}`);
