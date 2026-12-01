---
name: noodles
description: >-
  Generates interactive call-graph diagrams and architectural flow maps from source code
  based on unslop-xyz/noodles. Use this skill when the user wants to visualize how an
  AI-generated or complex codebase actually works, trace execution flows from entry points
  to outcomes, audit orphan/dead functions, or generate an interactive pan/zoom/drill-down
  Noodles diagram viewer (viewer.html and Mermaid .mmd call graphs).
---

# Noodles — Interactive Codebase Call-Graph & Flow Visualizer (`unslop-xyz/noodles`)

Noodles helps developers and agents understand complex or AI-generated codebases without reading every line. It parses source files (`.ts`, `.tsx`, `.js`, `.jsx`, `.py`) into a function call graph, classifies every function by execution role, enriches nodes and edges with human-readable action labels, splits deep branches into `[+]` drill-down sub-diagrams, and produces a self-contained interactive HTML viewer.

---

## Core Concepts & Node Classification

Every function or method in the repository is classified by its call-graph degree:

| Node Type | Degree Condition | Mermaid Shape | Meaning |
| :--- | :--- | :--- | :--- |
| **`start_point`** | Out-degree > 0, In-degree = 0 | Hexagon `{{{{"Label"}}}}:::start` | Entry point (bootstrappers, event handlers, CLI commands, top-level controllers). |
| **`process`** | Out-degree > 0, In-degree > 0 | Rectangle `["Label"]:::process` | Intermediate orchestrator or business logic step that calls downstream functions. |
| **`end_point`** | Out-degree = 0, In-degree > 0 | Stadium `(["Label"]):::endpoint` | Leaf utility, synthesizer, validator, renderer, or persistence sink. |
| **`orphan`** | Out-degree = 0, In-degree = 0 | Excluded from flow | Unconnected or dead function (or unlinked callback); audit to either connect or remove. |

When a `process` node's downstream branch size exceeds the branch threshold (`BRANCH_SIZE_THRESHOLD = 8`), Noodles collapses its descendants into a dedicated sub-diagram and appends `[+]` to its label (`stroke-width:6px`). Clicking `[+]` in the interactive viewer drills down into that sub-diagram.

---

## Workflow: Analyzing & Restructuring a Codebase with Noodles

### Step 1: Run the Noodles AST Call-Graph Analyzer
Run the analyzer script on the target repository directory:

```bash
node .agents/skills/noodles/scripts/noodles_analyzer.mjs . --output-dir ./public/noodles
```

This generates:
- `call_graph.json` — Full node & edge list with `file_path`, `line`, `callers`, `callees`, `type`, and human-readable `name` & `description`.
- `start_points.json`, `end_points.json`, `orphans.json` — Architectural health audit lists.
- `diagram_main.mmd` & `diagram_<sub_root>.mmd` — Hierarchical Mermaid flowcharts.
- `viewer_bundle.json` & `viewer.html` — Self-contained interactive Noodles Viewer (supports click-and-drag pan, scroll-wheel zoom, node/edge hover tooltips, `[+]` sub-diagram drill-down, and `Esc` / Breadcrumb back navigation).

### Step 2: Audit & De-Slop ("Unslop") the Codebase Architecture
Inspect `start_points.json` and `orphans.json`:
1. **Eliminate Monolithic Anonymous Callbacks:** Ensure UI actions and lifecycle transitions call explicit, named methods (e.g., `selectSubject()`, `selectGrade()`, `selectLessonUnit()`, `launchMinigame()`) rather than hiding business logic inside anonymous arrow callbacks.
2. **Eliminate Dead / Orphan Functions:** Any function listed in `orphans.json` is either dead code (delete it) or disconnected from its caller (wire it explicitly into the execution flow).
3. **Human-Readable Enrichment:** Follow [enrichment_prompts.md](./references/enrichment_prompts.md) so every node displays a concise 2–5 word plain-language action name (what it *does* in the flow, not just its raw identifier) and every edge displays a 2–4 word verb phrase.

### Step 3: Serve or Embed the Interactive Viewer
- Open `public/noodles/viewer.html` directly, or embed it in an in-app modal/drawer (`/noodles/viewer.html`) so users can explore the live call graph alongside the application.
