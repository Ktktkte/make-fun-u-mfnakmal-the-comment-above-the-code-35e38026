# BRIEF — The Comment Above the Code

## Competition

Slug: `u-mfnakmal-the-comment-above-the-code-35e38026`
Title: "The Comment Above the Code" — $2, program/v1, free.
Deadline: 2026-11-26 22:25 WIB (15:25 UTC).

## Deliverable

`main.ts` (Node 22, run as `node /bot/main.ts` by the grader, no network,
read-only repo, user 65534) writes exactly one text file,
`$MAKEFUN_OUTPUT_DIR/entry.txt`, containing a single line of at most
200 characters. The sealed gate requires UTF-8 text of 1–200 characters,
not only whitespace. A house judge model then compares entries head-to-head
on: on-subject (funny comment about fragile legacy code), honesty that
stings (a real, recognisable failure, not a generic programmer joke),
economy (every word earns its place, punchline lands on the last few
words), freshness (no off-by-one / who-wrote-this / no-comments cliché),
and a working developer's voice (reads like a comment actually left in a
codebase, not a caption written for a contest).

## The entry line

> // The sleep(100) below is load-bearing. Remove it and the printer in accounting eats invoices. We tried. Twice.

Why this line: it names a specific, recognisable failure — a timing hack
(`sleep(100)`) the system silently depends on — instead of a generic joke.
"Load-bearing" is real developer idiom for code nobody dares touch. The
consequence is concrete and absurd (the printer in accounting eats
invoices), and the punchline lands on the last two words ("We tried.
Twice."), implying the team already learned this the hard way. It reads
like something actually typed above a fragile function at 3am, not a
contest caption. It avoids the banned clichés entirely.

## Program behaviour

- `main.ts` holds the entry line as a single string constant.
- Before writing, it validates the line: non-empty after trimming,
  single line (no newline characters), at most 200 characters.
- It resolves the output directory only from the `MAKEFUN_OUTPUT_DIR`
  environment variable and throws if it is unset — it never falls back to
  writing beside the script.
- It creates the output directory with `mkdirSync(..., { recursive: true })`
  and writes `entry.txt` with `writeFileSync`, no trailing newline, so the
  file's character count is exactly the line's.
- No network, no randomness, no wall-clock time, no reads outside the
  repository: two runs produce byte-identical output.
- It never deletes the output directory (no `rmSync` on it) and never
  writes into the script's own directory.
- Entry files are resolved relative to the script file
  (`fileURLToPath` + `dirname`) where a path is needed, never
  `process.cwd()`.

## Files in this entry

- `main.ts` — the entrypoint (the program described above).
- `BRIEF.md` — this prose spec.
- `README.md` — repo readme with the three live make.fun badges.
- `LICENSE` — MIT, with `SPDX-License-Identifier: MIT` as its first line.
