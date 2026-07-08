// Animation configuration — all durations are in milliseconds
// Speed multiplier is applied as: duration / speed

export const SPEED_LEVELS = [0.25, 0.5, 1, 1.5, 2, 4] as const
export type SpeedLevel = (typeof SPEED_LEVELS)[number]

export const BASE_DURATION = 400 // ms per step at 1x speed

export function stepDuration(speed: number): number {
  return Math.max(50, BASE_DURATION / speed)
}

// GPU-safe easing curves (only transform + opacity)
export const EASINGS = {
  smooth: [0.4, 0, 0.2, 1] as [number, number, number, number],
  spring: { type: 'spring', stiffness: 280, damping: 30 },
  snappy: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  elastic: { type: 'spring', stiffness: 400, damping: 20 },
} as const

// Color transition duration (never snap colors)
export const COLOR_TRANSITION_MS = 150

// SVG path draw-on duration
export const PATH_DRAW_MS = 300

export const STATUS_COLORS: Record<string, string> = {
  default: '#6366f1',
  comparing: '#f59e0b',
  swapping: '#ef4444',
  sorted: '#10b981',
  pivot: '#ec4899',
  visited: '#8b5cf6',
  current: '#06b6d4',
  path: '#22c55e',
  highlight: '#f97316',
  inactive: '#374151',
  head: '#06b6d4',
  tail: '#ec4899',
  marked: '#f59e0b',
}
