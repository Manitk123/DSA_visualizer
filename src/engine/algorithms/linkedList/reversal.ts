import type { NodeElement, EdgeElement, Snapshot } from '../../types'

interface ListNode {
  id: string
  value: number
  next: string | null
}

function buildListGraph(nodes: ListNode[], xStart = 80, y = 200, gap = 130): { ns: NodeElement[]; es: EdgeElement[] } {
  const ns: NodeElement[] = nodes.map((n, i) => ({
    id: n.id,
    value: n.value,
    status: 'default',
    x: xStart + i * gap,
    y,
  }))
  const es: EdgeElement[] = nodes
    .filter((n) => n.next !== null)
    .map((n) => ({ id: `e-${n.id}`, from: n.id, to: n.next!, status: 'default', directed: true }))
  return { ns, es }
}

export function* linkedListReversal(input: number[]): Generator<Snapshot> {
  let step = 0

  const nodes: ListNode[] = input.map((v, i) => ({
    id: `n${i}`,
    value: v,
    next: i < input.length - 1 ? `n${i + 1}` : null,
  }))

  const { ns, es } = buildListGraph(nodes)

  const snap = (desc: string, nodeStatuses: Record<string, NodeElement['status']>, edgeStatuses: Record<string, EdgeElement['status']>, lines: number[]): Snapshot => ({
    step: step++,
    description: desc,
    highlightedLines: lines,
    visualizerType: 'linkedList',
    nodes: ns.map((n) => ({ ...n, status: nodeStatuses[n.id] ?? n.status })),
    edges: es.map((e) => ({ ...e, status: edgeStatuses[e.id] ?? e.status })),
    pointers: [
      { id: 'prev', label: 'prev', targetId: 'null', status: 'default' },
      { id: 'curr', label: 'curr', targetId: nodes[0]?.id ?? 'null', status: 'current' },
    ],
  })

  yield snap('Starting Linked List Reversal. prev = null, curr = head', {}, {}, [0])

  let prev: string | null = null
  let curr: string | null = nodes[0]?.id ?? null

  const nodeMap = new Map(nodes.map((n) => [n.id, n]))

  while (curr !== null) {
    const currNode: { id: string; value: number; next: string | null } = nodeMap.get(curr)!
    const nextId: string | null = currNode.next

    yield snap(`curr = ${currNode.value}. Save next = ${nextId ? nodeMap.get(nextId)!.value : 'null'}`, { [curr]: 'current' }, {}, [3])
    yield snap(`Reverse pointer: ${currNode.value} → ${prev ? nodeMap.get(prev)!.value : 'null'}`, { [curr]: 'swapping' }, {}, [4])

    currNode.next = prev

    // Rebuild edges after reversal
    es.length = 0
    for (const n of nodes) {
      if (n.next !== null) {
        es.push({ id: `e-${n.id}`, from: n.id, to: n.next, status: 'default', directed: true })
      }
    }

    yield snap(`Moved prev to ${currNode.value}, curr to ${nextId ? nodeMap.get(nextId)!.value : 'null'}`, { [curr]: 'highlight', ...(prev ? { [prev]: 'sorted' } : {}) }, {}, [5, 6])

    prev = curr
    curr = nextId
  }

  yield snap('Reversal complete! Head is now ' + (prev ? nodeMap.get(prev)!.value : 'null'), { ...(prev ? { [prev]: 'sorted' } : {}) }, {}, [8])
}
