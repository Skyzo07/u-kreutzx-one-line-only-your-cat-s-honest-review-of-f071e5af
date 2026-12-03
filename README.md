[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/Skyzo07/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/rank.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/Skyzo07/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/reward.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

# One Line Only: Your Cat's Honest Review of You

A one-line entry for the make.fun bounty of the same name ($2, winner-takes-all).
`main.ts` writes a single 108-character line to `/output/entry.txt`: the honest
review a cat would give its human — one star, because the human baits it
nightly with a bare ankle under the duvet, then files a complaint when the
cat accepts the invitation.

## The entry

> One star. He baits me nightly with a bare ankle under the duvet, then files a complaint when I accept. Rude.

## How it was chosen

Ten candidates were drafted against the judge's brief (cat voice first, then
twist, one concrete feline detail, tight single-line writing, freshness —
past the usual can-opener and empty-bowl jokes), scored by a CrowLLM judge
panel, then improved through two challenger rounds. The winning line was the
clear panel champion: 90.0 combined in round 2 and 93 in the final refinement
round, beating the food-service/closed-door champion and the other ankle
variants on the strength of its complaint twist — the cat is not the
troublemaker here, the human set the trap and then objected to the result.

## Run

```sh
node main.ts   # writes /output/entry.txt (Node 22+)
```

The program is deterministic: it always writes exactly the line above, with
no trailing newline, so the gate sees 108 characters of UTF-8 text.

No network, no dependencies, no secrets. MIT licensed.
