import { motion, AnimatePresence } from 'framer-motion'
import { useAlgorithmStore } from '../../store/algorithmStore'
import { usePlayerStore } from '../../store/playerStore'
import { STATUS_COLORS } from '../../animations/config'
import { stepDuration } from '../../animations/config'
import { useRef, useEffect, useState, useCallback } from 'react'

// Status → gradient pair [top, bottom]
const BAR_GRADIENTS: Record<string, [string, string]> = {
  default:   ['#818cf8', '#4f46e5'],
  comparing: ['#fcd34d', '#f59e0b'],
  swapping:  ['#f87171', '#ef4444'],
  sorted:    ['#34d399', '#10b981'],
  pivot:     ['#f472b6', '#ec4899'],
  current:   ['#22d3ee', '#06b6d4'],
  highlight: ['#fb923c', '#f97316'],
  inactive:  ['#374151', '#1f2937'],
}

function getGradientId(id: string, status: string) {
  return `grad-${id}-${status}`
}

export function ArrayVisualizer() {
  const { snapshots } = useAlgorithmStore()
  const { currentIndex, speed } = usePlayerStore()
  const snapshot = snapshots[currentIndex]
  const elements = snapshot?.elements ?? []

  // Measure actual container height so % heights are always correct
  const containerRef = useRef<HTMLDivElement>(null)
  const [chartHeight, setChartHeight] = useState(0)

  const onResize = useCallback(() => {
    if (containerRef.current) {
      setChartHeight(containerRef.current.clientHeight)
    }
  }, [])

  useEffect(() => {
    onResize()
    const obs = new ResizeObserver(onResize)
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [onResize])

  if (elements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-700">
        <span className="text-5xl opacity-40">⚡</span>
        <p className="text-sm text-slate-500">Run an algorithm to see it visualized</p>
      </div>
    )
  }

  const maxValue = Math.max(...elements.map((e) => e.value), 1)
  const duration = stepDuration(speed) / 1000

  const LABEL_SPACE = 48   // px reserved for value + index labels
  const availableBarH = Math.max(0, chartHeight - LABEL_SPACE)

  // Y-axis guide lines (5 horizontal ticks)
  const gridTicks = [20, 40, 60, 80, 100]

  return (
    <div className="flex flex-col h-full select-none">

      {/* ── Chart Area ───────────────────────────────────────────────── */}
      <div className="flex-1 relative overflow-hidden px-6 pt-6 pb-2" ref={containerRef}>

        {/* Subtle grid lines */}
        <div className="absolute inset-0 px-6 pt-6 pb-[48px] pointer-events-none">
          {gridTicks.map((pct) => {
            const fromBottom = (pct / 100) * availableBarH
            return (
              <div
                key={pct}
                className="absolute left-6 right-6 flex items-center gap-2"
                style={{ bottom: `${fromBottom + LABEL_SPACE / 2}px` }}
              >
                <div className="w-full h-px bg-white/[0.04]" />
                <span className="text-[9px] text-slate-700 font-mono shrink-0 tabular-nums w-8 text-right">
                  {Math.round((pct / 100) * maxValue)}
                </span>
              </div>
            )
          })}
        </div>

        {/* SVG gradients */}
        <svg width={0} height={0} className="absolute">
          <defs>
            {Object.entries(BAR_GRADIENTS).map(([status, [top, bottom]]) => (
              <linearGradient
                key={status}
                id={`bar-grad-${status}`}
                x1="0" y1="0" x2="0" y2="1"
              >
                <stop offset="0%" stopColor={top} stopOpacity={0.95} />
                <stop offset="100%" stopColor={bottom} stopOpacity={0.7} />
              </linearGradient>
            ))}
          </defs>
        </svg>

        {/* Bars */}
        <div className="absolute inset-0 flex items-end gap-1 px-6 pb-[28px] pt-6">
          <AnimatePresence initial={false}>
            {elements.map((el, idx) => {
              const barH = chartHeight > 0
                ? Math.max(4, (el.value / maxValue) * availableBarH)
                : 4
              const status = el.status in BAR_GRADIENTS ? el.status : 'default'
              const color = STATUS_COLORS[el.status] ?? STATUS_COLORS.default
              const isActive = el.status === 'comparing' || el.status === 'swapping' || el.status === 'current' || el.status === 'pivot'

              return (
                <motion.div
                  key={el.id}
                  layoutId={el.id}
                  layout
                  className="relative flex flex-col items-center"
                  style={{ flex: 1, maxWidth: 80, minWidth: 10, height: '100%', justifyContent: 'flex-end' }}
                  transition={{ layout: { duration, ease: [0.4, 0, 0.2, 1] } }}
                >
                  {/* Value label */}
                  {elements.length <= 24 && (
                    <motion.span
                      className="text-[10px] font-mono leading-none mb-1 shrink-0"
                      animate={{ color }}
                      transition={{ duration: 0.15 }}
                    >
                      {el.value}
                    </motion.span>
                  )}

                  {/* Bar */}
                  <motion.div
                    className="w-full relative overflow-hidden"
                    animate={{
                      height: barH,
                      backgroundColor: color,
                    }}
                    transition={{
                      height: { duration, ease: [0.4, 0, 0.2, 1] },
                      backgroundColor: { duration: 0.15 },
                    }}
                    style={{
                      borderRadius: '4px 4px 0 0',
                      background: `url("data:image/svg+xml,<svg/>")`, // fallback
                    }}
                  >
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0 rounded-t"
                      style={{
                        background: `linear-gradient(to bottom, ${BAR_GRADIENTS[status]?.[0] ?? color}cc, ${BAR_GRADIENTS[status]?.[1] ?? color}99)`,
                      }}
                    />

                    {/* Shimmer on sorted */}
                    {el.status === 'sorted' && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent"
                        animate={{ y: ['-100%', '200%'] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                      />
                    )}

                    {/* Glow pulse on active */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0"
                        style={{ boxShadow: `inset 0 0 12px ${color}60` }}
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      />
                    )}
                  </motion.div>

                  {/* Glow shadow for active bars */}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full blur-md"
                      style={{ width: '60%', height: 8, backgroundColor: color }}
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                    />
                  )}

                  {/* Index label */}
                  {elements.length <= 24 && (
                    <span className="text-[9px] text-slate-700 font-mono mt-1 shrink-0">{idx}</span>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Legend ───────────────────────────────────────────────────── */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-4 py-2 border-t border-white/5 shrink-0">
        {[
          { status: 'default',   label: 'Default' },
          { status: 'comparing', label: 'Comparing' },
          { status: 'swapping',  label: 'Swapping' },
          { status: 'sorted',    label: 'Sorted' },
          { status: 'pivot',     label: 'Pivot' },
          { status: 'current',   label: 'Current' },
        ].map(({ status, label }) => (
          <div key={status} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: STATUS_COLORS[status] }}
            />
            <span className="text-[10px] text-slate-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
