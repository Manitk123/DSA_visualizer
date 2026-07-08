import { usePlayerStore } from '../../store/playerStore'
import { useAlgorithmStore } from '../../store/algorithmStore'
import { clsx } from 'clsx'
import { SPEED_LEVELS } from '../../animations/config'
import { motion } from 'framer-motion'

// ─── SVG Icons ────────────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M8 5v14l11-7z" />
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
)
const StepBackIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
  </svg>
)
const StepForwardIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M6 18l8.5-6L6 6v12zm2.5-6L6 8.5v7L8.5 12zm7-6v12h2V6h-2z" />
  </svg>
)
const ResetIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
  </svg>
)
const EndIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M6 18l8.5-6L6 6v12zm2.5-6L6 8.5v7L8.5 12zM16 6v12h2V6h-2z" />
  </svg>
)

// ─── Component ────────────────────────────────────────────────────────────────

export function ControlBar() {
  const {
    status, currentIndex, totalSteps, speed,
    play, pause, stepForward, stepBackward, reset, seek, setSpeed,
  } = usePlayerStore()
  const { snapshots } = useAlgorithmStore()

  const isReady = status === 'ready' || status === 'playing' || status === 'paused'
  const progress = totalSteps > 1 ? currentIndex / (totalSteps - 1) : 0
  const progressPct = `${progress * 100}%`

  return (
    <footer
      id="control-bar"
      className="shrink-0 flex flex-col gap-2 px-5 py-3 border-t border-white/5 bg-black/30 backdrop-blur-sm"
    >
      {/* ── Timeline scrubber ──────────────────────────────────────── */}
      <div className="relative group">
        {/* Progress fill */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-primary-600 to-accent-500 pointer-events-none transition-all"
          style={{ width: progressPct }}
        />
        <input
          id="timeline-scrubber"
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={currentIndex}
          disabled={!isReady}
          onChange={(e) => seek(Number(e.target.value))}
          className="timeline-slider w-full relative z-10"
          aria-label="Timeline position"
        />
      </div>

      {/* ── Controls row ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between">

        {/* Left: playback buttons */}
        <div className="flex items-center gap-1">

          {/* Reset */}
          <button
            id="btn-reset"
            onClick={reset}
            disabled={!isReady}
            className={clsx('btn-icon btn-ghost', !isReady && 'opacity-25 cursor-not-allowed')}
            aria-label="Reset"
            title="Reset (Home)"
          >
            <ResetIcon />
          </button>

          {/* Step back */}
          <button
            id="btn-step-back"
            onClick={stepBackward}
            disabled={!isReady || currentIndex === 0}
            className={clsx('btn-icon btn-ghost', (!isReady || currentIndex === 0) && 'opacity-25 cursor-not-allowed')}
            aria-label="Step backward"
            title="Step back (←)"
          >
            <StepBackIcon />
          </button>

          {/* Play / Pause — large center button */}
          <motion.button
            id="btn-play-pause"
            onClick={status === 'playing' ? pause : play}
            disabled={!isReady}
            whileTap={isReady ? { scale: 0.9 } : undefined}
            className={clsx(
              'flex items-center justify-center w-11 h-11 rounded-xl transition-colors',
              isReady
                ? 'bg-gradient-to-br from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white shadow-glow-primary'
                : 'bg-white/5 text-slate-600 cursor-not-allowed',
            )}
            aria-label={status === 'playing' ? 'Pause' : 'Play'}
            title="Play / Pause (Space)"
          >
            {status === 'playing' ? <PauseIcon /> : <PlayIcon />}
          </motion.button>

          {/* Step forward */}
          <button
            id="btn-step-forward"
            onClick={stepForward}
            disabled={!isReady || currentIndex >= totalSteps - 1}
            className={clsx('btn-icon btn-ghost', (!isReady || currentIndex >= totalSteps - 1) && 'opacity-25 cursor-not-allowed')}
            aria-label="Step forward"
            title="Step forward (→)"
          >
            <StepForwardIcon />
          </button>

          {/* Jump to end */}
          <button
            id="btn-end"
            onClick={() => seek(totalSteps - 1)}
            disabled={!isReady || currentIndex >= totalSteps - 1}
            className={clsx('btn-icon btn-ghost', (!isReady || currentIndex >= totalSteps - 1) && 'opacity-25 cursor-not-allowed')}
            aria-label="Jump to end"
            title="Jump to end (End)"
          >
            <EndIcon />
          </button>
        </div>

        {/* Center: step info */}
        <div className="text-center hidden md:block">
          {isReady ? (
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              <span className="text-slate-300 font-semibold">{currentIndex + 1}</span>
              <span className="text-slate-700 mx-1">/</span>
              {totalSteps}
            </span>
          ) : (
            <span className="text-xs text-slate-700">— / —</span>
          )}
        </div>

        {/* Right: speed selector */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-600 hidden sm:block">Speed</span>
          <div className="flex gap-0.5 p-0.5 bg-white/5 rounded-lg">
            {SPEED_LEVELS.map((s) => (
              <button
                key={s}
                id={`speed-btn-${s}`}
                onClick={() => setSpeed(s)}
                className={clsx(
                  'px-2 py-1 text-[11px] rounded-md font-mono transition-all',
                  speed === s
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-slate-500 hover:text-white',
                )}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Keyboard hint ──────────────────────────────────────────── */}
      <div className="flex justify-center gap-4">
        {[
          { key: 'Space', action: 'Play/Pause' },
          { key: '← →', action: 'Step' },
          { key: 'Home', action: 'Reset' },
          { key: 'End', action: 'Last step' },
        ].map(({ key, action }) => (
          <div key={key} className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 text-[9px] font-mono bg-white/5 border border-white/10 rounded text-slate-600">{key}</kbd>
            <span className="text-[9px] text-slate-700">{action}</span>
          </div>
        ))}
      </div>
    </footer>
  )
}
