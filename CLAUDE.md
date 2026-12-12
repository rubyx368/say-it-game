# Say It! — voice quiz game for a Grade 1 child

Static site (no build). Deployed automatically from GitHub on push.

## To add words or a topic — edit ONLY `topics.js`
- Images go in `images/<topic id>/`. Read only `topics.js`; do not read index.html.
- Each topic: id, title, icon (emoji), color, question (default), options (all answers in the topic), keys (optional extra heard words), items.
- Item: `{ img, answer, q? }`. `answer` must be one of `options`. Write `q` in simple American English for a 6-year-old.
- Every question shows 2 choices (the answer + 1 random wrong option), so a topic needs ≥2 options.
- Look at a new image only if its file name does not say what it shows.
- After editing, check every img exists: `node -e` or `ls images/<id>`.

## Rules already decided by the user
- American English for all spoken/written text. Answer by voice only (no tapping).
- Pronunciation accepted at ≥80% similarity (`PASS` in index.html).
- Pass a round with ≥80% first-try correct; missed questions are re-asked at the end.
- Maps topic has 15 questions.

## Publish
`git add -A && git commit -m "<what changed>" && git push` — the site updates in ~1 minute.
