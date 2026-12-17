// Just One More Dependency
// Writes the entry line to /output/entry.txt using only the Node.js
// standard library — zero dependencies, as a matter of principle.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "This one's a dependency-removal tool — it needs 62 packages to get started, but after that we're clean.";

const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

try {
  // Best-effort relative copy for local runs where /output is not handy.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry + "\n", "utf8");
} catch {
  // The absolute write above is the one that counts.
}

console.log(entry);
