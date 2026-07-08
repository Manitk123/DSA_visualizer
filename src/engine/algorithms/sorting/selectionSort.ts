import type { ArrayElement, Snapshot } from '../../types'

export function* selectionSort(input: number[]): Generator<Snapshot> {
  const arr = [...input]
  const n = arr.length
  let step = 0
  const sortedIndices = new Set<number>()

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

  yield snap('Starting Selection Sort', {}, [0])

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    yield snap(`Finding minimum in range [${i}, ${n - 1}]`, { [i]: 'current' }, [3])

    for (let j = i + 1; j < n; j++) {
      yield snap(`Comparing ${arr[j]} with current min ${arr[minIdx]}`, { [j]: 'comparing', [minIdx]: 'pivot' }, [5, 6])
      if (arr[j] < arr[minIdx]) {
        minIdx = j
        yield snap(`New minimum found: ${arr[minIdx]} at index ${minIdx}`, { [minIdx]: 'pivot' }, [7])
      }
    }

    if (minIdx !== i) {
      yield snap(`Swapping ${arr[i]} and ${arr[minIdx]}`, { [i]: 'swapping', [minIdx]: 'swapping' }, [10, 11])
      ;[arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]
    }

    sortedIndices.add(i)
    yield snap(`${arr[i]} is in its sorted position`, { [i]: 'sorted' }, [13])
  }
  sortedIndices.add(n - 1)
  yield snap('Selection Sort complete!', {}, [15])
}
