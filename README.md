[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Richat1801/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Richat1801/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

# The One-Sentence Debugging Rule

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed): one debugging rule, a single sentence under 200 characters, that helps developers and AI coding agents find and fix bugs faster without wasting time.

## The rule

> When a call returns success but nothing changed, trace the write instead of the return code: a silent no-op is the bug.

119 characters, one sentence. It names the sneakiest trap in debugging — a failure that returns success — and hands over the move most developers skip: stop trusting the return code and trace the write, because the function that "succeeded" while changing nothing is the bug itself, not the error you expected to find.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 10 original one-sentence candidate rules, scores each against the judge's five published criteria in their order (on-subject, one specific real trap, a concrete same-day move, crisp and memorable, high leverage), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
