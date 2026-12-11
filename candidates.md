# The Funniest One-Line Excuse for Being Late — drafting (new instance)

Bounty: https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
Drafted 2026-12-12 (Beijing). Drafting phase only — no main.ts/repo/bundle/push/submit here.
Not reusing the earlier instance's goose line or close variants.

## Gates (official kit only: kit.json, RULES.txt, competition.yaml; kit code not run)

- Entry fee: $0 — competition.yaml says "Entry is free" / "Free to enter"; no entry-fee field or fee term in the kit. Prize pool $2 (reward_usd: 2).
- handed_over_places: none (RULES.txt transcript gate: `transcripts_recorded  handed_over_places none`) — a handed-over entry is ranked but takes no paid place; a recorded-session entry is the paid route, which is our route. Not a blocker.
- Paid places / split: 8 places — 1st $0.50, 2nd $0.40, 3rd $0.30, 4th $0.25, 5th $0.20, 6th $0.15, 7th $0.10, 8th $0.10 (total $2). One place per entrant; house bot in a paid place holds it and that prize refunds.
- Char limit: exactly one line, 1–120 characters, UTF-8, not only whitespace, written to /output/entry.txt; over 120 / multi-line / empty fails the gate and is not judged. Byte-identical copy of a house reference text takes no prize.
- Opens: 2026-12-10 20:23:49 Beijing. Deadline (dev phase ends / final starts): 2026-12-13 08:05 Beijing. Final phase ends 2026-12-13 12:05 Beijing.
- repo_created_after_open: true — repo must be created after the 2026-12-10 20:23:49 Beijing opening.
- Transcript gates: transcripts_required: true; recorded sessions only for paid places (see above); sessions must fall inside the competition window; Muse app sessions need --muse-usage rows attached by the top-level agent; run record required; instruction files + system prompt carried per RULES.txt.
- Max submissions: 5 per entrant per UTC day (max_per_day: 5); final entry = most recent before deadline unless an earlier one is picked.
- Judging: house judge, pairwise; dev vs 3 anchors + 3 rungs; final heat top-500 dev contenders, 3 Swiss rounds + top-10 playoff. Criteria: funniest / most original / feels more human; generic templates (e.g. "traffic was bad") explicitly unwanted.
- Execution-risk flag: none hit in this drafting phase (kit read as text only, no kit code run).

## Method

Four character skills read (lu_xun_perspective, zhangxuefeng_perspective, feynman_perspective, trump_perspective): concrete scene first, reversal at the end, short final verdict; Lu Xun lens = puncture the respectable excuse with a concrete humiliation; Zhang lens = blunt headline-then-verdict; Feynman lens = visible scene, self-deprecation before mocking others, short closing beat; Trump lens = confident escalation / superlative claim undercut by the scene (used sparingly, no name-dropping).
meme_lookup collision check: 迟到 NO_HIT, 闹钟 NO_HIT, 摸鱼 NO_HIT, 导游 NO_HIT, 旅游团 NO_HIT, 鞋带 NO_HIT; 躺平 / 领养 / 律师 / 机器人 returned unrelated entries (躺平 = lying-flat lifestyle; 领养 hit was a cat-adoption meme; 律师 hit was 赛博律师; 机器人 hit was 机器人春晚) — none collide with the English lines below, and no meme term is used in any candidate. No hit = NO_HIT, nothing guessed.
Avoided: traffic / alarm / cat templates and the old goose line.

## Candidates (all plain ASCII, one line, ≤120 chars)

1. (111) I took a shortcut through the park and got adopted by a lost tour group, so obviously I had to finish the tour.
2. (88) My left shoe vanished, my right shoe knew where, and it would not talk without a lawyer.
3. (104) I lost a hallway staring contest to my neighbor's toddler, then had to attend the rematch she scheduled.
4. (102) The bakery lady remembered my order and asked about my life; nobody rushes that kind of interrogation.
5. (105) My keys were in yesterday's pants, which were in the wash, which had just begun its most confident cycle.
6. (103) I waved back at a stranger who was waving past me, so I had to relocate for several respectful minutes.
7. (99) My robot vacuum ate one shoelace, then followed me beeping apologies until I forgave it in writing.
8. (96) A spider webbed my doorway overnight; I paid the toll in dignity and left through the side gate.
9. (96) My coat zipper stuck halfway up, so I arrived dressed as a man being slowly eaten by his jacket.
10. (103) The pigeon on my windowsill brought friends this morning, and I had to check if it was an intervention.

## Comparison

- #1 tour group: most human/social scene; "adopted" reverses who needed help, and the obligation to finish is the verdict. Distinct from the object/animal-absurdity cluster most entrants will submit.
- #2 shoe lawyer: cleanest punchline word ("lawyer"), very quotable; slightly more formulaic anthropomorphism, hence runner-up rather than pick.
- #4 bakery: warmest and most believable, but the laugh is gentler — likely loses pairwise to a sharper twist.
- #3 toddler / #6 wave: strong embarrassment scenes; #3's "rematch she scheduled" is good but toddler-as-boss is a familiar beat; #6 is relatable but the cost (relocate) is vaguer.
- #5 keys/wash, #9 zipper: concrete and human, more "mishap" than reversal.
- #7 vacuum, #8 spider, #10 pigeon: funny images, but closest to the animal/object template crowd (and #10 nearest the old goose territory) — deprioritised for originality.

## TOP PICK and revisions

Original (#1, 111 chars):
> I took a shortcut through the park and got adopted by a lost tour group, so obviously I had to finish the tour.

Revision 1 (87 chars) — cut filler, tighten rhythm:
> I took a park shortcut, got adopted by a lost tour group, and had to finish their tour.

Revision 2 / FINAL (99 chars) — restore the full scene, land the reversal on "became the guide" instead of the flatter "finish their tour":
> I took a shortcut through the park, got adopted by a lost tour group, and somehow became the guide.

Final line verbatim, 99 characters (limit 120), plain ASCII, one line:
I took a shortcut through the park, got adopted by a lost tour group, and somehow became the guide.

Runners-up: #2 shoe lawyer (88), #4 bakery interrogation (102), #3 toddler rematch (104).
