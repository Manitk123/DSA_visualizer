import type { ArrayElement, Snapshot } from '../../types'

export function* slidingWindow(input: number[], k: number = 3): Generator<Snapshot> {
  const arr = input
  const n = arr.length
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
    metadata: meta,
  })

  yield snap(`Sliding Window of size k=${k}`, {}, [0])

  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0)
  const firstHL: Partial<Record<number, ArrayElement['status']>> = {}
  for (let i = 0; i < k; i++) firstHL[i] = 'current'
  yield snap(`Initial window [0..${k - 1}], sum = ${windowSum}`, firstHL, [3], { windowSum })

  let maxSum = windowSum
  let maxStart = 0

  for (let i = k; i < n; i++) {
    const outgoing = arr[i - k]
    const incoming = arr[i]
    windowSum += incoming - outgoing

    const hl: Partial<Record<number, ArrayElement['status']>> = {}
    for (let j = i - k + 1; j <= i; j++) hl[j] = 'current'
    hl[i - k] = 'comparing'
    hl[i] = 'highlight'

    yield snap(
      `Slide: remove ${outgoing}, add ${incoming}. Window sum = ${windowSum}`,
      hl,
      [6, 7],
      { windowSum, maxSum },
    )

    if (windowSum > maxSum) {
      maxSum = windowSum
      maxStart = i - k + 1
      yield snap(`New max sum = ${maxSum} at window [${maxStart}..${i}]`, hl, [9], { windowSum, maxSum })
    }
  }

  const finalHL: Partial<Record<number, ArrayElement['status']>> = {}
  for (let i = maxStart; i < maxStart + k; i++) finalHL[i] = 'sorted'
  yield snap(`Max sum subarray of size ${k} starts at index ${maxStart}, sum = ${maxSum}`, finalHL, [12], { maxSum })
}
