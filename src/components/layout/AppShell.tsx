import { Group, Panel, Separator } from 'react-resizable-panels'
import { Sidebar } from './Sidebar'
import { VisualizationCanvas } from './VisualizationCanvas'
import { ControlBar } from './ControlBar'
import { CodeViewerPanel } from './CodeViewerPanel'
import { useUIStore } from '../../store/uiStore'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { usePlaybackLoop } from '../../hooks/usePlaybackLoop'

export function AppShell() {
  useKeyboardShortcuts()
  usePlaybackLoop()

  const { sidebarOpen, setSidebarOpen, codePanelOpen, setCodePanelOpen } = useUIStore()

  return (
    <div className="flex flex-col h-full bg-surface-950">
      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-surface-900 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <button
            id="toggle-sidebar"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="btn-icon btn-ghost"
            aria-label="Toggle sidebar"
            title="Toggle sidebar"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
              <span className="text-[9px] font-black text-white">D</span>
            </div>
            <span className="text-sm font-semibold text-white hidden sm:block">DSA Visualizer</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="toggle-code-panel"
            onClick={() => setCodePanelOpen(!codePanelOpen)}
            className={`btn-icon btn-ghost text-xs font-mono ${codePanelOpen ? 'text-primary-400' : ''}`}
            aria-label="Toggle code panel"
            title="Toggle code panel"
          >
            {'</>'}
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* ── Main layout ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — CSS-controlled width so no panel-count changes */}
        <div
          className="flex-shrink-0 overflow-hidden border-r border-white/5 bg-surface-900 transition-all duration-200 ease-in-out"
          style={{ width: sidebarOpen ? 280 : 0 }}
        >
          <div className="w-[280px] h-full">
            <Sidebar />
          </div>
        </div>

        {/* Center: Canvas + Controls — flex-1 always fills remaining space */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <VisualizationCanvas />
          </div>
          <ControlBar />
        </div>

        {/* Code panel — CSS-controlled width */}
        <div
          className="flex-shrink-0 overflow-hidden border-l border-white/5 bg-surface-900 transition-all duration-200 ease-in-out"
          style={{ width: codePanelOpen ? 360 : 0 }}
        >
          <div className="w-[360px] h-full">
            <CodeViewerPanel />
          </div>
        </div>
      </div>

      {/* ARIA live region for accessibility */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        id="aria-announcer"
      />
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useUIStore()
  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className="btn-icon btn-ghost"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title="Toggle theme"
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
        </svg>
      )}
    </button>
  )
}
