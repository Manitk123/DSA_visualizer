import { useEffect, useCallback, useRef } from 'react'
import { usePlayerStore } from '../store/playerStore'
import { useAlgorithmStore } from '../store/algorithmStore'
import { stepDuration } from '../animations/config'

/**
 * Drives the playback loop — advances currentIndex on a timer
 * when status === 'playing', respecting the speed multiplier.
 */
export function usePlaybackLoop() {
  const { status, currentIndex, totalSteps, speed, setCurrentIndex, setStatus } = usePlayerStore()
  const { snapshots } = useAlgorithmStore()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    clearTimer()

    if (status !== 'playing') return
    if (currentIndex >= totalSteps - 1) {
      setStatus('paused')
      return
    }

    const duration = stepDuration(speed)
    timerRef.current = setTimeout(() => {
      setCurrentIndex(currentIndex + 1)
    }, duration)

    return clearTimer
  }, [status, currentIndex, totalSteps, speed, setCurrentIndex, setStatus, clearTimer])

  return { currentSnapshot: snapshots[currentIndex] ?? null }
}
