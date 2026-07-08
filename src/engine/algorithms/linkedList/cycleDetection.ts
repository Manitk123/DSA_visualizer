import type { NodeElement, EdgeElement, Snapshot } from '../../types'

// Floyd's Cycle Detection (Fast & Slow pointers)
export function* cycleDetection(input: number[], cycleAt: number = 2): Generator<Snapshot> {
  let step = 0
  const n = input.length
  // Build a list with a cycle
  const nodes = input.map((v, i) => ({
    id: `n${i}`,
    value: v,
    next: i < n - 1 ? `n${i + 1}` : `n${cycleAt}`,
  }))
  const positions = nodes.map((_, i) => ({ x: 80 + i * 120, y: 200 }))

  const makeNodes = (slowId: string | null, fastId: string | null): NodeElement[] =>
    nodes.map((n, i) => ({
      id: n.id,
      value: n.value,
      status: n.id === slowId && n.id === fastId ? 'swapping' : n.id === slowId ? 'current' : n.id === fastId ? 'highlight' : 'default',
      x: positions[i].x,
      y: positions[i].y,
    }))

  const makeEdges = (): EdgeElement[] =>
    nodes.map((n) => ({
      id: `e-${n.id}`,
      from: n.id,
      to: n.next,
      status: 'default' as const,
      directed: true,
    }))

  const snap = (desc: string, slowId: string | null, fastId: string | null, lines: number[]): Snapshot => ({
    step: step++,
    description: desc,
    highlightedLines: lines,
    visualizerType: 'linkedList',
    nodes: makeNodes(slowId, fastId),
    edges: makeEdges(),
    pointers: [
      { id: 'slow', label: 'slow', targetId: slowId ?? 'null', status: 'current' },
      { id: 'fast', label: 'fast', targetId: fastId ?? 'null', status: 'highlight' },
    ],
  })

  yield snap(`Floyd's Cycle Detection. Cycle at node ${cycleAt}`, null, null, [0])

  const nodeMap = new Map(nodes.map((n) => [n.id, n]))
  let slow: string | null = nodes[0].id
  let fast: string | null = nodes[0].id

  while (fast !== null) {
    const fastNode: { id: string; value: number; next: string } = nodeMap.get(fast!)!
    const fastNext: string = fastNode.next
    const fastNextNode: { id: string; value: number; next: string } | undefined = fastNext ? nodeMap.get(fastNext) : undefined

    fast = fastNextNode?.next ?? null
    slow = nodeMap.get(slow!)?.next ?? null

    yield snap(`slow → ${slow ? nodeMap.get(slow)!.value : 'null'}, fast → ${fast ? nodeMap.get(fast)!.value : 'null'}`, slow, fast, [4, 5])

    if (slow === fast) {
      yield snap(`Cycle detected! slow and fast meet at node ${slow ? nodeMap.get(slow)!.value : '?'}`, slow, fast, [7])
      return
    }
  }

  yield snap('No cycle detected', null, null, [10])
}
