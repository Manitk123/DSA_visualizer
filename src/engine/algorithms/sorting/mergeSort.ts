import type { ArrayElement, Snapshot } from '../../types'

let globalStep = 0

function makeSnap(
  arr: number[],
  description: string,
  highlights: Partial<Record<number, ArrayElement['status']>>,
  lines: number[],
): Snapshot {
  return {
    step: globalStep++,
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

export function* mergeSort(input: number[]): Generator<Snapshot> {
  globalStep = 0
  const arr = [...input]
  yield makeSnap(arr, 'Starting Merge Sort', {}, [0])
  yield* mergeSortHelper(arr, 0, arr.length - 1, arr)
  // Mark all sorted
  yield {
    step: globalStep++,
    description: 'Merge Sort complete!',
    highlightedLines: [20],
    visualizerType: 'array',
    elements: arr.map((v, i) => ({ id: `el-${i}`, value: v, status: 'sorted' })),
  }
}

function* mergeSortHelper(
  arr: number[],
  left: number,
  right: number,
  fullArr: number[],
): Generator<Snapshot> {
  if (left >= right) return

  const mid = Math.floor((left + right) / 2)
  const hlLeft: Partial<Record<number, ArrayElement['status']>> = {}
  for (let i = left; i <= mid; i++) hlLeft[i] = 'comparing'
  yield makeSnap(fullArr, `Dividing [${left}..${right}] → left half [${left}..${mid}]`, hlLeft, [4])

  yield* mergeSortHelper(arr, left, mid, fullArr)
  yield* mergeSortHelper(arr, mid + 1, right, fullArr)

  const hlRight: Partial<Record<number, ArrayElement['status']>> = {}
  for (let i = mid + 1; i <= right; i++) hlRight[i] = 'highlight'
  yield makeSnap(fullArr, `Merging [${left}..${mid}] and [${mid + 1}..${right}]`, hlRight, [8])

  yield* merge(arr, left, mid, right, fullArr)
}

function* merge(
  arr: number[],
  left: number,
  mid: number,
  right: number,
  fullArr: number[],
): Generator<Snapshot> {
  const leftArr = arr.slice(left, mid + 1)
  const rightArr = arr.slice(mid + 1, right + 1)
  let i = 0, j = 0, k = left

  while (i < leftArr.length && j < rightArr.length) {
    const hi: Partial<Record<number, ArrayElement['status']>> = { [k]: 'comparing' }
    yield makeSnap(fullArr, `Comparing ${leftArr[i]} and ${rightArr[j]}`, hi, [12])

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i]
      fullArr[k] = leftArr[i]
      i++
    } else {
      arr[k] = rightArr[j]
      fullArr[k] = rightArr[j]
      j++
    }
    const placed: Partial<Record<number, ArrayElement['status']>> = { [k]: 'swapping' }
    yield makeSnap(fullArr, `Placed ${fullArr[k]} at index ${k}`, placed, [14])
    k++
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i]
    fullArr[k] = leftArr[i]
    const placed: Partial<Record<number, ArrayElement['status']>> = { [k]: 'swapping' }
    yield makeSnap(fullArr, `Copying remaining ${leftArr[i]}`, placed, [17])
    i++; k++
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j]
    fullArr[k] = rightArr[j]
    const placed: Partial<Record<number, ArrayElement['status']>> = { [k]: 'swapping' }
    yield makeSnap(fullArr, `Copying remaining ${rightArr[j]}`, placed, [17])
    j++; k++
  }
}
