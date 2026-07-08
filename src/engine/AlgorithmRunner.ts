import type { Snapshot } from './types'

/**
 * Runs an algorithm generator to completion and returns the full snapshot array.
 * For large inputs, use AlgorithmWorker instead to avoid blocking the main thread.
 */
export function runAlgorithm(
  generator: Generator<Snapshot>,
): Snapshot[] {
  const snapshots: Snapshot[] = []
  let result = generator.next()
  while (!result.done) {
    snapshots.push(result.value)
    result = generator.next()
  }
  return snapshots
}

/**
 * Lazily collects snapshots from a generator, calling onSnapshot for each.
 * Useful for streaming snapshots in a Web Worker.
 */
export async function streamAlgorithm(
  generator: Generator<Snapshot>,
  onSnapshot: (snapshot: Snapshot) => void,
  signal?: AbortSignal,
): Promise<void> {
  for (const snapshot of generator) {
    if (signal?.aborted) break
    onSnapshot(snapshot)
    // Yield to event loop every 100 snapshots to avoid blocking
    if (snapshot.step % 100 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0))
    }
  }
}
