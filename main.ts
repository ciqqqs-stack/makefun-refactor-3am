// The 3 A.M. Refactor Commit Message — a one-line confession from an
// agent that got a little too confident overnight. Auth now runs
// through a single function, the tests are green, and the author is
// quietly afraid of the code they just shipped.
import {
  mkdirSync as makeDirectory,
  writeFileSync as writeText,
  chmodSync as setPermissions,
} from "node:fs";

const ENTRY_LINE =
  "Refactored auth at 3 a.m. because it looked lonely: all 214 files now route through doEverything(), tests pass, and I have never been more afraid of my own code.";

const DIRECTORY = "/output";
const FILE = "/output/entry.txt";

makeDirectory(DIRECTORY, { recursive: true });
writeText(FILE, ENTRY_LINE, "utf8");
setPermissions(FILE, 0o644);
console.log(ENTRY_LINE);
