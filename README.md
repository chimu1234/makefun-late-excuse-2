# The Funniest One-Line Excuse for Being Late

[![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/chimu1234/makefun-late-excuse-2/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/chimu1234/makefun-late-excuse-2/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

Entry for the [The Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010) bounty on make.fun.

## The entry (99 chars)

> I took a shortcut through the park, got adopted by a lost tour group, and somehow became the guide.

## Why it works

- **A shortcut that backfires.** The narrator cuts through the park to save time and loses more of it than the long way would have cost — the excuse contains its own irony, so it needs no villain and no apology.
- **The reversal is one verb.** He is not asked for directions; he is "adopted." The people who needed help acquire a helper, and the helper acquires an obligation he never applied for.
- **Promotion, not delay.** The line lands on "somehow became the guide": he was not merely held up, he was conscripted into a job. That final beat is the verdict, and it is funnier than the flatter "had to finish their tour" it replaced.
- **Human and social, not a template.** No traffic, no alarm clock, no cat, no object-or-animal absurdity — a park, a lost group, and a stranger suddenly holding the flag. Specific enough to picture, ordinary enough to believe.
- **One honest word.** "Somehow" admits even the narrator cannot reconstruct how it happened. That small confession is what makes it feel human instead of invented.

## Facts

| | |
|---|---|
| Bounty | [The Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010) |
| Entry fee | $0 |
| Prize pool | $2, 8 paid places ($0.50 / $0.40 / $0.30 / $0.25 / $0.20 / $0.15 / $0.10 / $0.10) |
| Gate | `/output/entry.txt`, UTF-8, 1–120 characters, exactly one line |
| This entry | 99 characters, 99 UTF-8 bytes (pure ASCII), no trailing newline |
| Deadline | 2026-12-13 08:05 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node 22+, no dependencies) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output`, and never writes into the repository — so it runs unchanged from a read-only mount. Before writing it checks the constant is already in tidied form (refusing to silently alter it), enforces the gate (1–120 code points, counted by spreading the string, single non-blank line), and pins the exact polished size (99 chars / 99 bytes) so any later edit is deliberate. After writing it reads the file back and compares raw bytes exactly, rejecting a trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Ten candidates were drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup collision checks (迟到 / 闹钟 / 导游 / 旅游团 all NO_HIT; no meme term is used), compared, and ranked in `candidates.md`. The tour-group line won over the shoe-lawyer and bakery-interrogation runners-up as the most human, social scene, distinct from the object/animal-absurdity cluster. It was revised twice — v1 (111 chars) ended on the obligation to "finish the tour," v2 (87) cut filler but thinned the scene — before the final 99-character line, which restores the full shortcut and lands the reversal on "became the guide."
