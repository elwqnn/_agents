---
name: distill
description: Rework an existing application on a few core concepts, each built once and reused in many places. Survey the code, list the duplications, propose a concept map, interview the user, and write a phased spec. Manual only.
disable-model-invocation: true
---
Request: $ARGUMENTS

The goal is few concepts, each built once and used in many places: one concept, many views.
Example: one event log serves the inbox, the company feed, the audit trail and the live stream. Before, 7 history tables did this work.
You are the main session. Agents survey the code. Do not implement.

If the request starts with `--auto`, remove the flag and do not ask me.
For each question you would ask, choose the best option yourself, on objective grounds. Prefer the option that removes the most duplications.
Write each choice, its reason and the options you rejected in the `Decisions` section of the spec.

## 1. Context

Read `<main checkout>/.agents/CONTEXT.md`, the specs, the decisions and the business rules docs. Run the `recall` skill on the request.
If the project has several repositories, list each one and its role: core, contracts, clients. The main checkout is the repository that holds the domain model. The agent files of the rework go there.

## 2. Inventory

Start `general-purpose` agents in parallel: one per repository, or one per layer (storage, backend, clients) of a large repository.
The agents change no code. Each agent writes `<main checkout>/.agents/reports/concept-inventory-<part>.md`, and gives the commit hash and the paths. It proposes nothing. It describes:
1. Storage: each table, collection or message type, with its purpose, key fields, owner and kind: current state, history, read state, configuration, cache or join.
2. Concept groups. Group the code by idea, not by module. Start from these groups, and add the groups of this app: history and logs, read state and notifications, levels and severities, statuses and workflows, comments, people and access, async work, soft delete, templates and overrides. For each group, give the tables, the writers, the types, the routes or RPCs, the screens and the gaps.
3. Duplications, numbered. For each: the idea, each copy with `file:line` or its symbol, and how the copies differ. Look for the same idea in two places: two enums of the same levels, a list in SQL and in code, a colour map per screen, two result stores, a status machine per feature, an author name copied as text.
4. Volume: the rows or messages that each main operation writes.
5. The best existing concept: a part that is already built once and used by 2 features or more. It is the model for the others.

Then write `<main checkout>/.agents/reports/concept-inventory.md`: the links to the parts, and the duplications that cross 2 parts.

## 3. Concept map

Draft the target concepts as a table: concept, what it replaces, what uses it. Then list what stays as it is.
A concept earns its place when each of these is true:
- It removes 2 duplications or more, or it serves 2 features or more. Else it is a rename.
- Its data has one owner and one write path. Each view reads that data; no view keeps a copy.
- Its variants are data (a `use`, a `kind`, a status set), not copies of code.
- It keeps the words of the users of the app.
Cross-cutting concepts come first, because the others use them. Examples: severity, subject (the thing that events and comments attach to), event, task (async work), archive (one soft delete form).

## 4. Interview

Interview me with the AskUserQuestion tool. Ask one round at a time, up to 4 questions per round. Show the concept map in the first round.
Do not ask obvious questions. Dig into the hard choices. They are often:
- Breadth: the full map now, or 2 concepts first.
- Merge: 2 features in one concept with 2 uses, or 2 concepts with shared parts.
- History: the event log as the only history next to the current-state tables, a log on top of the old tables, or full event sourcing.
- Records: each action with a field diff, or the business events only.
- Views: which views read each concept, and who sees what.
- Old data and compatibility: migrate or reset; keep or break the APIs, the contracts and the clients.
- Order: backend first and clients last, or each client works after each phase.
Stop when no question is open.

## 5. Spec

If `<main checkout>/.agents/SPEC.md` exists and its work is not done, ask me before you replace it.
Write `<main checkout>/.agents/SPEC.md` with these sections:
- Goal: the concept table.
- Sources: the inventory, the business rules, the earlier decisions.
- Constraints: compatibility, migrations, layer rules, and the loop of each phase: one `developer` brief, the lens review, one local commit.
- Concepts: one section per concept. Give its data, its one write path, its rules, and the tables, types and routes that go away.
- API changes, and contract changes when there are several repositories.
- Phases. Put the cross-cutting concepts first. Give one concept, or one tight group, per phase. Put the seed, the docs and the clients last. Each phase leaves its checks green. A phase that changes a shared contract names each repository in this order: contract, servers, clients.
- A last phase for the UI: a table that maps each concept to one shared component, and the screens rewritten on it.
- Files, acceptance criteria, edge cases, out of scope, verification.
  One acceptance criterion is required: each duplication of the inventory is removed, or is listed as kept with a reason.
- Decisions: number, topic, choice, reason, rejected options.

Show a summary of the spec, and wait for my go.

## 6. Phases

After my go, follow the workflow rule: one brief and one new `developer` per phase, the lens review, one local commit per phase and per repository.
Keep `<main checkout>/.agents/reports/concepts-carryover.md`. For each phase, write the open points it leaves for later and the choices that I confirm. Give this file to each phase brief.
In each phase that changes a rule or a module, update the business rules doc and `<main checkout>/.agents/CONTEXT.md`.
