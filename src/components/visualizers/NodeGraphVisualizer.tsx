import { motion } from 'framer-motion'
import { useAlgorithmStore } from '../../store/algorithmStore'
import { usePlayerStore } from '../../store/playerStore'
import { STATUS_COLORS } from '../../animations/config'
import { stepDuration } from '../../animations/config'
import type { NodeElement, EdgeElement } from '../../engine/types'

const NODE_R = 28

function ArrowMarker() {
  return (
    <defs>
      <marker
        id="arrowhead"
        markerWidth="8"
        markerHeight="6"
        refX="8"
        refY="3"
        orient="auto"
      >
        <polygon points="0 0, 8 3, 0 6" fill="#475569" />
      </marker>
    </defs>
  )
}

function SvgEdge({ edge, nodes, duration }: { edge: EdgeElement; nodes: Map<string, NodeElement>; duration: number }) {
  const from = nodes.get(edge.from)
  const to = nodes.get(edge.to)
  if (!from || !to) return null

  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy)
  const ux = dx / len
  const uy = dy / len

  const x1 = from.x + ux * NODE_R
  const y1 = from.y + uy * NODE_R
  const x2 = to.x - ux * NODE_R
  const y2 = to.y - uy * NODE_R

  const color = STATUS_COLORS[edge.status] ?? '#334155'

  return (
    <motion.g>
      <motion.line
        x1={x1} y1={y1} x2={x2} y2={y2}
        animate={{ stroke: color }}
        transition={{ duration: 0.15 }}
        strokeWidth={edge.status === 'path' ? 2.5 : 1.5}
        markerEnd={edge.directed ? 'url(#arrowhead)' : undefined}
      />
      {edge.weight !== undefined && (
        <text
          x={(x1 + x2) / 2}
          y={(y1 + y2) / 2 - 6}
          textAnchor="middle"
          className="fill-slate-500 text-[10px] font-mono select-none"
          fontSize={10}
        >
          {edge.weight}
        </text>
      )}
    </motion.g>
  )
}

function SvgNode({ node, duration }: { node: NodeElement; duration: number }) {
  const color = STATUS_COLORS[node.status] ?? STATUS_COLORS.default
  const label = typeof node.value === 'string' ? node.value : String(node.value)

  return (
    <motion.g
      animate={{ x: node.x, y: node.y }}
      transition={{ duration, ease: [0.4, 0, 0.2, 1] }}
      initial={false}
    >
      {/* Glow ring for active nodes */}
      {(node.status === 'current' || node.status === 'swapping') && (
        <motion.circle
          r={NODE_R + 6}
          animate={{ fill: color, opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Main circle */}
      <motion.circle
        r={NODE_R}
        animate={{ fill: color }}
        transition={{ duration: 0.15 }}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth={1.5}
      />

      {/* Value text */}
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={13}
        fontWeight={600}
        fontFamily="JetBrains Mono, monospace"
        fill="white"
        style={{ userSelect: 'none', pointerEvents: 'none' }}
      >
        {label}
      </text>
    </motion.g>
  )
}

export function NodeGraphVisualizer() {
  const { snapshots } = useAlgorithmStore()
  const { currentIndex, speed } = usePlayerStore()
  const snapshot = snapshots[currentIndex]
  const nodes = snapshot?.nodes ?? []
  const edges = snapshot?.edges ?? []

  const duration = stepDuration(speed) / 1000
  const nodeMap = new Map<string, NodeElement>(nodes.map((n) => [n.id, n]))

  if (nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-700">
        <span className="text-5xl">🌳</span>
        <p className="text-sm text-slate-500">Run an algorithm to see it visualized</p>
      </div>
    )
  }

  return (
    <div className="w-full h-full overflow-hidden">
      <svg
        viewBox="0 0 800 480"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <ArrowMarker />

        {/* Edges underneath nodes */}
        <g>
          {edges.map((e) => (
            <SvgEdge key={e.id} edge={e} nodes={nodeMap} duration={duration} />
          ))}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((n) => (
            <SvgNode key={n.id} node={n} duration={duration} />
          ))}
        </g>
      </svg>

      {/* Pointer labels */}
      {snapshot?.pointers && snapshot.pointers.length > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
          {snapshot.pointers.map((p) => (
            <span
              key={p.id}
              className="px-2 py-0.5 rounded-full text-[11px] font-mono border"
              style={{
                backgroundColor: `${STATUS_COLORS[p.status]}20`,
                borderColor: `${STATUS_COLORS[p.status]}50`,
                color: STATUS_COLORS[p.status],
              }}
            >
              {p.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
