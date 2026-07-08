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

export function* quickSort(input: number[]): Generator<Snapshot> {
  step = 0
  const arr = [...input]
  yield snap(arr, 'Starting Quick Sort', {}, [0])
  yield* quickSortHelper(arr, 0, arr.length - 1)
  yield {
    step: step++,
    description: 'Quick Sort complete!',
    highlightedLines: [20],
    visualizerType: 'array',
    elements: arr.map((v, i) => ({ id: `el-${i}`, value: v, status: 'sorted' })),
  }
}

function* quickSortHelper(arr: number[], low: number, high: number): Generator<Snapshot> {
  if (low < high) {
    const [pivotIndex, snapshots] = yield* partition(arr, low, high)
    for (const s of snapshots) yield s

    yield snap(arr, `Pivot ${arr[pivotIndex]} is in its correct position at index ${pivotIndex}`, { [pivotIndex]: 'sorted' }, [8])
    yield* quickSortHelper(arr, low, pivotIndex - 1)
    yield* quickSortHelper(arr, pivotIndex + 1, high)
  }
}

function* partition(
  arr: number[],
  low: number,
  high: number,
): Generator<never, [number, Snapshot[]], unknown> {
  const snapshots: Snapshot[] = []
  const pivot = arr[high]
  snapshots.push(snap(arr, `Pivot selected: ${pivot} (index ${high})`, { [high]: 'pivot' }, [12]))

  let i = low - 1

  for (let j = low; j < high; j++) {
    snapshots.push(snap(arr, `Comparing ${arr[j]} with pivot ${pivot}`, { [j]: 'comparing', [high]: 'pivot' }, [14]))

    if (arr[j] <= pivot) {
      i++
      snapshots.push(snap(arr, `${arr[j]} ≤ ${pivot}, swapping ${arr[i]} and ${arr[j]}`, { [i]: 'swapping', [j]: 'swapping', [high]: 'pivot' }, [16, 17]))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
      snapshots.push(snap(arr, `Swapped. i = ${i}`, { [i]: 'swapping', [high]: 'pivot' }, [17]))
    }
  }

  snapshots.push(snap(arr, `Placing pivot ${pivot} at index ${i + 1}`, { [i + 1]: 'swapping', [high]: 'pivot' }, [20]))
  ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
  snapshots.push(snap(arr, `Pivot ${pivot} placed at index ${i + 1}`, { [i + 1]: 'pivot' }, [20]))

  return [i + 1, snapshots]
}
