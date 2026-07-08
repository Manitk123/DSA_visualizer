import { create } from 'zustand'

export type PlaybackStatus = 'idle' | 'loading' | 'ready' | 'playing' | 'paused'

interface PlayerState {
  status: PlaybackStatus
  currentIndex: number
  totalSteps: number
  speed: number
  // Actions
  setStatus: (s: PlaybackStatus) => void
  setTotalSteps: (n: number) => void
  setCurrentIndex: (i: number) => void
  setSpeed: (s: number) => void
  play: () => void
  pause: () => void
  reset: () => void
  stepForward: () => void
  stepBackward: () => void
  seek: (index: number) => void
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  status: 'idle',
  currentIndex: 0,
  totalSteps: 0,
  speed: 1,

  setStatus: (status) => set({ status }),
  setTotalSteps: (totalSteps) => set({ totalSteps }),
  setCurrentIndex: (currentIndex) => set({ currentIndex }),
  setSpeed: (speed) => set({ speed }),

  play: () => {
    const { status } = get()
    if (status === 'ready' || status === 'paused') {
      set({ status: 'playing' })
    }
  },

  pause: () => {
    if (get().status === 'playing') {
      set({ status: 'paused' })
    }
  },

  reset: () => set({ status: 'ready', currentIndex: 0 }),

  stepForward: () => {
    const { currentIndex, totalSteps } = get()
    if (currentIndex < totalSteps - 1) {
      set({ currentIndex: currentIndex + 1, status: 'paused' })
    }
  },

  stepBackward: () => {
    const { currentIndex } = get()
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1, status: 'paused' })
    }
  },

  seek: (index) => {
    const { totalSteps } = get()
    const clamped = Math.max(0, Math.min(index, totalSteps - 1))
    set({ currentIndex: clamped, status: 'paused' })
  },
}))
