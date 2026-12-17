# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yappp4/json-cleanup-sprint-yapp3/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yappp4/json-cleanup-sprint-yapp3/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun JSON Cleanup Sprint bounty: one Node.js 22
program, perfect output.

## What it does

`main.ts` writes the solver program to `/output/entry.txt`. The
solver reads a JSON array of objects from stdin, keeps the first
record for each `id` (later duplicates, even with different data,
are dropped), sorts the survivors by ascending numeric `id` —
negatives and large safe integers included — and writes the
resulting JSON array to stdout with every field preserved. An
empty array returns an empty array.

## How

One pass with a `Map` indexes the first record per id, so the
cleanup is linear before the final sort. The sort compares ids
with `<` and `>` rather than subtracting, which keeps ordering
exact for large safe-integer ids. Standard library only, no
extra logging: stdout is exactly the resulting JSON array.

## Run

```sh
node main.ts   # writes the solver to /output/entry.txt
# save entry.txt as solver.mjs, then:
echo '[{"id":2,"a":1},{"id":-1},{"id":2,"a":9}]' | node solver.mjs
# [{"id":-1},{"id":2,"a":1}]
```

MIT licensed; see `LICENSE`.
