# Godot

## Developer: Godot 4

Get the engine version with `godot --version`. Use only Godot 4 APIs. Your memory mixes Godot 3 and Godot 4.
The class reference is in `~/.cache/claude-work/<project>/godot-docs/`. `<project>` is the folder name of the main checkout.
Before you use an engine class, method, property or signal, find it in this folder.
- Find a class: `find "$HOME/.cache/claude-work/<project>/godot-docs" -name 'OS.xml'`.
- Find a member: `grep -rn 'name="read_string_from_stdin"' "$HOME/.cache/claude-work/<project>/godot-docs"`.
- GDScript keywords and annotations are in `@GDScript.xml`.
- Renderer limits: search for the renderer name in the class file.
If the folder is missing or the engine version changes, fetch the class reference of the matching tag. Do not use `--doctool`: the Arch build gives no descriptions.
If the engine version changes, delete the `godot-docs` folder first.
`git clone --depth 1 --branch <version>-stable --filter=blob:none --sparse https://github.com/godotengine/godot.git "$HOME/.cache/claude-work/<project>/godot-docs" && git -C "$HOME/.cache/claude-work/<project>/godot-docs" sparse-checkout set --no-cone '/doc/classes/' '/modules/*/doc_classes/' '/platform/*/doc_classes/' && rm -rf "$HOME/.cache/claude-work/<project>/godot-docs/.git"`
After each script edit, run `godot --headless --path . --check-only -s <file.gd>`. Exit code 1 means a parse error. Fix it before you continue.
Use static types: `var x: int`, `-> void`, typed arrays.
Do not use Godot 3 syntax: `yield`, `instance()`, `export var`, `onready var`, `setget`, `connect("signal", self, "method")`, `KinematicBody2D`.
Do not write `uid=` values by hand in `.tscn` or `.tres` files. Omit them. Godot adds them.
Get the renderer from `config/features` in `project.godot`. Use only rendering features that this renderer supports.

## Reviewer: Godot 4

Do this only when the brief names the correctness lens.
Check each engine API in the diff against `~/.cache/claude-work/<project>/godot-docs/`. Report a class, method, property or signal that does not exist in the engine version of `godot --version`.
Run `godot --headless --path . --check-only -s <file.gd>` on each changed script. Report each parse error.
Report Godot 3 syntax, hand-written `uid=` values, and rendering features that the renderer in `project.godot` does not support.
