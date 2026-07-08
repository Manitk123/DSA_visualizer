import type { AlgorithmMeta } from '../engine/types'

export const algorithmRegistry: AlgorithmMeta[] = [
  // ─── Sorting ───────────────────────────────────────────────────────────────
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    defaultInput: [64, 34, 25, 12, 22, 11, 90],
    code: [
      {
        language: 'python',
        code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
        # arr[n-1-i] is now in sorted position
    return arr
    # O(n²) time, O(1) space
    # Stable sort`,
      },
      {
        language: 'javascript',
        code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
    // arr[n-1-i] is in sorted position
  }
  return arr;
  // Sorted!
}`,
      },
    ],
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    description: 'Builds the sorted array one item at a time by taking each element and inserting it into its correct position.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    defaultInput: [64, 34, 25, 12, 22, 11, 90],
    code: [
      {
        language: 'python',
        code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr
    # O(n²) time, O(1) space
    # Stable sort
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
  // Stable, O(n²) worst case
  // Done!
}`,
      },
    ],
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    description: 'Divides the array into sorted and unsorted parts. Repeatedly selects the minimum element from the unsorted part.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    defaultInput: [64, 25, 12, 22, 11],
    code: [
      {
        language: 'python',
        code: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
        # arr[i] is now sorted
    return arr
    # O(n²) always
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    // arr[i] is in sorted position
  }
  return arr;
  // O(n²) always
  // Done!
}`,
      },
    ],
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    description: 'Divide and conquer: recursively splits the array in half, sorts each half, then merges them back in order.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    defaultInput: [38, 27, 43, 3, 9, 82, 10],
    code: [
      {
        language: 'python',
        code: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result += left[i:] + right[j:]
    return result
    # O(n log n), O(n) space
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
  // O(n log n), stable
  // Done!
}`,
      },
    ],
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    description: 'Picks a pivot element and partitions the array around it, recursively sorting the subarrays.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    defaultInput: [10, 7, 8, 9, 1, 5],
    code: [
      {
        language: 'python',
        code: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1
    # Pivot placed correctly
    # O(n log n) average
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
  // O(n log n) average
  // Done!
}`,
      },
    ],
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    description: 'Builds a max-heap from the array, then repeatedly extracts the maximum element to produce the sorted output.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(1)',
    stable: false,
    defaultInput: [12, 11, 13, 5, 6, 7],
    code: [
      {
        language: 'python',
        code: `def heap_sort(arr):
    n = len(arr)
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

def heapify(arr, n, i):
    largest = i
    left, right = 2*i+1, 2*i+2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)
    # O(n log n), in-place
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n/2)-1; i >= 0; i--)
    heapify(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
}
function heapify(arr, n, i) {
  let largest = i;
  const l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
  // O(n log n), in-place
  // Done!
}`,
      },
    ],
  },
  // ─── Arrays ────────────────────────────────────────────────────────────────
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    category: 'arrays',
    description: 'Maintains a window of fixed/variable size that slides across the array to find optimal subarrays in O(n) time.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    defaultInput: [2, 1, 5, 1, 3, 2, 9, 4],
    code: [
      {
        language: 'python',
        code: `def max_sum_subarray(arr, k):
    n = len(arr)
    window_sum = sum(arr[:k])
    max_sum = window_sum
    max_start = 0
    for i in range(k, n):
        window_sum += arr[i] - arr[i - k]
        if window_sum > max_sum:
            max_sum = window_sum
            max_start = i - k + 1
    return max_sum, max_start
    # O(n) linear scan
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function maxSumSubarray(arr, k) {
  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  let maxSum = windowSum, maxStart = 0;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    if (windowSum > maxSum) {
      maxSum = windowSum;
      maxStart = i - k + 1;
    }
  }
  return { maxSum, maxStart };
  // O(n) linear scan
  // Done!
}`,
      },
    ],
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    category: 'arrays',
    description: 'Uses two pointers moving towards each other to find pairs, triplets, or subarrays satisfying a condition in O(n).',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    defaultInput: [1, 2, 3, 4, 5, 6, 7, 8],
    code: [
      {
        language: 'python',
        code: `def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target:
            return left, right
        elif s < target:
            left += 1
        else:
            right -= 1
    return None
    # O(n) on sorted array
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function twoSum(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    else if (sum < target) left++;
    else right--;
  }
  return null;
  // O(n) on sorted array
  // Done!
}`,
      },
    ],
  },
  {
    id: 'prefix-sum',
    name: 'Prefix Sum',
    category: 'arrays',
    description: 'Precomputes cumulative sums so any range sum query can be answered in O(1) after O(n) preprocessing.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    defaultInput: [3, 1, 4, 1, 5, 9, 2, 6],
    code: [
      {
        language: 'python',
        code: `def build_prefix(arr):
    n = len(arr)
    prefix = [0] * (n + 1)
    for i in range(1, n + 1):
        prefix[i] = prefix[i-1] + arr[i-1]
    return prefix

def range_query(prefix, l, r):
    return prefix[r + 1] - prefix[l]
    # O(1) query after O(n) build
    # Done!`,
      },
      {
        language: 'javascript',
        code: `function buildPrefix(arr) {
  const prefix = new Array(arr.length + 1).fill(0);
  for (let i = 1; i <= arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i - 1];
  }
  return prefix;
}
function rangeQuery(prefix, l, r) {
  return prefix[r + 1] - prefix[l];
  // O(1) query after O(n) build
  // Done!
}`,
      },
    ],
  },
  // ─── Linked Lists ──────────────────────────────────────────────────────────
  {
    id: 'linked-list-reversal',
    name: 'Linked List Reversal',
    category: 'linkedList',
    description: 'Reverses a singly linked list in-place using three pointers (prev, curr, next) in O(n) time.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    defaultInput: [1, 2, 3, 4, 5],
    code: [
      {
        language: 'python',
        code: `def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
    # O(n) time, O(1) space
    # head is now the tail`,
      },
      {
        language: 'javascript',
        code: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
  // O(n) time, O(1) space
  // prev is the new head
}`,
      },
    ],
  },
  {
    id: 'cycle-detection',
    name: "Floyd's Cycle Detection",
    category: 'linkedList',
    description: "Floyd's tortoise and hare algorithm detects cycles in O(n) time using two pointers at different speeds.",
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    defaultInput: [3, 1, 4, 1, 5, 2],
    code: [
      {
        language: 'python',
        code: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False
    # O(n) time, O(1) space
    # No cycle found`,
      },
      {
        language: 'javascript',
        code: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
  // O(n) time, O(1) space
  // No cycle found
}`,
      },
    ],
  },
  // ─── Trees ─────────────────────────────────────────────────────────────────
  {
    id: 'bfs-traversal',
    name: 'BFS Traversal',
    category: 'trees',
    description: 'Breadth-First Search visits all nodes level by level using a queue. Guarantees shortest path in unweighted graphs.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    defaultInput: [50, 30, 70, 20, 40, 60, 80],
    code: [
      {
        language: 'python',
        code: `from collections import deque
def bfs(root):
    if not root: return []
    queue = deque([root])
    result = []
    while queue:
        node = queue.popleft()
        result.append(node.val)
        if node.left: queue.append(node.left)
        if node.right: queue.append(node.right)
    return result
    # O(n) time and space
    # BFS complete!`,
      },
      {
        language: 'javascript',
        code: `function bfs(root) {
  if (!root) return [];
  const queue = [root], result = [];
  while (queue.length) {
    const node = queue.shift();
    result.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
  // O(n) time and space
  // BFS complete!
}`,
      },
    ],
  },
  {
    id: 'dfs-traversal',
    name: 'DFS Traversal',
    category: 'trees',
    description: 'Depth-First Search (Inorder) visits Left → Root → Right, producing a sorted sequence for BSTs.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(h)',
    defaultInput: [50, 30, 70, 20, 40, 60, 80],
    code: [
      {
        language: 'python',
        code: `def inorder(root, result=[]):
    if not root:
        return
    inorder(root.left, result)
    result.append(root.val)
    inorder(root.right, result)
    return result
    # O(n) time, O(h) stack space
    # Inorder complete!`,
      },
      {
        language: 'javascript',
        code: `function inorder(root, result = []) {
  if (!root) return result;
  inorder(root.left, result);
  result.push(root.val);
  inorder(root.right, result);
  return result;
  // O(n) time, O(h) stack space
  // Inorder complete!
}`,
      },
    ],
  },
  // ─── Graphs ────────────────────────────────────────────────────────────────
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'graphs',
    description: "Greedy shortest-path algorithm for weighted graphs with non-negative edges. Uses a priority queue for efficiency.",
    timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(V²)' },
    spaceComplexity: 'O(V)',
    defaultInput: [],
    code: [
      {
        language: 'python',
        code: `import heapq
def dijkstra(graph, start):
    dist = {v: float('inf') for v in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in graph[u]:
            alt = dist[u] + w
            if alt < dist[v]:
                dist[v] = alt
                heapq.heappush(pq, (alt, v))
    return dist
    # O(E log V) with binary heap
    # Shortest paths found!`,
      },
      {
        language: 'javascript',
        code: `function dijkstra(graph, start) {
  const dist = {};
  for (const v in graph) dist[v] = Infinity;
  dist[start] = 0;
  const pq = [[0, start]];
  while (pq.length) {
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const alt = dist[u] + w;
      if (alt < dist[v]) {
        dist[v] = alt;
        pq.push([alt, v]);
        pq.sort((a, b) => a[0] - b[0]);
      }
    }
  }
  return dist;
  // Shortest paths found!
}`,
      },
    ],
  },
]

export const algorithmById = new Map(algorithmRegistry.map((a) => [a.id, a]))

export const algorithmsByCategory = algorithmRegistry.reduce(
  (acc, algo) => {
    if (!acc[algo.category]) acc[algo.category] = []
    acc[algo.category].push(algo)
    return acc
  },
  {} as Record<string, AlgorithmMeta[]>,
)

export const categoryMeta = {
  sorting: { label: 'Sorting', icon: '⚡', color: 'primary' },
  arrays: { label: 'Arrays & Strings', icon: '📊', color: 'accent' },
  linkedList: { label: 'Linked Lists', icon: '🔗', color: 'violet' },
  trees: { label: 'Trees', icon: '🌳', color: 'green' },
  graphs: { label: 'Graphs', icon: '🕸️', color: 'orange' },
} as const
