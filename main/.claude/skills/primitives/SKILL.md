---
name: primitives
description: Return an existing system to its primitives and build it again in place, with few primitives and one form for each convention. Use when the user wants to rework an existing system.
argument-hint: "[--auto] <system or area to rework>"
disable-model-invocation: true
---
Request: $ARGUMENTS (empty: ask the user for the system to rework)

The goal is to return the system to its primitives. Extract its essence, then build it again in place: with quality, on standards, and coherent.
Use few primitives, each built once and used in many places: one primitive, many views. Use one form for each convention, everywhere.
Example: one event log serves the inbox, the company feed, the audit trail and the live stream. Before, 7 history tables did this work.
Convention example: each API error uses one form, RFC 9457 Problem Details. Before, 4 forms did this work.
You are the main session. Agents survey and change the code.

If the request starts with `--auto`, remove the flag and pass it to the `scope` skill.

## 1. Context

Read the specs, the decisions and the business rules docs.
If the project has several repositories, list each one and its role: core, contracts, clients. The main checkout is the repository that holds the domain model. The agent files of the rework go there.

## 2. Inventory

Start `general-purpose` agents in parallel: one per repository, or one per layer (storage, backend, clients) of a large repository.
The agents change no code. Each agent writes `<main checkout>/.agents/primitives/inventory-<part>.md`, and gives the commit hash and the paths. It proposes nothing. It describes:
1. Storage: each table, collection or message type, with its purpose, key fields, owner and kind: current state, history, read state, configuration, cache or join.
2. Idea groups. Group the code by idea, not by module. Start from these groups: history and logs, read state and notifications, levels and severities, statuses and workflows, comments. Also people and access, async work, soft delete, templates and overrides. Add the groups of this app. For each group, give the tables, the writers, the types, the routes or RPCs, the screens and the gaps.
3. Duplications, numbered. For each: the idea, each copy with `file:line` or its symbol, and how the copies differ. Look for the same idea in two places. Examples: two enums of the same levels, a list in SQL and in code, a colour map per screen. Also two result stores, a status machine per feature, an author name copied as text.
4. Volume: the rows or messages that each main operation writes.
5. The best existing primitive: a part that is already built once and used by 2 features or more. It is the model for the others.
6. Conventions. Start from these kinds, and add the kinds of this app: errors, ids, validation, dates, languages, naming, pagination, access checks. For each kind, give each form in use, with `file:line` or its symbol, and the best existing form.

Then write `<main checkout>/.agents/primitives/inventory.md`: the links to the parts, the duplications that cross 2 parts, and the conventions that have 2 forms or more across 2 parts.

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

## 4. Spec

Run the `scope` skill with these arguments:

```
[--auto] Rework <the system> on its primitives. The inventory is <main checkout>/.agents/primitives/inventory.md.
In the spec, write:
- Goal: the primitive table and the conventions table.
- Primitives: one section for each primitive. Give its data, its one write path, its rules, and the tables, types and routes that go away.
- Conventions: one section for each kind. Give the target form, its standard, and the forms that go away.
- The API changes, and the contract changes when there are several repositories.
- Phases: the cross-cutting primitives and conventions first, then one primitive or one tight group in each phase. The seed, the docs and the clients last. A phase that changes a shared contract names each repository in this order: contract, servers, clients. Each phase leaves its checks green.
- A last phase for the UI: a table that maps each primitive to one shared component, and the screens rewritten on it.
- Acceptance criterion: each duplication of the inventory is removed, or is listed as kept with a reason.
- Acceptance criterion: each convention has one form, or the spec lists the other forms as kept with a reason.
prefer: the option that removes the most duplications and the most divergent forms.
kind: Phases, Primitives, Conventions
cover: the hard choices:
- Breadth: the full map now, or 2 primitives first.
- Merge: 2 features in one primitive with 2 uses, or 2 primitives with shared parts.
- History: the event log as the only history next to the current-state tables, a log on top of the old tables, or full event sourcing.
- Records: each action with a field diff, or the business events only.
- Views: which views read each primitive, and who sees what.
- Old data and compatibility: migrate or reset; keep or break the APIs, the contracts and the clients.
- Order: backend first and clients last, or each client works after each phase.
- Conventions order: one first phase for all conventions, or each convention with the first primitive that uses it.
- Standard: which standard, when several fit one kind.
round 1: <the primitive map and the conventions table>
```

Show a summary of the spec to the user, and wait for the go.

## 5. Phases

After the go, run the `change` skill on the spec.
In a project with several repositories, make one local commit for each phase and each repository.
In each phase that changes a rule or a module, update the business rules doc and `<main checkout>/.agents/CONTEXT.md`.
