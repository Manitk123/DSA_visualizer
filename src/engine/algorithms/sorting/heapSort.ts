import type { ArrayElement, Snapshot } from '../../types'

let step = 0

function snap(
  arr: number[],
  description: string,
  highlights: Partial<Record<number, ArrayElement['status']>>,
  lines: number[],
): Snapshot {
  return {
    step: step++,
    description,
    highlightedLines: lines,
    visualizerType: 'array',
    elements: arr.map((v, i) => ({
      id: `el-${i}`,
      value: v,
      status: highlights[i] ?? 'default',
    })),
  }
}

function* heapify(arr: number[], n: number, i: number): Generator<Snapshot> {
  let largest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  yield snap(arr, `Heapifying subtree at index ${i}`, { [i]: 'current' }, [4])

  if (left < n && arr[left] > arr[largest]) {
    largest = left
  }
  if (right < n && arr[right] > arr[largest]) {
    largest = right
  }

  if (largest !== i) {
    yield snap(arr, `Swapping ${arr[i]} and ${arr[largest]}`, { [i]: 'swapping', [largest]: 'swapping' }, [10, 11])
    ;[arr[i], arr[largest]] = [arr[largest], arr[i]]
    yield snap(arr, `Heapified`, { [i]: 'comparing', [largest]: 'comparing' }, [12])
    yield* heapify(arr, n, largest)
  }
}

export function* heapSort(input: number[]): Generator<Snapshot> {
  step = 0
  const arr = [...input]
  const n = arr.length
  yield snap(arr, 'Starting Heap Sort — building max heap', {}, [0])

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(arr, n, i)
  }
  yield snap(arr, 'Max heap built!', {}, [6])

  // Extract elements from heap
  const sortedSet = new Set<number>()
  for (let i = n - 1; i > 0; i--) {
    yield snap(arr, `Moving max element ${arr[0]} to position ${i}`, { [0]: 'pivot', [i]: 'swapping' }, [14])
    ;[arr[0], arr[i]] = [arr[i], arr[0]]
    sortedSet.add(i)
    yield {
      step: step++,
      description: `${arr[i]} placed in sorted position`,
      highlightedLines: [15],
      visualizerType: 'array',
      elements: arr.map((v, idx) => ({
        id: `el-${idx}`,
        value: v,
        status: sortedSet.has(idx) ? 'sorted' : 'default',
      })),
    }
    yield* heapify(arr, i, 0)
  }
  sortedSet.add(0)
  yield {
    step: step++,
    description: 'Heap Sort complete!',
    highlightedLines: [18],
    visualizerType: 'array',
    elements: arr.map((v, i) => ({ id: `el-${i}`, value: v, status: 'sorted' })),
  }
}
