---
name: scope
description: Interview the user, then write a spec and a decision record. Use when the user types `/scope` or a skill names it.
argument-hint: "[--auto] <request> [then on new lines: cover: <list> | prefer: <preference> | kind: <sections> | round 1: <material or file path>]"
---
Request: $ARGUMENTS (empty: ask the user for the request)

Follow `base.md` and `formats.md`. Do not implement.

If the request starts with `--auto`, remove the flag and set `--auto`.
The request runs to the first option label. Each option starts a new line with its label.
The value of an option runs to the next label or to the end. If the caller does not give an option, use its default.
- `cover:` the cover list. Default: goal, users, files and modules touched, data and edge cases, constraints, checks, out of scope.
- `prefer:` the `--auto` preference. Default: the option that covers the widest scope.
- `kind:` the spec kind, as the sections "by kind" of `formats.md`. Default: none.
- `round 1:` what to show in round 1, as text or as a file path. Default: none.

## 1. Context
Run the `recall` skill on the request. Use its result in your questions.
Read the related code, so each question is specific to this codebase.

## 2. Questions
If `--auto` is set, do not ask the user. Follow step 3.
Ask the user with AskUserQuestion, in rounds of max 4 questions. Wait for the answers before the next round.
In round 1, show the round 1 material of the caller.
Cover each item of the cover list. Make each question stand alone, with its context and its options.
Do not ask obvious questions. Do not ask what `recall` or the code answers. Dig into the hard choices.
Stop when no question is open.

## 3. `--auto`
For each question that you would ask, choose an option on objective grounds, with the preference of the caller.
More work is not a reason to reject an option. Do not add a feature only to make the scope bigger.
Write each choice as a row with `by: auto`.

## 4. Write
Make a slug from the request: lowercase words with hyphens.
Write the spec to `<main checkout>/.agents/specs/<YYYY-MM-DD>-<slug>.md`, in the form of `formats.md`.
Write the Always sections, then the sections of the spec kind, then the Carryover section with `none`.
Never overwrite a spec. If the file exists, add a number to the slug, such as `-2`.
Write the decision record to `<main checkout>/.agents/decisions/<YYYY-MM-DD>-<slug>.md`, in the form of `formats.md`.
Use the slug of the spec for the decision record.
Run: the skill of the caller, else `scope`. Consequences: for each `by: auto` row, how to undo it.
Write each answer of the user as a row with `by: user`. Put the options that the user rejects in the row.
Put the path of the decision record in the Decisions section of the spec.

## 5. Return
If a skill called this skill, return the spec path and the decision record path. The caller decides the next step.
Else, show a summary of the spec to the user, and wait for the go.
