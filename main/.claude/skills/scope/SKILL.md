---
name: scope
description: Interview the user to turn a vague request into a precise spec. Manual only.
disable-model-invocation: true
---
Request: $ARGUMENTS

If the request starts with `--auto`, remove the flag and do not ask me.
For each question you would ask, choose the best option yourself, on objective grounds.
Prefer the option that covers the widest scope. More work is not a reason to reject an option.
Do not add a feature only to make the scope bigger.
Write each choice, its reason and the options you rejected in a `Decisions` section of the spec.

Run the `recall` skill on the request first. Use its result in your questions.
Interview me with the AskUserQuestion tool until the task is fully scoped. Do not implement.
Read the related code before you ask, so each question is specific to this codebase.
Ask one round at a time, up to 4 questions per round. Do not ask obvious questions. Dig into the hard parts.
Cover: goal, users, files and modules touched, data and edge cases, constraints, verification, out of scope.
Stop when no question is open. Then write `<main checkout>/.agents/SPEC.md`: goal, files, acceptance criteria, edge cases, out of scope, verification step.
