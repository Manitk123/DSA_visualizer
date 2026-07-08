import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import type { NodeElement } from '../engine/types'
import { STATUS_COLORS, COLOR_TRANSITION_MS, PATH_DRAW_MS } from './config'

/**
 * Hook for tweening SVG node positions and colors with GSAP.
 * Uses only `attr` (x/y/cx/cy) and `fill` - no layout-triggering properties.
 */
export function useSvgTween() {
  const tweens = useRef<Map<string, gsap.core.Tween>>(new Map())

  const tweenNode = useCallback(
    (
      el: SVGElement | null,
      node: NodeElement,
      duration: number,
    ) => {
      if (!el) return
      const existingTween = tweens.current.get(node.id)
      existingTween?.kill()

      const color = STATUS_COLORS[node.status] ?? STATUS_COLORS.default

      const tween = gsap.to(el, {
        duration: duration / 1000,
        ease: 'power2.out',
        attr: { cx: node.x, cy: node.y },
        fill: color,
        overwrite: 'auto',
      })

      tweens.current.set(node.id, tween)
    },
    [],
  )

  const tweenEdgeDraw = useCallback((el: SVGPathElement | null) => {
    if (!el) return
    const length = el.getTotalLength()
    gsap.fromTo(
      el,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        duration: PATH_DRAW_MS / 1000,
        ease: 'power2.inOut',
      },
    )
  }, [])

  const tweenColor = useCallback(
    (el: SVGElement | HTMLElement | null, status: string) => {
      if (!el) return
      const color = STATUS_COLORS[status] ?? STATUS_COLORS.default
      gsap.to(el, {
        fill: color,
        duration: COLOR_TRANSITION_MS / 1000,
        ease: 'none',
        overwrite: 'auto',
      })
    },
    [],
  )

  // Cleanup all tweens on unmount
  useEffect(() => {
    const current = tweens.current
    return () => {
      current.forEach((t) => t.kill())
      current.clear()
    }
  }, [])

  return { tweenNode, tweenEdgeDraw, tweenColor }
}
