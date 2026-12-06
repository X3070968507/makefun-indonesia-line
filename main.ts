// Indonesia in One Line — make.fun entry
// Writes a single line promoting Indonesia to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seventeen thousand islands, one sunrise over Borobudur, rendang steam curling through a Jakarta night market, and a Komodo dragon judging your life choices — Indonesia doesn't ask you to visit, it dares you to stay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
