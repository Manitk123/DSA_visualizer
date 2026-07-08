import { useEffect, useCallback } from 'react'
import { usePlayerStore } from '../store/playerStore'

/**
 * Global keyboard shortcuts for playback control.
 * Space = play/pause | ← = step back | → = step forward | Home = reset | End = go to last step
 */
export function useKeyboardShortcuts() {
  const { status, play, pause, stepForward, stepBackward, reset, seek, totalSteps } =
    usePlayerStore()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't fire when user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      switch (e.key) {
        case ' ':
          e.preventDefault()
          status === 'playing' ? pause() : play()
          break
        case 'ArrowRight':
          e.preventDefault()
          stepForward()
          break
        case 'ArrowLeft':
          e.preventDefault()
          stepBackward()
          break
        case 'Home':
          e.preventDefault()
          reset()
          break
        case 'End':
          e.preventDefault()
          seek(totalSteps - 1)
          break
      }
    },
    [status, play, pause, stepForward, stepBackward, reset, seek, totalSteps],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}
