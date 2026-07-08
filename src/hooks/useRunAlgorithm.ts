import { useCallback } from 'react'
import { useAlgorithmStore } from '../store/algorithmStore'
import { usePlayerStore } from '../store/playerStore'
import { runAlgorithm } from '../engine/AlgorithmRunner'
import type { AlgorithmMeta } from '../engine/types'

// Sorting
import { bubbleSort } from '../engine/algorithms/sorting/bubbleSort'
import { insertionSort } from '../engine/algorithms/sorting/insertionSort'
import { selectionSort } from '../engine/algorithms/sorting/selectionSort'
import { mergeSort } from '../engine/algorithms/sorting/mergeSort'
import { quickSort } from '../engine/algorithms/sorting/quickSort'
import { heapSort } from '../engine/algorithms/sorting/heapSort'
// Arrays
import { slidingWindow } from '../engine/algorithms/arrays/slidingWindow'
import { twoPointers } from '../engine/algorithms/arrays/twoPointers'
import { prefixSum } from '../engine/algorithms/arrays/prefixSum'
// Linked Lists
import { linkedListReversal } from '../engine/algorithms/linkedList/reversal'
import { cycleDetection } from '../engine/algorithms/linkedList/cycleDetection'
// Trees
import { bfsTraversal, dfsTraversal } from '../engine/algorithms/trees/traversals'
// Graphs
import { dijkstra } from '../engine/algorithms/graphs/dijkstra'

function getGenerator(algo: AlgorithmMeta, input: unknown) {
  const arr = Array.isArray(input) ? (input as number[]) : []
  switch (algo.id) {
    case 'bubble-sort':      return bubbleSort(arr)
    case 'insertion-sort':   return insertionSort(arr)
    case 'selection-sort':   return selectionSort(arr)
    case 'merge-sort':       return mergeSort(arr)
    case 'quick-sort':       return quickSort(arr)
    case 'heap-sort':        return heapSort(arr)
    case 'sliding-window':   return slidingWindow(arr, 3)
    case 'two-pointers':     return twoPointers(arr, 10)
    case 'prefix-sum':       return prefixSum(arr)
    case 'linked-list-reversal': return linkedListReversal(arr)
    case 'cycle-detection':  return cycleDetection(arr, 2)
    case 'bfs-traversal':    return bfsTraversal(arr)
    case 'dfs-traversal':    return dfsTraversal(arr)
    case 'dijkstra':         return dijkstra('A')
    default:                 throw new Error(`Unknown algorithm: ${algo.id}`)
  }
}

export function useRunAlgorithm() {
  const { selectedAlgorithm, customInput, setSnapshots } = useAlgorithmStore()
  const { setStatus, setTotalSteps, reset: resetPlayer } = usePlayerStore()

  const run = useCallback(() => {
    if (!selectedAlgorithm) return

    setStatus('loading')
    resetPlayer()

    try {
      const input = JSON.parse(customInput || JSON.stringify(selectedAlgorithm.defaultInput))
      const generator = getGenerator(selectedAlgorithm, input)
      const snapshots = runAlgorithm(generator)
      setSnapshots(snapshots)
      setTotalSteps(snapshots.length)
      setStatus('ready')
    } catch (err) {
      console.error('Algorithm run failed:', err)
      setStatus('idle')
    }
  }, [selectedAlgorithm, customInput, setSnapshots, setStatus, setTotalSteps, resetPlayer])

  return { run }
}
