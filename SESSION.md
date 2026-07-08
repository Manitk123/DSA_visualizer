# DSA Visualizer — Agent Session File
> **AGENT RULE #1**: Read this file FIRST at the start of every session before doing anything else.
> **AGENT RULE #2**: Update this file after every meaningful change.
> **AGENT RULE #3**: Token efficiency — read only what you need, skip node_modules, dist, lock files. Prefer targeted grep/view over broad scans.
> **AGENT RULE #4**: After every completed task, run a lint/build check and populate the "Error Check" section.
> **AGENT RULE #5**: After every completed task, populate the "Suggested Upgrades" section.

---

## PROJECT SNAPSHOT
- **Name**: DSA Visualizer
- **Root**: `c:\Users\manit\OneDrive\Desktop\MANIT\projects\DSA visualizer`
- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: TailwindCSS v3 + custom CSS (src/index.css, src/App.css)
- **State**: Zustand v5 (3 stores)
- **Animation**: Framer Motion v12 + GSAP v3
- **Code Display**: prism-react-renderer v2
- **Layout**: react-resizable-panels v4
- **Linting**: oxlint
- **Testing**: vitest + @testing-library/react
- **Deploy**: Vercel (vercel.json present)

---

## ARCHITECTURE MAP

```
src/
|-- main.tsx                    # Entry: StrictMode -> App
|-- App.tsx                     # Root component (113 B, minimal)
|-- index.css                   # Global styles + Tailwind (5 KB)
|-- App.css                     # App-level styles (3 KB)
|
|-- engine/                     # Pure logic, no React
|   |-- types.ts                # ALL shared types (2.7 KB)
|   |-- AlgorithmRunner.ts      # Snapshot[] producer (1 KB)
|   `-- algorithms/
|       |-- arrays/
|       |   |-- twoPointers.ts    (1.7 KB)
|       |   |-- slidingWindow.ts  (1.9 KB)
|       |   `-- prefixSum.ts      (1.5 KB)
|       |-- sorting/              (dir exists, files TBD)
|       |-- trees/
|       |   `-- traversals.ts
|       |-- graphs/
|       |   `-- dijkstra.ts
|       `-- linkedList/
|           `-- reversal.ts
|
|-- components/
|   |-- layout/
|   |   |-- AppShell.tsx          (5.2 KB) Main layout shell
|   |   |-- Sidebar.tsx           (6.7 KB) Algorithm selector
|   |   |-- ControlBar.tsx        (8 KB)   Playback controls
|   |   |-- VisualizationCanvas.tsx (10 KB) Snapshot renderer
|   |   `-- CodeViewerPanel.tsx   (3.2 KB) Syntax-highlighted code
|   `-- visualizers/
|       |-- ArrayVisualizer.tsx   (9 KB)   Bar/element visualizer
|       `-- NodeGraphVisualizer.tsx (5 KB) Node+edge renderer
|
|-- store/
|   |-- algorithmStore.ts   (1 KB)  Selected algorithm state
|   |-- playerStore.ts      (1.7 KB) Playback: status/index/speed
|   `-- uiStore.ts          (1 KB)  Panel visibility
|
|-- data/
|   `-- algorithmMeta.ts    (19 KB) Algorithm metadata registry !! LARGE FILE
|
|-- hooks/                  (contents TBD)
`-- animations/             (contents TBD)
```

---

## CORE TYPES (engine/types.ts)

ElementStatus:  default | comparing | swapping | sorted | pivot | visited
                | current | path | highlight | inactive | head | tail | marked

ArrayElement:   { id, value, status, label? }
NodeElement:    { id, value, status, x, y, label? }
EdgeElement:    { id, from, to, status, weight?, directed? }
PointerElement: { id, label, targetId, status }
Snapshot:       { step, description, highlightedLines, visualizerType,
                  elements?, nodes?, edges?, pointers?, metadata? }
PlaybackStatus: idle | loading | ready | playing | paused
AlgorithmCategory: sorting | arrays | linkedList | trees | graphs
AlgorithmMeta:  { id, name, category, description, timeComplexity,
                  spaceComplexity, stable?, code: CodeBlock[], defaultInput }
VisualizerType: array | linkedList | tree | graph

---

## ZUSTAND STORES

| Store            | File                    | Key State                              |
|------------------|-------------------------|----------------------------------------|
| algorithmStore   | store/algorithmStore.ts | selected algorithm ID + meta           |
| playerStore      | store/playerStore.ts    | status, currentIndex, totalSteps, speed|
| uiStore          | store/uiStore.ts        | panel visibility, sidebar open/closed  |

---

## ALGORITHM STATUS

| Category    | Algorithm      | File                                        | Status       |
|-------------|----------------|---------------------------------------------|--------------|
| Arrays      | Two Pointers   | engine/algorithms/arrays/twoPointers.ts     | EXISTS       |
| Arrays      | Sliding Window | engine/algorithms/arrays/slidingWindow.ts   | EXISTS       |
| Arrays      | Prefix Sum     | engine/algorithms/arrays/prefixSum.ts       | EXISTS       |
| Sorting     | (multiple)     | engine/algorithms/sorting/                  | DIR ONLY TBD |
| Trees       | Traversals     | engine/algorithms/trees/traversals.ts       | EXISTS       |
| Graphs      | Dijkstra       | engine/algorithms/graphs/dijkstra.ts        | EXISTS       |
| Linked List | Reversal       | engine/algorithms/linkedList/reversal.ts    | EXISTS       |

---

## SAVEPOINTS

Savepoints capture project state at a meaningful milestone.
To revert: restore the files listed under that savepoint.

### SP-00 — Baseline (2026-07-08)
- **Description**: Initial project scan. No changes made.
- **Changed files**: NONE — read-only scan
- **Revert**: Nothing to revert. This is the baseline.

---
[TEMPLATE — copy & fill for new savepoints]
### SP-XX — [Name] (YYYY-MM-DD)
- **Description**: What was done
- **Changed files**:
  - path/to/file.ts — summary of change
- **Revert notes**: How to undo (paste old content or git ref)
---

---

## LAST COMPLETED TASK
(none yet — session just initialized)

---

## ERROR CHECK (Last Task)
(none yet)

---

## SUGGESTED UPGRADES

| Priority | Suggestion                              | Rationale                                      |
|----------|-----------------------------------------|------------------------------------------------|
| HIGH     | Audit sorting/ algorithm files          | Directory exists but file contents unknown     |
| HIGH     | Explore hooks/ and animations/ dirs     | Unknown contents — may have stubs              |
| MED      | Add error boundaries around visualizers | Prevents full-page crash on bad snapshot data  |
| MED      | Memoize AlgorithmRunner output          | Cache by [algoId, input] to avoid re-runs      |
| MED      | Lazy-load algorithmMeta.ts by category  | 19 KB registry is loaded eagerly               |
| LOW      | Add vitest coverage config              | Testing infra exists, coverage thresholds unset|
| LOW      | Add preload hints in index.html         | Speed up first paint                           |

---

## SESSION LOG

| Date       | Summary                                                                |
|------------|------------------------------------------------------------------------|
| 2026-07-08 | Session file created. Full project scan. Baseline SP-00 recorded.     |

---

## TOKEN EFFICIENCY RULES (Agent Self-Reminder)

1. NEVER read node_modules/, dist/, package-lock.json
2. Use grep_search BEFORE view_file — find exact lines first
3. Read large files in chunks using StartLine/EndLine (algorithmMeta.ts is 19 KB)
4. Prefer list_dir -> targeted view_file over reading whole trees
5. Batch independent tool calls in parallel
6. Skip re-reading files already summarised in this SESSION.md
7. Update SESSION.md ONCE at the end of a task, not mid-stream
