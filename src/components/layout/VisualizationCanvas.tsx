import { useAlgorithmStore } from '../../store/algorithmStore'
import { ArrayVisualizer } from '../visualizers/ArrayVisualizer'
import { NodeGraphVisualizer } from '../visualizers/NodeGraphVisualizer'
import { usePlayerStore } from '../../store/playerStore'
import { motion, AnimatePresence } from 'framer-motion'
import { categoryMeta } from '../../data/algorithmMeta'

export function VisualizationCanvas() {
  const { snapshots, selectedAlgorithm } = useAlgorithmStore()
  const { currentIndex, totalSteps, status } = usePlayerStore()
  const snapshot = snapshots[currentIndex]
  const vizType = snapshot?.visualizerType
  const progress = totalSteps > 1 ? (currentIndex / (totalSteps - 1)) * 100 : 0

  return (
    <div className="relative flex flex-col h-full overflow-hidden">

      {/* ── Ambient background glows ─────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary-900/20 rounded-full blur-3xl" />
      </div>

      {/* ── Top info bar (when algorithm is selected) ─────────────────── */}
      <AnimatePresence>
        {selectedAlgorithm && status !== 'idle' && (
          <motion.div
            key="info-bar"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex items-center justify-between px-5 py-2.5 border-b border-white/5 bg-black/20 backdrop-blur-sm shrink-0"
          >
            <div className="flex items-center gap-3">
              <span className="text-base">
                {categoryMeta[selectedAlgorithm.category]?.icon ?? '⚡'}
              </span>
              <div>
                <h2 className="text-sm font-bold text-white leading-none">
                  {selectedAlgorithm.name}
                </h2>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {selectedAlgorithm.timeComplexity.average} · {selectedAlgorithm.spaceComplexity} space
                </p>
              </div>
            </div>

            {/* Step counter + mini progress arc */}
            <div className="flex items-center gap-4">
              {/* Progress bar */}
              <div className="hidden sm:flex flex-col items-end gap-1">
                <span className="text-[10px] text-slate-500 font-mono tabular-nums">
                  {currentIndex + 1} <span className="text-slate-700">/</span> {totalSteps} steps
                </span>
                <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-500"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
              </div>

              {/* Status pill */}
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                status === 'playing'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : status === 'paused'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
              }`}>
                {status === 'playing' && (
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                {status === 'playing' ? 'Playing' : status === 'paused' ? 'Paused' : 'Ready'}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step description banner ───────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {snapshot?.description && (
          <motion.div
            key={snapshot.step}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="relative z-10 px-5 py-2 border-b border-white/5 bg-black/10 shrink-0"
          >
            <p className="text-[12px] text-slate-300 font-medium text-center">
              {snapshot.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Loading overlay ───────────────────────────────────────────── */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-surface-900/80 backdrop-blur-sm"
          >
            <div className="flex flex-col items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-full border-2 border-primary-600 border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
              <p className="text-sm text-slate-400">Generating steps…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Idle / Welcome screen ─────────────────────────────────────── */}
      <AnimatePresence>
        {status === 'idle' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 pointer-events-none"
          >
            {/* Floating icon */}
            <motion.div
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-4xl shadow-glow-primary relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              ⚡
              <div className="absolute inset-0 rounded-2xl bg-primary-500/30 blur-xl -z-10 scale-150" />
            </motion.div>

            <div className="text-center">
              <h2 className="text-3xl font-bold gradient-text mb-2">DSA Visualizer</h2>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">
                Select an algorithm from the sidebar, then click{' '}
                <span className="text-primary-400 font-semibold">▶ Visualize</span>
              </p>
            </div>

            {/* Feature cards */}
            <div className="flex gap-4 flex-wrap justify-center px-8">
              {[
                { icon: '⚡', label: '14 Algorithms', sub: 'Sorting · Trees · Graphs', color: 'from-primary-600/20 to-primary-800/10 border-primary-500/20' },
                { icon: '🎬', label: 'Step-by-step', sub: 'Scrub · Rewind · Replay', color: 'from-cyan-600/20 to-cyan-800/10 border-cyan-500/20' },
                { icon: '📝', label: 'Live Code', sub: 'JS & Python line highlight', color: 'from-emerald-600/20 to-emerald-800/10 border-emerald-500/20' },
                { icon: '⌨️', label: 'Keyboard First', sub: 'Space · ← → · Home · End', color: 'from-violet-600/20 to-violet-800/10 border-violet-500/20' },
              ].map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className={`flex flex-col items-center gap-2 px-5 py-4 rounded-xl bg-gradient-to-b border backdrop-blur-sm ${feat.color}`}
                  style={{ minWidth: 120 }}
                >
                  <span className="text-2xl">{feat.icon}</span>
                  <span className="text-xs font-bold text-white">{feat.label}</span>
                  <span className="text-[10px] text-slate-500 text-center">{feat.sub}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Active Visualizer ─────────────────────────────────────────── */}
      <div className="flex-1 relative overflow-hidden min-h-0">
        <AnimatePresence mode="wait">
          {vizType && (
            <motion.div
              key={vizType}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              {vizType === 'array' ? (
                <ArrayVisualizer />
              ) : (
                <NodeGraphVisualizer />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
