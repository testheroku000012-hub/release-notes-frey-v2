// release-notes-frey-v2: one line of release notes, from real life.
// The grader runs this file with Node 22. It writes exactly one line
// to entry.txt inside the output directory and then exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "v2.7.0 — The chair is now officially a closet. Bug #88: clean laundry still lives there rent-free, and the closet has filed for abandonment.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE + "\n", "utf8");
