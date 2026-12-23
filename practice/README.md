# Practice

Interview prep, Dec 2026 onwards. Plan and pass tests live in Notion (SDE → Interview Prep — Master Index).

| Folder | What goes here |
| --- | --- |
| `practice/js` | Array drills, polyfills, output questions |
| `practice/lld` | Low-level design: ATM, parking lot, calendar, LRU |
| `notes/system-design` | One markdown file per design |
| `app/(questions)` | Machine coding builds |

DSA is practised on LeetCode (TypeScript). Accepted solutions sync to GitHub via LeetHub. LeetCode Premium problems are solved here instead, in `practice/dsa` (mark them Done in Notion by hand).

## Rules

- Write the solution yourself, no AI. Use AI only to review after.
- A file is done when its tests pass: `bun run test`
- Commit at the end of each day: `practice: day N - what you did`

## Run

```bash
bun run test                     # watch all tests
bun run test practice/js         # one folder
bunx vitest run practice/js/debounce # one file, once
```
