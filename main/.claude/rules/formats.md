# Formats

## Decision
Write one decision record for each run that decides: `<main checkout>/.agents/decisions/<YYYY-MM-DD>-<slug>.md`.
Form: ADR (Michael Nygard).
- Title line, then `Date: <YYYY-MM-DD>. Run: <skill> <slug>. Spec: <path> | none.`
- `## Context`: 1 to 3 lines.
- `## Decisions`: a table with the columns `#`, topic, choice, reason, rejected options, by.
- `by`: `user`, `auto`, `autonomy` or `main session`.
- A rejected finding or a rejected option is a row with the choice `reject`.
- `## Consequences`: what changes. For each choice taken without the user, how to undo it.

```markdown
| # | Topic | Choice | Reason | Rejected options | By |
|---|---|---|---|---|---|
| 1 | Cache | `lru_cache` | The standard library covers the need. | A custom cache class | auto |
| 2 | Finding 3 | reject | The spec keeps this text. | Rewrite the skill | main session |
```

## Spec
Write the sections of a spec in this order:
- Always: Goal, Files, Acceptance criteria, Edge cases, Out of scope, Checks, Decisions.
  - Checks: the commands or steps that prove the acceptance criteria. Mark the fast checks.
  - Decisions: the path of the decision record.
- By kind, as data: Phases, Primitives, Conventions, Options, Figma nodes.
- Carryover: the last section. After each phase, the main session adds its open points and the choices that the user confirms.

A brief holds the spec path, the phase or the items, and the files in scope.
A brief for a `reviewer` also holds its lenses.

## Report
A worker returns its report as a fenced block of `key: value` lines.
- `status`: `done` or `blocked`.
- `files`: the changed files.
- `checks`: `<command>: pass|fail` for each check.
- `open`: the questions and the follow-ups.
- `context`: the new facts for `CONTEXT.md`.

Write `none` for an empty value. A role can add keys.

```
status: done
files: src/cache.py
checks: pytest tests/test_cache.py: pass
open: none
context: none
```

## Finding
Write each finding on one line: `<level> <lens> <location>: <problem>. Fix: <fix>.`
- Level, from SARIF 2.1.0: `error` blocks the change, `warning` is a change that the worker should make, `note` is optional.
- Location: `file:line`, a Figma node ID or a capture path.
- A caller can add `confidence: low|medium|high` and `evidence:`.

A review with no finding returns `none`.

```
warning correctness src/cache.py:42: The cache has no size limit. Fix: Set maxsize to 1000.
```
