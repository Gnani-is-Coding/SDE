---
description: Write revision notes (takeaways.md) for a machine-coding question folder
argument-hint: "[question folder name, e.g. timer]"
---

Write `takeaways.md` for the machine-coding question: **$1**

If `$1` is empty, infer the question from `git diff --name-only main...HEAD` — the folder under `app/(questions)/` with changes. If more than one, ask which.

## Read first, in this order

1. `app/(questions)/$1/question.md` — the spec. What was actually asked.
2. `app/(questions)/$1/review.md` — the review of the attempt, if it exists. This is the richest source: root causes are already named there.
3. `git log --oneline main...HEAD -- "app/(questions)/$1"` and `git diff main...HEAD -- "app/(questions)/$1"` — what was written, and in what order. First-commit-vs-final diff shows what was rewritten, which is where the real difficulty was.
4. The source files in the folder.
5. This conversation, if the question was solved or reviewed in it.
6. Past sessions: `grep -l "$1" ~/.claude/projects/-Users-gnani-Desktop-Dev-react-machine-coding-questions/*.jsonl` — if a session worked on this question, the stuck points are in it. Skim, don't dump.

Do not write a line you cannot source from one of those or from the interview below. No generic React advice.

## Then interview him — before writing anything

The files show *what* he built. They do not show what he tried and deleted, what he
googled, or what he was confused about. That is half the value of the doc. Ask.

Ground every question in something you actually read. Never ask a blank
"what was hard?" — he will say "nothing much" and the doc will be worthless.

Ask **4–6 questions, all in one message**, then wait. Pick from:

- Point at a rewrite in the diff: "`Clock.tsx` interval logic changed shape twice
  between commit 2 and 4 — what was the first approach, and what made you drop it?"
- Point at a spec requirement that came out weak or missing: "fastest/slowest lap
  never got built — ran out of time, or the lap data shape made it awkward?"
- Point at a review finding he may not accept: "review says store an origin
  timestamp, not a tick count. Did that click, or does it still feel like
  over-engineering for a 45-min round?"
- Time: "where did the 45 minutes actually go? What ate the most, and was it the
  part you expected?"
- The unknown-unknown: "what did you have to look up mid-build?" — anything looked
  up is by definition not memorised, and belongs in *Formulas worth memorising*.
- The judgement call: "anything you deliberately skipped and would skip again?"

Use `AskUserQuestion` when the answer is a pick from options; plain text otherwise.
One round of questions. If an answer opens something big, ask one follow-up, then stop.
If he says skip the questions, write the doc from the files alone and mark the
*What I got wrong last time* section `sourced from review only`.

## Rules

- Audience is Gnani, 6 months from now, re-attempting this question cold with 60 minutes on the clock. He does not want to re-read the review. He wants what he'd otherwise get wrong again.
- Every item earns its place by being **non-obvious**. If it's in any React tutorial, cut it.
- Specific over general: "store `startedAt` epoch + `accumulated`, derive elapsed on each frame" not "avoid state drift".
- Code snippets only when the shape is the lesson. Max ~10 lines each. Runnable, no pseudo-code.
- No praise, no encouragement, no summary of what the question was — `question.md` is right there.
- Under 120 lines total. If it's longer, it isn't takeaways, it's a review.
- Match the terse tone of `review.md`. Tables and bullets, not paragraphs.

## Structure

```markdown
# <Question> — takeaways

<one line: the single idea this question teaches. If forced to remember one sentence, this.>

## The core move
<The shape of the correct solution, 5–15 lines of code or a state-model sketch.
Not the whole solution — the part that, once known, makes the rest fall out.>

## Formulas / snippets worth memorising
<Reusable across questions. Format helpers, math, RAF loop, cleanup pattern.
Each with a one-line "use when". Skip the section if there are none.>

## Traps this question hides
| Trap | Why it bites | Fix |
<Edge cases the spec plants and an interviewer probes. From question.md's
constraints + edge-case sections. 3–6 rows.>

## What I got wrong last time
<From review.md, the diff, and his interview answers. Blunt, named by file:line
where useful. Root causes, not the nit list. 3–5 items max.
Each one: mistake, then **why he made it** — the why comes from his answers, in
his own framing. That line is what stops him repeating it.>

## Where the time went
<Only if the interview surfaced it. Where the clock actually drained vs where he
expected. One or two lines.>

## Had to look up
<Anything he googled mid-build. Not memorised = will be googled again = costs
minutes in the round. Each with the answer inline so next time he doesn't leave
the editor.>

## Transfers to
<Other questions in MACHINE-CODING-TODO.md that reuse this pattern. One line each.>

## 60-second self-check before calling it done
<Checklist of the things that must be true. Verifiable, not vibes:
"tab hidden 2 min, time still correct" not "handles background tabs".>
```

Drop any section that would be empty. Do not invent content to fill it.

## Then

- Write to `app/(questions)/$1/takeaways.md`.
- If it already exists, read it and merge — keep what still holds, revise what the new attempt disproved. Never silently overwrite.
- Print the file path and nothing else.
