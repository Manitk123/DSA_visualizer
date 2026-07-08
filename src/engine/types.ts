// ─── Element States ───────────────────────────────────────────────────────────

export type ElementStatus =
  | 'default'
  | 'comparing'
  | 'swapping'
  | 'sorted'
  | 'pivot'
  | 'visited'
  | 'current'
  | 'path'
  | 'highlight'
  | 'inactive'
  | 'head'
  | 'tail'
  | 'marked'

export interface ArrayElement {
  id: string
  value: number
  status: ElementStatus
  label?: string
}

export interface NodeElement {
  id: string
  value: number | string
  status: ElementStatus
  x: number
  y: number
  label?: string
}

export interface EdgeElement {
  id: string
  from: string
  to: string
  status: ElementStatus
  weight?: number
  directed?: boolean
}

export interface PointerElement {
  id: string
  label: string
  targetId: string
  status: ElementStatus
}

// ─── Snapshot ─────────────────────────────────────────────────────────────────

export type VisualizerType = 'array' | 'linkedList' | 'tree' | 'graph'

export interface Snapshot {
  step: number
  description: string
  highlightedLines: number[]           // 0-indexed lines to highlight in code viewer
  visualizerType: VisualizerType
  // Array / sorting
  elements?: ArrayElement[]
  // Linked List / Tree / Graph
  nodes?: NodeElement[]
  edges?: EdgeElement[]
  pointers?: PointerElement[]
  // Extra metadata (e.g., call stack depth, window bounds)
  metadata?: Record<string, unknown>
}

// ─── Playback ─────────────────────────────────────────────────────────────────

export type PlaybackStatus = 'idle' | 'loading' | 'ready' | 'playing' | 'paused'

export interface PlaybackState {
  status: PlaybackStatus
  currentIndex: number
  totalSteps: number
  speed: number   // 0.25 | 0.5 | 1 | 1.5 | 2 | 4
}

// ─── Algorithm Metadata ───────────────────────────────────────────────────────

export type AlgorithmCategory =
  | 'sorting'
  | 'arrays'
  | 'linkedList'
  | 'trees'
  | 'graphs'

export interface CodeBlock {
  language: 'python' | 'javascript'
  code: string
}

export interface AlgorithmMeta {
  id: string
  name: string
  category: AlgorithmCategory
  description: string
  timeComplexity: { best: string; average: string; worst: string }
  spaceComplexity: string
  stable?: boolean
  code: CodeBlock[]
  defaultInput: unknown
}
