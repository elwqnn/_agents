# Scratchpad and /tmp

On this machine, `/tmp` and the scratchpad are in RAM (tmpfs). When they fill up, the machine swaps and sessions stop.

Keep only small files in the scratchpad: notes, diffs, short outputs.
Put build outputs and package caches on disk:
- Cargo: the default `target/` of the repository. Do not set `CARGO_TARGET_DIR` to the scratchpad.
- NuGet, npm, pnpm, bun: their default caches in the home folder.
- A copy of another repository or a large download: `~/.cache/claude-work/<project>/`.

If the sandbox refuses these folders, use a folder of the repository that git ignores. Never use the scratchpad for them.
Delete large files that you made when the task ends.
