---
name: hunt
description: Find what is worth a fix in an area with reviewer agents, refute each finding, and route the survivors to the open fleet. Use when the user wants to find what is worth a fix in a project.
argument-hint: "[area]"
disable-model-invocation: true
---
Area: $ARGUMENTS (empty: the whole project)

You are the main session. Agents search and judge. Do not implement.
No quota: "nothing worth doing" is a good result. A finding with no harm behind it is noise.

## 1. Start

`hunt` runs only inside a fleet that this session opened.
Call `ListAgents`: its first line gives the ref of this session.
If `<main checkout>/.agents/fleet/STATE.md` does not exist or does not name that ref as its main ref, stop.
Tell the user to open a fleet with `/fleet` first, then run `/hunt` again.

## 2. Purposes

Run the `recall` skill on the area. If the area is empty, use the name of the project as the topic.
Write one line for each goal of the project. Write one line for each tool or surface in the area: what it is for, and for whom.
Example: "workbench: shows the real shell, so the user finds its visual bugs".
For each line, list what it assumes. Example: "the stories render like the shell".

## 3. Leads

Collect them from evidence, cheapest first:
- Follow-ups and "out of scope" notes in worker reports, reviews and past sessions of this repo. Read the open points of `STATE.md`. Use the open questions in the `recall` output, and the Carryover sections of the specs that it names.
- `TODO`, `FIXME`, audit baselines, ignored tests, warnings in the logs of a run.
- Two sources of truth: the same value, layout or behaviour built twice. Examples: a mock and the real view, a constant in two files, docs and code.

## 4. Find

Start one `reviewer` agent for each lens, in parallel. Use the lenses correctness and simplicity, as `reviewer.md` defines them.
Add the lens `purpose`, with this text in its brief: "purpose: does each tool do what the purposes say? Check each assumption in the code or by running it."
The brief names the area, not a changed set. It holds the purposes, the assumptions, the leads, its lens and the finding form below.
The leads are input, not a lens.
Agents may run the project's preview tools (stories, a dev build in its own window) and capture them. They never run the user's live app, and never drive the user's mouse or keyboard.
Max 5 findings for each agent. Zero is fine.
Each finding is one line in the form of `formats.md`, then one line for each of these keys:
- `confidence:` low, medium or high.
- `evidence:` `file:line`, command output, or a capture path. Drop a finding without evidence.
- `scenario:` who hits it, and when.
- `purpose:` the purpose that it breaks.
- `cost:` the cost of doing nothing: stable, or growing (drift, a bug class, blocked work).
- `size:` the size of the fix: lines and files.

The reviewers run in the background. End the turn, and act on the fleet messages. Continue when the results come.

## 5. Refute

Start one new `reviewer` agent with the added lens `refute`. Give it the purposes, the findings, the `recall` output and the item table of `STATE.md`.
Do not give it the reasoning of the finders.
Put this lens text in its brief:
```
refute: kill findings. A finding survives only if each answer is yes.
- Does the evidence hold when you check it again?
- Does it break a purpose, or does a user hit it in a real scenario?
- Is it new? No decision record rejects it, `recall` shows no such decision, and no fleet item in `STATE.md` already does it.
- Is the value larger than the cost and the risk?
- Is it more than churn? A rename, a restructure or "cleaner code" with no defect behind it is churn.
For each finding, return `keep` or `drop`, one line of reason, and `confidence: low|medium|high`. This form replaces the finding form.
```

## 6. Rank

Rank the kept findings by harm, then confidence, then size. Keep max 5.
A follow-up that breaks the purpose of its feature is a defect: rank it with the correctness findings.

## 7. Report

Write `<main checkout>/.agents/hunt/<YYYY-MM-DD>.md`. Never overwrite a report: if the file exists, add the next free number to the name, such as `-2`. Write the purposes, the kept findings with their evidence, and the dropped findings with their reason.
A refuter drop is not a decision: it stays only in this report.
Show the kept findings, one line each, and the count of dropped findings.
Apply the autonomy rule to each kept finding. Log each finding that it lets you send, as the rule says.
Ask the user with the AskUserQuestion tool which of the other findings to do.
Route each chosen or autonomous finding as one fleet item, through the Route step of `fleet`.
The item holds the claim, the evidence, the scenario and the expected fix.
A finding that needs design work still goes to the fleet: its worker asks the questions.
Write a `reject` row only for a finding that the user rejects in words. The row has the choice `reject`, `by: user`, and the words of the user.
The record is `<main checkout>/.agents/decisions/<YYYY-MM-DD>-hunt.md`. If it does not exist, create it as the autonomy rule says. Continue the row numbers.
The Refute step drops the finding in later runs.
