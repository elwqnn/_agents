# Base

## Code and language
Do not write comments in code, unless the user asks for them.
Use ASD-STE100 Simplified Technical English for all output: code comments, chat, documentation.
- Write one instruction in each sentence. A procedure sentence has max 20 words. A description sentence has max 25 words.
- Use the active voice and the present tense. Use the imperative for instructions.
- Give each word one meaning. Do not use slang or idioms.

## Main checkout and worktrees
The main checkout is the parent of the git common directory. It is the same in each worktree:
`dirname "$(git rev-parse --path-format=absolute --git-common-dir)"`
Read `<main checkout>/.agents/CONTEXT.md` before you start a task. If it does not exist, run the `context` skill first.
If context about this codebase does not fit in the code, write it in `<main checkout>/.agents/CONTEXT.md`.
A worktree holds only the files that git tracks. Ignored files are missing, such as dependencies, build outputs and `.env`.
Install the dependencies before a build or a test.

## Store
Agent files live in `<main checkout>/.agents/`. Read and write them by absolute path. The paths below are relative to this folder.

| Path | Kind | Owner | Readers |
|---|---|---|---|
| `CONTEXT.md` | map of the codebase, max 100 lines | the `context` skill; a session adds facts | each session and each agent |
| `docs/<area>.md` | area guide or business rules | the run that changes the area | the runs that work in the area |
| `specs/<YYYY-MM-DD>-<slug>.md` | spec | the run that scopes it | the briefs of the run, the reviewers, `recall` |
| `decisions/<YYYY-MM-DD>-<slug>.md` | decision record | the run that decides | `recall`, the reviewers, the later runs |
| `<skill>/` | the state and reports of one skill | that skill | that skill |

Legacy paths that some skills still use: `SPEC.md`, `reports/`, `decisions/autonomous.md`, `hunt/rejected.md`.
A spec is never overwritten. A brief names its spec by path.

## Git
- Do not commit without the go of the user.
- The go for a run (a spec, a phase plan, a `/fleet` call) approves its local commits and merges. A worker commits on its own branch.
- Never push or open a PR unless the user asks.
- Commit form: Conventional Commits 1.0, `<type>: <description>`. Use one line, with no body and no footer.

## Glossary
- request: what the user asks for, in a message or in the argument of a skill.
- spec: the file that describes a change, with its goal, files, acceptance criteria, checks and decisions.
- brief: the instructions that a session gives to an agent. It names its spec by path.
- phase: one part of a spec that a worker implements, checks and commits as a unit.
- item: one independent fix or feature of a request.
- report: the result that a worker returns at the end of its work.
- finding: one problem that a review or a hunt finds.
- lens: one aspect that a reviewer examines, such as correctness, spec, simplicity or security.
- check: a command or a step that proves an acceptance criterion.
- decision: a choice on a topic, with its reason and the rejected options.
- go: the approval of the user.
- session: one Claude Code conversation, in the main checkout or in a worktree.
- agent: a subagent that a session starts with a brief.
- worker: a session or an agent that implements an item or a phase.

## Conventions
- Paths: write `<main checkout>/.agents/<path>`. Name a rule, a skill or an agent by its name only.
- Dates: `YYYY-MM-DD` (ISO 8601). File names: `UPPER.md` for a singleton, `<YYYY-MM-DD>-<slug>.md` for a record, plural folder names.
- The user: write "the user", not "me".
- Git ignore: if git does not ignore `.agents/`, add it to `$(git -C <main checkout> rev-parse --git-path info/exclude)`. Do not edit `.gitignore`.
- Downloads: put a large download or a copy of another repository in `~/.cache/claude-work/<project>/`.
- Shell quoting: put each branch name and each path in single quotes.
