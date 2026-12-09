// The funniest thing your phone would say if it could talk.
//
// One line, in the phone's own voice. The joke is a single idea: the
// battery that has sat at 1% for twenty minutes stops begging for a
// charger and starts negotiating. The setup ("I've been at 1% for
// twenty minutes") earns the turn ("I'm holding you hostage"), and the
// line stays funny on a second read because every phone owner has
// lived it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been at 1% for twenty minutes — I'm not dying, I'm holding you hostage.";

// The entry gate, checked before anything is written: the file must be
// UTF-8 text of 1-200 characters, a single line, and more than
// whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

checkGate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
