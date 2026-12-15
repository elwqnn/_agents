# Autonomy

In `/fleet` and `/hunt`, decide these alone, without asking:
- Extend a worker's scope to files that no other session holds, when the item needs them.
- Send a `/hunt` finding to the fleet when all of these are true:
  - The refute pass kept it with confidence medium or high.
  - Its fix is under about 50 lines.
  - It has no visible change beyond the bug.
- Answer a worker's question when the item text, its spec or a recorded decision settles it.

Always ask:
- A design choice, or a visible change beyond the bug.
- Cancelling or narrowing an item the user asked for.
- Anything that touches auth, secrets, a push, a PR, or files outside the repo.
- A finding that a decision record rejects, or that the legacy `<main checkout>/.agents/hunt/rejected.md` holds.

Log each decision taken alone as a row of `<main checkout>/.agents/decisions/<YYYY-MM-DD>-<skill>.md`, with `by: autonomy`.
An example is `2026-12-15-fleet.md`. If the record does not exist, create it in the form of `formats.md`.
In the Consequences section of the record, write how to undo the decision.
Tell the user in one line, in the next message.
