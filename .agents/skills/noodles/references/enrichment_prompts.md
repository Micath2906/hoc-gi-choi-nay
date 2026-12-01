# Noodles Node & Edge Enrichment Prompts (`unslop-xyz/noodles`)

## 1. Node Enrichment Rules (`node_builder`)
- **Do NOT** simply repeat the raw function identifier as the display name.
- The display `name` must describe **what the function DOES in the execution flow** in plain language (2–5 words).
- If a function has type `start_point`, its name should describe the **purpose of the entry point** (e.g., `"Bootstrap Gamification App"`, `"Handle Grade Selection"`, `"Submit Custom Item"`).
- Include a 1–2 sentence `description` explaining the function's role and side effects.

## 2. Edge Enrichment Rules (`edge_builder`)
- Determine call sequence top-to-bottom from the caller's source code (`index: 0, 1, 2...`).
- `label`: A concise 2–4 word verb phrase summarizing why the caller invokes the callee (e.g., `"validate lesson JSON"`, `"mount word typer"`, `"play spring bounce"`).
- `is_returned`: `true` if the caller uses or returns the callee's return value (rendered as dashed arrow `-.->`); `false` if fire-and-forget side effect (rendered as solid arrow `-->`).
