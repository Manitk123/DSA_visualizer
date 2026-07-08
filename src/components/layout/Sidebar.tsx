import { motion, AnimatePresence } from 'framer-motion'
import { useAlgorithmStore } from '../../store/algorithmStore'
import { useUIStore } from '../../store/uiStore'
import { useRunAlgorithm } from '../../hooks/useRunAlgorithm'
import { algorithmsByCategory } from '../../data/algorithmMeta'
import type { AlgorithmMeta } from '../../engine/types'
import { clsx } from 'clsx'

const categoryIcons: Record<string, string> = {
  sorting: '⚡',
  arrays: '📊',
  linkedList: '🔗',
  trees: '🌳',
  graphs: '🕸️',
}

const categoryLabels: Record<string, string> = {
  sorting: 'Sorting',
  arrays: 'Arrays & Strings',
  linkedList: 'Linked Lists',
  trees: 'Trees',
  graphs: 'Graphs',
}

export function Sidebar() {
  const { selectedAlgorithm, setAlgorithm, customInput, setCustomInput, codeLanguage, setCodeLanguage } =
    useAlgorithmStore()
  const { run } = useRunAlgorithm()

  const handleSelect = (algo: AlgorithmMeta) => {
    setAlgorithm(algo)
  }

  const handleVisualize = () => {
    if (selectedAlgorithm) run()
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-sm font-bold text-white shadow-glow-primary shrink-0">
          D
        </div>
        <div>
          <h1 className="text-sm font-bold text-white leading-none">DSA Visualizer</h1>
          <p className="text-[10px] text-slate-500 mt-0.5">Algorithm Animations</p>
        </div>
      </div>

      {/* Algorithm list */}
      <div className="flex-1 overflow-y-auto py-2 no-scrollbar">
        {Object.entries(algorithmsByCategory).map(([category, algos]) => (
          <div key={category} className="mb-1">
            <div className="flex items-center gap-2 px-4 py-2">
              <span className="text-sm">{categoryIcons[category]}</span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                {categoryLabels[category]}
              </span>
            </div>
            <div className="px-2">
              {algos.map((algo) => (
                <button
                  key={algo.id}
                  id={`algo-btn-${algo.id}`}
                  onClick={() => handleSelect(algo)}
                  className={clsx(
                    'w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all duration-150 flex items-center justify-between group',
                    selectedAlgorithm?.id === algo.id
                      ? 'bg-primary-600/20 text-primary-300 border border-primary-600/30'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white',
                  )}
                >
                  <span>{algo.name}</span>
                  {selectedAlgorithm?.id === algo.id && (
                    <motion.div
                      layoutId="selected-indicator"
                      className="w-1.5 h-1.5 rounded-full bg-primary-400"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected algorithm config panel */}
      <AnimatePresence>
        {selectedAlgorithm && (
          <motion.div
            key="algo-config"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-white/5 p-4 space-y-3 shrink-0"
          >
            {/* Complexity badges */}
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Avg: {selectedAlgorithm.timeComplexity.average}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Space: {selectedAlgorithm.spaceComplexity}
              </span>
              {selectedAlgorithm.stable !== undefined && (
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-full text-[10px] font-mono border',
                    selectedAlgorithm.stable
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-red-500/10 text-red-400 border-red-500/20',
                  )}
                >
                  {selectedAlgorithm.stable ? 'Stable' : 'Unstable'}
                </span>
              )}
            </div>

            {/* Custom array input */}
            {(selectedAlgorithm.category === 'sorting' || selectedAlgorithm.category === 'arrays') && (
              <div>
                <label className="block text-[11px] text-slate-500 mb-1.5 font-medium">
                  Custom Array (JSON)
                </label>
                <input
                  id="custom-input"
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="[5, 2, 8, 1, 9]"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-colors"
                />
              </div>
            )}

            {/* Code language toggle */}
            <div className="flex gap-1 p-1 bg-white/5 rounded-lg">
              {(['javascript', 'python'] as const).map((lang) => (
                <button
                  key={lang}
                  id={`lang-btn-${lang}`}
                  onClick={() => setCodeLanguage(lang)}
                  className={clsx(
                    'flex-1 py-1 text-xs rounded-md font-medium transition-all',
                    codeLanguage === lang
                      ? 'bg-primary-600 text-white shadow'
                      : 'text-slate-500 hover:text-white',
                  )}
                >
                  {lang === 'javascript' ? 'JS' : 'Python'}
                </button>
              ))}
            </div>

            {/* Visualize button */}
            <button
              id="visualize-btn"
              onClick={handleVisualize}
              className="w-full btn-primary justify-center py-2.5 text-sm font-semibold"
            >
              ▶ Visualize
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
