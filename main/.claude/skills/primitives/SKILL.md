---
name: primitives
description: Return an existing system to its primitives, extract its essence, and build it again in place with quality, standards and coherence. Few primitives, each built once and reused. One form for each convention, on an existing standard when one exists. Survey the code, list the duplications and the divergent conventions, propose a primitive map, interview the user, and write a phased spec. Manual only.
disable-model-invocation: true
---
Request: $ARGUMENTS

The goal is to return the system to its primitives. Extract its essence, then build it again in place: with quality, on standards, and coherent.
Use few primitives, each built once and used in many places: one primitive, many views. Use one form for each convention, everywhere.
Example: one event log serves the inbox, the company feed, the audit trail and the live stream. Before, 7 history tables did this work.
Convention example: each API error uses one form, RFC 9457 Problem Details. Before, 4 forms did this work.
You are the main session. Agents survey the code. Do not implement.

If the request starts with `--auto`, remove the flag and do not ask me.
For each question you would ask, choose the best option yourself, on objective grounds. Prefer the option that removes the most duplications and the most divergent forms.
Write each choice, its reason and the options you rejected in the `Decisions` section of the spec.

## 1. Context

Read `<main checkout>/.agents/CONTEXT.md`, the specs, the decisions and the business rules docs. Run the `recall` skill on the request.
If the project has several repositories, list each one and its role: core, contracts, clients. The main checkout is the repository that holds the domain model. The agent files of the rework go there.

## 2. Inventory

Start `general-purpose` agents in parallel: one per repository, or one per layer (storage, backend, clients) of a large repository.
The agents change no code. Each agent writes `<main checkout>/.agents/reports/primitive-inventory-<part>.md`, and gives the commit hash and the paths. It proposes nothing. It describes:
1. Storage: each table, collection or message type, with its purpose, key fields, owner and kind: current state, history, read state, configuration, cache or join.
2. Idea groups. Group the code by idea, not by module. Start from these groups, and add the groups of this app: history and logs, read state and notifications, levels and severities, statuses and workflows, comments, people and access, async work, soft delete, templates and overrides. For each group, give the tables, the writers, the types, the routes or RPCs, the screens and the gaps.
3. Duplications, numbered. For each: the idea, each copy with `file:line` or its symbol, and how the copies differ. Look for the same idea in two places: two enums of the same levels, a list in SQL and in code, a colour map per screen, two result stores, a status machine per feature, an author name copied as text.
4. Volume: the rows or messages that each main operation writes.
5. The best existing primitive: a part that is already built once and used by 2 features or more. It is the model for the others.
6. Conventions. Start from these kinds, and add the kinds of this app: errors, ids, validation, dates, languages, naming, pagination, access checks. For each kind, give each form in use, with `file:line` or its symbol, and the best existing form.

Then write `<main checkout>/.agents/reports/primitive-inventory.md`: the links to the parts, the duplications that cross 2 parts, and the conventions that have 2 forms or more across 2 parts.

## 3. Primitive map

Draft the target primitives as a table: primitive, what it replaces, what uses it. Then list what stays as it is.
Draft the conventions as a second table: kind, forms today, target form, standard it follows.
A primitive earns its place when each of these is true:
- It removes 2 duplications or more, or it serves 2 features or more. Else it is a rename.
- Its data has one owner and one write path. Each view reads that data; no view keeps a copy.
- Its variants are data (a `use`, a `kind`, a status set), not copies of code.
- It keeps the words of the users of the app.
- Standard: a primitive or a convention follows an existing standard (RFC, ISO, a platform feature) when one exists, not a home-made format.
- Coherent: one form for each kind, everywhere in the system.
Cross-cutting primitives and conventions come first, because the others use them. Examples: severity, subject (the thing that events and comments attach to), event, task (async work), archive (one soft delete form).

## 4. Interview

Interview me with the AskUserQuestion tool. Ask one round at a time, up to 4 questions per round. Show the primitive map and the conventions table in the first round.
Do not ask obvious questions. Dig into the hard choices. They are often:
- Breadth: the full map now, or 2 primitives first.
- Merge: 2 features in one primitive with 2 uses, or 2 primitives with shared parts.
- History: the event log as the only history next to the current-state tables, a log on top of the old tables, or full event sourcing.
- Records: each action with a field diff, or the business events only.
- Views: which views read each primitive, and who sees what.
- Old data and compatibility: migrate or reset; keep or break the APIs, the contracts and the clients.
- Order: backend first and clients last, or each client works after each phase.
- Conventions order: one first phase for all conventions, or each convention with the first primitive that uses it.
- Standard: which standard, when several fit one kind.
Stop when no question is open.

## 5. Spec

If `<main checkout>/.agents/SPEC.md` exists and its work is not done, ask me before you replace it.
Write `<main checkout>/.agents/SPEC.md` with these sections:
- Goal: the primitive table and the conventions table.
- Sources: the inventory, the business rules, the earlier decisions.
- Constraints: compatibility, migrations, layer rules, and the loop of each phase: one `developer` brief, the lens review, one local commit.
- Primitives: one section per primitive. Give its data, its one write path, its rules, and the tables, types and routes that go away.
- Conventions: one section per kind. Give the target form, its standard, and the forms that go away.
- API changes, and contract changes when there are several repositories.
- Phases. Put the cross-cutting primitives and conventions first. Give one primitive, or one tight group, per phase. Put the seed, the docs and the clients last. Each phase leaves its checks green. A phase that changes a shared contract names each repository in this order: contract, servers, clients.
- A last phase for the UI: a table that maps each primitive to one shared component, and the screens rewritten on it.
- Files, acceptance criteria, edge cases, out of scope, verification.
  One acceptance criterion is required: each duplication of the inventory is removed, or is listed as kept with a reason.
  A second acceptance criterion is required: each convention has one form, or the spec lists the other forms as kept with a reason.
- Decisions: number, topic, choice, reason, rejected options.

Show a summary of the spec, and wait for my go.

## 6. Phases

After my go, follow the workflow rule: one brief and one new `developer` per phase, the lens review, one local commit per phase and per repository.
Keep `<main checkout>/.agents/reports/primitives-carryover.md`. For each phase, write the open points it leaves for later and the choices that I confirm. Give this file to each phase brief.
In each phase that changes a rule or a module, update the business rules doc and `<main checkout>/.agents/CONTEXT.md`.
