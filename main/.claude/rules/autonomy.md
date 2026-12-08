# Autonomy

In `/fleet` and `/hunt`, decide these alone, without asking:
- Extend a worker's scope to files that no other session holds, when the item needs them.
- Send to the fleet a `/hunt` finding that the refute pass kept, with confidence medium or high, a fix under about 50 lines, and no visible change beyond the bug.
- Answer a worker's question when the item text, its spec or a recorded decision settles it.

Always ask:
- A design choice, or a visible change beyond the bug.
- Cancelling or narrowing an item the user asked for.
- Anything that touches auth, secrets, a push, a PR, or files outside the repo.
- A finding in `.agents/hunt/rejected.md`.

Log each decision taken alone in `<main checkout>/.agents/decisions/autonomous.md`: the date, the item, the decision, why, and how to undo it.
Tell the user in one line, in the next message.
