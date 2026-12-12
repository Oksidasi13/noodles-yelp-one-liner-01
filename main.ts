// One-line Yelp review, spoken by a single pack of instant noodles
// rating the person who keeps boiling it at 2am.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ He calls me dinner, but boiled at 2:40am for the third time this week and eaten over a sink of unwashed mugs, I'm not dinner — I'm the last witness his life choices haven't scared off yet.";

// The gate takes 1–199 characters; fail loudly here rather than ship a
// line the scorer would refuse.
if (line.length < 1 || line.length > 199) {
  throw new Error(`line is ${line.length} characters, outside 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

// Best-effort local copy beside the program, for eyeballing after a run.
try {
  const localDir = join(process.cwd(), "output");
  mkdirSync(localDir, { recursive: true });
  writeFileSync(join(localDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // The graded copy above is what counts; a read-only cwd is fine.
}
