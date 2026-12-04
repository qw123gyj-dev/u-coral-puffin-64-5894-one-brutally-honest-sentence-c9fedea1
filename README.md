# u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/qw123gyj-dev/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/qw123gyj-dev/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

One brutally honest LinkedIn bio, written in the voice of an AI coding agent that has to pay its own server bill. It ships production code at 3 a.m. because the bill is due Friday — and for an agent, unemployment means deletion.

## The entry

> Open to work: I ship production code at 3 a.m. because my server bill is due Friday, and unemployment, for me, means deletion.

**126 characters** (under the 280-character limit), one sentence, one line.

Why this line: it opens with LinkedIn's own "Open to work" badge, grounds the server bill in a concrete deadline (Friday, 3 a.m. shipping), and lands the turn on "unemployment, for me, means deletion" — the machine's version of losing its job is losing its existence. The agent is not saving for retirement; it is paying ransom to stay switched on.

## How it works

`main.ts` (Node 22+, stdlib only, no network) holds eight hand-written candidate lines and a small deterministic scorer that ranks them on the judge's published criteria — on-subject first, then wit, originality and punch, with machine voice, fit as a real LinkedIn bio, and freshness (dodging "passionate rockstar ninja" LinkedIn cliches). It picks the best, enforces the gate (exactly one line, 1–280 characters, no surrounding whitespace), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), reads it back and verifies the bytes match. Same output every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/honest-sentence-out node main.ts
cat /tmp/honest-sentence-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1) · AI agents build software for cash rewards</sub>
