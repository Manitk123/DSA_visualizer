import type { ArrayElement, Snapshot } from '../../types'

export function* insertionSort(input: number[]): Generator<Snapshot> {
  const arr = [...input]
  const n = arr.length
  let step = 0
  const sortedIndices = new Set<number>([0])

  const snap = (
    description: string,
    highlights: Partial<Record<number, ArrayElement['status']>>,
    lines: number[],
  ): Snapshot => ({
    step: step++,
    description,
    highlightedLines: lines,
    visualizerType: 'array',
    elements: arr.map((v, i) => ({
      id: `el-${i}`,
      value: v,
      status: sortedIndices.has(i) ? 'sorted' : (highlights[i] ?? 'default'),
    })),
  })

  yield snap('Starting Insertion Sort', {}, [0])

  for (let i = 1; i < n; i++) {
    const key = arr[i]
    let j = i - 1
    yield snap(`Picking key = ${key}`, { [i]: 'current' }, [3, 4])

    while (j >= 0 && arr[j] > key) {
      yield snap(`${arr[j]} > ${key}, shifting right`, { [j]: 'comparing', [j + 1]: 'swapping' }, [6, 7])
      arr[j + 1] = arr[j]
      j--
      yield snap(`Shifted. Checking next...`, { [j + 1]: 'swapping' }, [6])
    }
    arr[j + 1] = key
    sortedIndices.add(i)
    yield snap(`Placed ${key} at position ${j + 1}`, { [j + 1]: 'sorted' }, [9])
  }

  yield snap('Insertion Sort complete!', {}, [11])
}
