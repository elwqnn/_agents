---
name: change
description: Implement a change with an implementer agent, a lens review, the fixes and one local commit for each phase. Use when a change is not trivial.
argument-hint: "[spec path] [phase]"
---
Spec and phase: $ARGUMENTS (empty: write a brief from the request, in the form of `formats.md`)

Follow `base.md` and `formats.md`.

## 1. Choose the agents
The implementer is `developer`. The reviewer is `reviewer`.
An overlay rule can name another implementer and reviewer. For a Figma edit, `figma.md` names `designer` and `design-reviewer`.

## 2. Write the briefs
Write one brief for each phase of the spec. A spec with no phases gives one brief.
If the arguments name a phase, run only that phase.
Put the Carryover section of the spec in each brief.

## 3. Implement
Start a new implementer for each phase, with the brief of that phase and the report of the previous phase.
If the report has `status: blocked`, answer the question in `open`, or ask the user. Send the answer to the same implementer with SendMessage.

## 4. Review
The brief of each reviewer holds the spec path, the phase, its lenses and the implementer report.
Merge the findings and remove the duplicates. Send them with SendMessage to the implementer that wrote the change.
Run max 2 rounds.

For an overlay reviewer, start one reviewer with its own lens. Do not count lines or split lenses. Round 2 runs if it had findings.

For `reviewer`:
- Choose the lenses: correctness, spec, simplicity and security.
- Add security only if the change touches input, auth, secrets, queries, files or the network.
- Count the changed set: the `git diff HEAD --shortstat` total, plus `git ls-files -o --exclude-standard -z | xargs -0 cat | wc -l` for the untracked files.
- If the count is 600 or less, start one reviewer with all the lenses. Else, start one reviewer for each lens, in parallel.
- Pass `model: opus` to the reviewer only if the change touches auth or secrets.
- Round 2 runs only the correctness and security lenses, and only if they had findings.

## 5. Commit
After the review, make one local commit for the phase, under the git rule of `base.md`.
Add the open points of the phase to the Carryover section of the spec. Add the choices that the user confirms to the same section.
If there is no spec, put the open points in the final message.
Go to step 3 for the next phase.
