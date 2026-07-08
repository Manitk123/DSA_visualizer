import type { ArrayElement, Snapshot } from '../../types'

export function* prefixSum(input: number[]): Generator<Snapshot> {
  const arr = input
  const n = arr.length
  const prefix = new Array(n + 1).fill(0)
  let step = 0

  const snap = (
    desc: string,
    highlights: Partial<Record<number, ArrayElement['status']>>,
    lines: number[],
    meta?: Record<string, unknown>,
  ): Snapshot => ({
    step: step++,
    description: desc,
    highlightedLines: lines,
    visualizerType: 'array',
    elements: arr.map((v, i) => ({
      id: `el-${i}`,
      value: v,
      status: highlights[i] ?? 'default',
    })),
    metadata: { prefix: [...prefix], ...meta },
  })

  yield snap('Building Prefix Sum array', {}, [0])

  for (let i = 1; i <= n; i++) {
    prefix[i] = prefix[i - 1] + arr[i - 1]
    yield snap(
      `prefix[${i}] = prefix[${i - 1}] + arr[${i - 1}] = ${prefix[i - 1]} + ${arr[i - 1]} = ${prefix[i]}`,
      { [i - 1]: 'current' },
      [3, 4],
      { prefix: [...prefix] },
    )
  }

  yield snap(`Prefix Sum array built! Any range sum is now O(1)`, {}, [6], { prefix: [...prefix] })

  // Demo: range query
  const l = 1, r = Math.min(3, n - 1)
  yield snap(
    `Range query sum(${l}, ${r}) = prefix[${r + 1}] - prefix[${l}] = ${prefix[r + 1]} - ${prefix[l]} = ${prefix[r + 1] - prefix[l]}`,
    Object.fromEntries(Array.from({ length: r - l + 1 }, (_, i) => [l + i, 'sorted' as ArrayElement['status']])),
    [9],
    { querySum: prefix[r + 1] - prefix[l] },
  )
}
