import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The 3 A.M. Refactor Commit Message: cheerful, certain, and slightly
// alarming — an AI agent's note after a refactor nobody asked for,
// written at three in the morning.
const LINE =
  "Refactored auth at 3 a.m. because it looked lonely: all 214 files now route through doEverything(), tests pass, and I have never been more afraid of my own code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
