import { create } from 'zustand'

interface UIState {
  theme: 'dark' | 'light'
  sidebarOpen: boolean
  codePanelOpen: boolean
  legendVisible: boolean
  activeTooltip: string | null

  toggleTheme: () => void
  setSidebarOpen: (open: boolean) => void
  setCodePanelOpen: (open: boolean) => void
  setLegendVisible: (v: boolean) => void
  setActiveTooltip: (id: string | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'dark',
  sidebarOpen: true,
  codePanelOpen: true,
  legendVisible: true,
  activeTooltip: null,

  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      return { theme: next }
    }),

  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setCodePanelOpen: (codePanelOpen) => set({ codePanelOpen }),
  setLegendVisible: (legendVisible) => set({ legendVisible }),
  setActiveTooltip: (activeTooltip) => set({ activeTooltip }),
}))
