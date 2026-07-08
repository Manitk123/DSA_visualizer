import type { NodeElement, EdgeElement, Snapshot } from '../../types'

interface TreeNode {
  id: string
  value: number
  left: string | null
  right: string | null
  x: number
  y: number
}

function buildBST(values: number[]): Map<string, TreeNode> {
  const nodes = new Map<string, TreeNode>()
  let idCounter = 0

  function insert(val: number, nodeId: string | null, x: number, y: number, spread: number): string {
    if (nodeId === null) {
      const id = `n${idCounter++}`
      nodes.set(id, { id, value: val, left: null, right: null, x, y })
      return id
    }
    const node = nodes.get(nodeId)!
    if (val < node.value) {
      node.left = insert(val, node.left, x - spread, y + 80, spread / 2)
    } else if (val > node.value) {
      node.right = insert(val, node.right, x + spread, y + 80, spread / 2)
    }
    return nodeId
  }

  let root: string | null = null
  for (const v of values) {
    root = insert(v, root, 400, 60, 160)
  }
  return nodes
}

export function* bfsTraversal(input: number[]): Generator<Snapshot> {
  let step = 0
  const nodeMap = buildBST(input)
  const rootId = nodeMap.keys().next().value as string

  const toNode = (n: TreeNode, status: NodeElement['status']): NodeElement => ({ ...n, status })
  const toEdge = (n: TreeNode): EdgeElement[] => {
    const edges: EdgeElement[] = []
    if (n.left) edges.push({ id: `e-${n.id}-l`, from: n.id, to: n.left, status: 'default', directed: true })
    if (n.right) edges.push({ id: `e-${n.id}-r`, from: n.id, to: n.right, status: 'default', directed: true })
    return edges
  }

  const visited = new Set<string>()

  const snap = (desc: string, current: string | null, queue: string[], lines: number[]): Snapshot => {
    const nodes: NodeElement[] = []
    const edges: EdgeElement[] = []
    for (const n of nodeMap.values()) {
      nodes.push(toNode(n, visited.has(n.id) ? 'visited' : n.id === current ? 'current' : queue.includes(n.id) ? 'highlight' : 'default'))
      edges.push(...toEdge(n))
    }
    return { step: step++, description: desc, highlightedLines: lines, visualizerType: 'tree', nodes, edges }
  }

  yield snap('Starting BFS Traversal', null, [], [0])

  const queue: string[] = [rootId]
  yield snap('Enqueue root node ' + nodeMap.get(rootId)!.value, rootId, queue, [2])

  while (queue.length > 0) {
    const curr = queue.shift()!
    visited.add(curr)
    const node = nodeMap.get(curr)!
    yield snap(`Visiting node ${node.value}`, curr, queue, [5])

    if (node.left) {
      queue.push(node.left)
      yield snap(`Enqueue left child ${nodeMap.get(node.left)!.value}`, curr, queue, [7])
    }
    if (node.right) {
      queue.push(node.right)
      yield snap(`Enqueue right child ${nodeMap.get(node.right)!.value}`, curr, queue, [9])
    }
  }

  yield snap('BFS Traversal complete!', null, [], [12])
}

export function* dfsTraversal(input: number[]): Generator<Snapshot> {
  let step = 0
  const nodeMap = buildBST(input)
  const rootId = nodeMap.keys().next().value as string
  const visited = new Set<string>()

  const toNode = (n: TreeNode, status: NodeElement['status']): NodeElement => ({ ...n, status })
  const toEdge = (n: TreeNode): EdgeElement[] => {
    const edges: EdgeElement[] = []
    if (n.left) edges.push({ id: `e-${n.id}-l`, from: n.id, to: n.left, status: 'default', directed: true })
    if (n.right) edges.push({ id: `e-${n.id}-r`, from: n.id, to: n.right, status: 'default', directed: true })
    return edges
  }

  const snap = (desc: string, current: string | null, lines: number[]): Snapshot => {
    const nodes: NodeElement[] = []
    const edges: EdgeElement[] = []
    for (const n of nodeMap.values()) {
      nodes.push(toNode(n, visited.has(n.id) ? 'visited' : n.id === current ? 'current' : 'default'))
      edges.push(...toEdge(n))
    }
    return { step: step++, description: desc, highlightedLines: lines, visualizerType: 'tree', nodes, edges }
  }

  yield snap('Starting DFS (Inorder) Traversal', null, [0])

  function* inorder(nodeId: string | null): Generator<Snapshot> {
    if (!nodeId) return
    const node = nodeMap.get(nodeId)!
    yield snap(`Going left from ${node.value}`, nodeId, [3])
    yield* inorder(node.left)
    visited.add(nodeId)
    yield snap(`Visit ${node.value}`, nodeId, [4])
    yield snap(`Going right from ${node.value}`, nodeId, [5])
    yield* inorder(node.right)
  }

  yield* inorder(rootId)
  yield snap('DFS Inorder complete! (Sorted order)', null, [7])
}
