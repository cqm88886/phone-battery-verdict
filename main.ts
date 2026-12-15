// What Your Phone Battery Really Thinks of You Wins — make.fun entry
// The line: a battery at 3% watches its owner open the camera instead of
// finding a charger, and delivers its verdict deadpan.
// Prints the line and saves it to output/entry.txt in the current working
// directory. No external dependencies: only Node.js built-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Three percent left and you open the camera? Bold. Tell the charger I loved it, briefly.";

// Guard the bounty's shape before anything is written: one line, at most
// 25 words, and inside the 1-200 character entry limit.
function checkLine(text: string): void {
  if (text.includes("\n")) {
    throw new Error("the entry must be one line");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`the entry must be 1-200 characters, got ${text.length}`);
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    throw new Error(`the entry must be at most 25 words, got ${words}`);
  }
  // The brief fixes the scene: the battery speaks from its last 3%.
  if (!text.startsWith("Three percent")) {
    throw new Error("the battery must speak from its last three percent");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("the entry must have no stray spacing");
  }
}

function main(): void {
  checkLine(line);
  console.log(line);

  const outputDir: string = join(process.cwd(), "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
