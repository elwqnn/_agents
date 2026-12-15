# Figma

The `Figma` section of `<main checkout>/.agents/CONTEXT.md` holds the known Figma facts. These are file URLs, pages, frames, libraries, component keys, the product font, and the map from Figma variables to code tokens.
Read it before a Figma call. Do not rediscover what it gives.
A Figma URL without `node-id` is not a valid brief. Ask for the URL of the frame or the component.

## Workflow

| Change | Implementer | Reviewer | Brief |
|---|---|---|---|
| Figma to code | `developer` | `reviewer` | Figma URL with `node-id`, target files, states, breakpoints, acceptance criteria, out of scope |
| Code to Figma, or a Figma edit | `designer` | `design-reviewer` | Figma URL with `node-id` or "new file", source (code paths or description), acceptance criteria, out of scope |

For a Code to Figma task or a Figma edit, run the `change` skill with `designer` as implementer and `design-reviewer` as reviewer.
If a task changes Figma and code, split it in two tasks. Do the source of truth first. Give its report to the second implementer.
Read-only Figma calls stay in the main context: a screenshot for the user, metadata to find a node ID.
Do not call `get_design_context` in the main context. Its output is large. The `developer` calls it.

## Scope

When the `scope` skill runs for a Figma task, add these steps:
- Read the `Figma` section of `<main checkout>/.agents/CONTEXT.md` before you ask.
- If the request gives a Figma URL, look at the node with `get_screenshot` and `get_metadata` before you ask.
- Also cover: the direction (Figma to code, code to Figma, Figma edit), the Figma URL with `node-id`, the source of truth.
- Also cover: states, breakpoints, library and tokens, assets.
- Add the direction and the Figma nodes to the spec.

## Developer: Figma to code

Do this only when the brief gives a Figma URL.

1. Read the `Figma` section of `<main checkout>/.agents/CONTEXT.md`.
2. Load the schemas of `get_figma_skill`, `get_design_context`, `get_screenshot` and `get_variable_defs` in one `ToolSearch` call.
3. Load `skill://figma/figma-design-to-code/SKILL.md` with `get_figma_skill` and follow it. If the node has motion, also load `figma-implement-motion`.
4. Call `get_design_context` on the node of the brief. Its screenshot is the visual target.
5. Map each Figma variable to a project token. Hardcode a value only when no token exists.
6. Write each new map from a Figma variable or component to code in the `Figma` section of `<main checkout>/.agents/CONTEXT.md`.

Add these keys to the report:
- `node`: the Figma node.
- `hardcoded`: each hardcoded value and its reason.
- `deviations`: each deviation from the design and its reason.

## Reviewer: Figma to code

Do this only when the brief names the correctness lens and gives a Figma URL. Do not call `use_figma`.

1. Load the schemas of `get_screenshot`, `get_variable_defs` and `get_code_connect_map` in one `ToolSearch` call.
2. Get the screenshot of the node. Compare the code with it: layout, spacing, typography, colors, states and assets.
3. If the app runs and you have a browser tool, take a screenshot of the page at the design width. Compare it with the design screenshot.
4. Grep the diff for `figma.com` and `localhost:3845`. No Figma asset URL can stay in the code. Each asset file must exist and not be empty.

Also report:
- A visible difference from the design.
- A hardcoded value where a token exists.
- A component made again where a Code Connect component exists.
- A missing or wrong asset.
