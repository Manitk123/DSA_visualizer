import type { NodeElement, EdgeElement, Snapshot } from '../../types'

interface GNode { id: string; label: string; x: number; y: number }
interface GEdge { from: string; to: string; weight: number }

const SAMPLE_GRAPH: { nodes: GNode[]; edges: GEdge[] } = {
  nodes: [
    { id: 'A', label: 'A', x: 300, y: 50 },
    { id: 'B', label: 'B', x: 120, y: 180 },
    { id: 'C', label: 'C', x: 480, y: 180 },
    { id: 'D', label: 'D', x: 60,  y: 340 },
    { id: 'E', label: 'E', x: 240, y: 340 },
    { id: 'F', label: 'F', x: 420, y: 340 },
  ],
  edges: [
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'B', to: 'E', weight: 1 },
    { from: 'C', to: 'E', weight: 8 },
    { from: 'C', to: 'F', weight: 10 },
    { from: 'D', to: 'E', weight: 2 },
    { from: 'E', to: 'F', weight: 6 },
  ],
}

export function* dijkstra(startId: string = 'A'): Generator<Snapshot> {
  let step = 0
  const { nodes, edges } = SAMPLE_GRAPH

  const dist: Record<string, number> = {}
  const prev: Record<string, string | null> = {}
  const visited = new Set<string>()
  const inPath = new Set<string>()

  for (const n of nodes) { dist[n.id] = Infinity; prev[n.id] = null }
  dist[startId] = 0

  const snap = (desc: string, currentId: string | null, lines: number[]): Snapshot => ({
    step: step++,
    description: desc,
    highlightedLines: lines,
    visualizerType: 'graph',
    nodes: nodes.map((n) => ({
      id: n.id,
      value: n.label as unknown as number,
      label: `${n.label}\n${dist[n.id] === Infinity ? '∞' : dist[n.id]}`,
      status: visited.has(n.id) ? 'visited' : inPath.has(n.id) ? 'path' : n.id === currentId ? 'current' : 'default',
      x: n.x,
      y: n.y,
    })),
    edges: edges.map((e) => ({
      id: `e-${e.from}-${e.to}`,
      from: e.from,
      to: e.to,
      weight: e.weight,
      status: 'default' as const,
      directed: false,
    })),
    metadata: { distances: { ...dist } },
  })

  yield snap(`Dijkstra from ${startId}. All distances = ∞ except start = 0`, null, [0])

  const unvisited = new Set(nodes.map((n) => n.id))

  while (unvisited.size > 0) {
    // Pick min distance unvisited
    let u: string | null = null
    for (const id of unvisited) {
      if (u === null || dist[id] < dist[u]) u = id
    }
    if (!u || dist[u] === Infinity) break

    visited.add(u)
    unvisited.delete(u)
    yield snap(`Selected node ${u} (dist=${dist[u]}) as current`, u, [5])

    for (const e of edges.filter((e) => e.from === u || e.to === u)) {
      const neighbor = e.from === u ? e.to : e.from
      if (visited.has(neighbor)) continue

      const alt = dist[u] + e.weight
      yield snap(`Checking neighbor ${neighbor}: ${dist[u]} + ${e.weight} = ${alt} vs current ${dist[neighbor] === Infinity ? '∞' : dist[neighbor]}`, u, [8])

      if (alt < dist[neighbor]) {
        dist[neighbor] = alt
        prev[neighbor] = u
        yield snap(`Updated dist[${neighbor}] = ${alt} (via ${u})`, u, [10])
      }
    }
  }

  // Reconstruct path from A to F
  const target = 'F'
  let cur: string | null = target
  while (cur) { inPath.add(cur); cur = prev[cur] }
  yield snap(`Dijkstra complete! Shortest path to ${target} = ${dist[target]}`, null, [14])
}
