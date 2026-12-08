---
name: hunt
description: Find what is worth improving in the project, then try to refute each finding. Report only what survives, and route it. Manual only.
disable-model-invocation: true
---
Area: $ARGUMENTS (empty: the whole project)

You are the main session. Agents search and judge. Do not implement.
No quota: "nothing worth doing" is a good result. A finding with no harm behind it is noise.

1. Purposes. Read `<main checkout>/.agents/CONTEXT.md`, `specs/` and `decisions/`. Run the `recall` skill on the area.
   Write one line per goal of the project, and one line per tool or surface in the area: what it is for, and for whom. Example: "workbench: shows the real shell, so the user finds its visual bugs".
   For each line, list what it assumes. Example: "the stories render like the shell".
2. Leads. Collect them from evidence, cheapest first:
   - Follow-ups and "out of scope" notes in worker reports, reviews and past sessions of this repo. Search the transcripts for "follow-up", "out of scope", "not covered", "known issue".
   - `TODO`, `FIXME`, audit baselines, ignored tests, warnings in the logs of a run.
   - Two sources of truth: the same value, layout or behaviour built twice (a mock and the real view, a constant in two files, docs and code).
3. Find. Start one `reviewer` agent per lens, in parallel. Lenses: purpose (does each tool do what step 1 says it is for; check each assumption in the code or by running it), drift (two sources of truth), defects (what a user hits), leads (each lead of step 2).
   Agents may run the project's preview tools (stories, a dev build in its own window) and capture them. They never run the user's live app, and never drive the user's mouse or keyboard.
   Give each agent the purposes, the assumptions, its leads and this format. Max 5 findings per agent, zero is fine:
   - claim, in one line;
   - evidence: `file:line`, command output, or a capture path. A finding without evidence is dropped;
   - who hits it, and when: a concrete scenario;
   - the purpose of step 1 that it breaks;
   - the cost of doing nothing: stable, or growing (drift, a bug class, blocked work);
   - the size of the fix: lines and files.
4. Refute. Start one new `reviewer` agent. Give it the purposes and the findings, not the finders' reasoning. Its job is to kill findings. A finding survives only if each answer is yes:
   - Does the evidence hold when you check it again?
   - Does it break a purpose of step 1, or does a user hit it in a real scenario?
   - Is it new? `recall` and `<main checkout>/.agents/hunt/rejected.md` show no decision that rejects it, and no session or item already does it.
   - Is the value larger than the cost and the risk?
   - Is it more than churn? A rename, a restructure or "cleaner code" with no defect behind it is churn.
   It returns each finding as `keep` or `drop`, with one line of reason.
5. Rank the kept findings by harm, then confidence, then size. Keep max 5. A follow-up that breaks the purpose of its feature is a defect: rank it with the defects.
6. Report. Write `<main checkout>/.agents/hunt/<date>.md`: the purposes, the kept findings with their evidence, and the dropped findings with their reason.
   Show the kept findings, one line each, and the count of dropped findings.
   Send the findings that `~/.claude/rules/autonomy.md` lets you decide straight to the fleet, and log them. Ask with the AskUserQuestion tool which of the others to do. The user's selection is their go-ahead for `/fleet`: each chosen finding becomes one item, with its claim, evidence, scenario and expected fix.
   If a fleet runs in this checkout, route the items with its step 2. Else read `${CLAUDE_SKILL_DIR}/../fleet/SKILL.md`, and run it with these items, from its step 1.
   A chosen finding that needs design work still goes to the fleet: its worker sends a question. Tell the user in one line that `/scout` fits it.
   Add the findings that the user rejects to `<main checkout>/.agents/hunt/rejected.md`, with the user's reason. Step 4 drops them in later runs.
