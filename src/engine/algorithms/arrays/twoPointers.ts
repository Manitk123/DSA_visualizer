import type { ArrayElement, Snapshot } from '../../types'

// Two Pointers: finds a pair that sums to target in a sorted array
export function* twoPointers(input: number[], target: number = 10): Generator<Snapshot> {
  const arr = [...input].sort((a, b) => a - b)
  let step = 0
  let left = 0
  let right = arr.length - 1

  const snap = (
    desc: string,
    highlights: Partial<Record<number, ArrayElement['status']>>,
    lines: number[],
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
    pointers: [
      { id: 'left', label: 'L', targetId: `el-${left}`, status: 'current' },
      { id: 'right', label: 'R', targetId: `el-${right}`, status: 'highlight' },
    ],
  })

  yield snap(`Two Pointers: find pair summing to ${target} (sorted array)`, { [left]: 'current', [right]: 'highlight' }, [0])

  while (left < right) {
    const sum = arr[left] + arr[right]
    yield snap(`${arr[left]} + ${arr[right]} = ${sum}`, { [left]: 'comparing', [right]: 'comparing' }, [4])

    if (sum === target) {
      yield snap(`Found! ${arr[left]} + ${arr[right]} = ${target}`, { [left]: 'sorted', [right]: 'sorted' }, [6])
      return
    } else if (sum < target) {
      yield snap(`${sum} < ${target}, move left pointer right`, { [left]: 'swapping', [right]: 'highlight' }, [8])
      left++
    } else {
      yield snap(`${sum} > ${target}, move right pointer left`, { [left]: 'current', [right]: 'swapping' }, [10])
      right--
    }
  }

  yield snap(`No pair found that sums to ${target}`, {}, [13])
}
