import { create } from 'zustand'
import type { Snapshot } from '../engine/types'
import type { AlgorithmMeta } from '../engine/types'

interface AlgorithmState {
  selectedAlgorithm: AlgorithmMeta | null
  snapshots: Snapshot[]
  customInput: string          // JSON string of the user's input
  codeLanguage: 'python' | 'javascript'

  setAlgorithm: (algo: AlgorithmMeta) => void
  setSnapshots: (snaps: Snapshot[]) => void
  setCustomInput: (input: string) => void
  setCodeLanguage: (lang: 'python' | 'javascript') => void
  clearSnapshots: () => void
}

export const useAlgorithmStore = create<AlgorithmState>((set) => ({
  selectedAlgorithm: null,
  snapshots: [],
  customInput: '',
  codeLanguage: 'javascript',

  setAlgorithm: (algo) =>
    set({ selectedAlgorithm: algo, customInput: JSON.stringify(algo.defaultInput) }),

  setSnapshots: (snapshots) => set({ snapshots }),

  setCustomInput: (customInput) => set({ customInput }),

  setCodeLanguage: (codeLanguage) => set({ codeLanguage }),

  clearSnapshots: () => set({ snapshots: [] }),
}))
