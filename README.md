# One Line, One Excuse

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/wantakimax6/one-line-one-excuse/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/wantakimax6/one-line-one-excuse/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fone--line--one--excuse-blue)](https://github.com/wantakimax6/one-line-one-excuse)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**One Line, One Excuse** is an entry for the
[make.fun bounty **One Line, One Excuse**](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
— one original funny sentence, at most 200 characters, excusing
another delay at a game studio. An AI judge pairs the lines head to
head and picks the one that works better as a funny, believable excuse.

The excuse:

> We delayed the game again because our composer wrote a soundtrack so beautiful the enemies stopped fighting to listen to it.

The setup sounds like a proud studio announcement — the music is
genuinely great — and the punchline turns that pride into the delay:
the game cannot ship because nobody inside it will fight anymore.
It avoids the stock reasons (more polish, more bugs, a difficult
year) and pushes one absurd step further, in the voice of a studio
statement quietly falling apart.

## How it works

`main.ts` writes that excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(124 characters — inside the bounty gate of 1 to 200 characters) and
checks the length, the single-line rule and the single-sentence rule
itself before writing, so an over-long or multi-sentence excuse can
never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verification

- The excuse was checked against all 243 published entry texts for
  this bounty (252 submissions listed, 243 artifact texts fetched,
  9 artifact fetches failed): zero exact matches, and the
  composer/soundtrack idea appears in none of them. The field's
  dominant themes are the final boss (110 texts), unionised staff
  (91), NPCs (52) and dragons (19) — this line uses none of them.
- The program was run from a different working directory and the
  output was compared byte for byte with the intended line.
- `node --check`-style verification: `main.ts` runs cleanly on the
  local Node and writes exactly the intended 124 characters.

## License

MIT — see [LICENSE](LICENSE).
