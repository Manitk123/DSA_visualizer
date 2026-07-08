import type { ArrayElement, Snapshot } from '../../types'

function makeElements(arr: number[]): ArrayElement[] {
  return arr.map((v, i) => ({ id: `el-${i}`, value: v, status: 'default' }))
}

export function* bubbleSort(input: number[]): Generator<Snapshot> {
  const arr = [...input]
  const n = arr.length
  let step = 0

  const snap = (
    description: string,
    highlights: Partial<Record<number, ArrayElement['status']>>,
    highlightedLines: number[],
    sorted: Set<number> = new Set(),
  ): Snapshot => {
    const elements: ArrayElement[] = arr.map((v, i) => ({
      id: `el-${i}`,
      value: v,
      status: sorted.has(i) ? 'sorted' : (highlights[i] ?? 'default'),
    }))
    return { step: step++, description, highlightedLines, visualizerType: 'array', elements }
  }

  const sortedIndices = new Set<number>()

  yield snap('Starting Bubble Sort', {}, [0])

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield snap(`Comparing ${arr[j]} and ${arr[j + 1]}`, { [j]: 'comparing', [j + 1]: 'comparing' }, [4, 5], sortedIndices)

      if (arr[j] > arr[j + 1]) {
        yield snap(`Swapping ${arr[j]} and ${arr[j + 1]}`, { [j]: 'swapping', [j + 1]: 'swapping' }, [6, 7], sortedIndices)
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        yield snap(`Swapped → ${arr[j]} and ${arr[j + 1]}`, { [j]: 'swapping', [j + 1]: 'swapping' }, [6, 7], sortedIndices)
      }
    }
    sortedIndices.add(n - 1 - i)
    yield snap(`Pass ${i + 1} complete. Element ${arr[n - 1 - i]} is sorted.`, {}, [9], sortedIndices)
  }
  sortedIndices.add(0)
  yield snap('Bubble Sort complete!', {}, [11], sortedIndices)
}
