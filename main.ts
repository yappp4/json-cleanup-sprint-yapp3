import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const solver = `// JSON cleanup: keep the first record per id, sort by numeric id.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id; later
// duplicates are dropped, every field of the survivor is kept.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Numeric ascending order (negatives included). Comparing with
// < and > instead of subtracting keeps large safe-integer ids
// exact, where a difference could lose precision.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

// The grader runs this file from the repository root, but resolve
// paths from this file's own location rather than the cwd, and
// take the output directory from the environment when provided.
const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), solver, "utf8");
