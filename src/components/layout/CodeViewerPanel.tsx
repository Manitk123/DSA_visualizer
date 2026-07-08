import { useAlgorithmStore } from '../../store/algorithmStore'
import { usePlayerStore } from '../../store/playerStore'
import { Highlight, themes, type RenderProps } from 'prism-react-renderer'
import { clsx } from 'clsx'
import { useRef, useEffect } from 'react'

export function CodeViewerPanel() {
  const { selectedAlgorithm, codeLanguage, snapshots } = useAlgorithmStore()
  const { currentIndex } = usePlayerStore()

  const currentSnap = snapshots[currentIndex]
  const highlightedLines = currentSnap?.highlightedLines ?? []

  const codeBlock = selectedAlgorithm?.code.find((c) => c.language === codeLanguage)
  const code = codeBlock?.code ?? ''

  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (highlightedLines.length === 0) return
    const line = lineRefs.current[highlightedLines[0]]
    if (line && containerRef.current) {
      line.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [highlightedLines])

  if (!selectedAlgorithm) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-2 p-4">
        <span className="text-3xl">{'</>'}</span>
        <p className="text-sm">Select an algorithm to see the code</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 shrink-0">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {selectedAlgorithm.name}
        </span>
        <span className="text-[11px] text-slate-600 font-mono">
          {codeLanguage === 'javascript' ? 'JavaScript' : 'Python'}
        </span>
      </div>

      <div ref={containerRef} className="flex-1 overflow-auto no-scrollbar py-2">
        <Highlight
          theme={themes.nightOwl}
          code={code}
          language={codeLanguage === 'javascript' ? 'jsx' : 'python'}
        >
          {({ className, style, tokens, getLineProps, getTokenProps }: RenderProps) => (
            <pre
              className={clsx(className, 'text-[12px] font-mono leading-relaxed bg-transparent')}
              style={{ ...style, background: 'transparent' }}
            >
              {tokens.map((line, i) => {
                const isHighlighted = highlightedLines.includes(i)
                const lineProps = getLineProps({ line })
                return (
                  <span
                    key={i}
                    ref={(el: HTMLSpanElement | null) => { lineRefs.current[i] = el }}
                    {...lineProps}
                    className={clsx('code-line', isHighlighted && 'highlighted')}
                  >
                    <span className="inline-block w-8 text-right mr-4 text-slate-700 select-none text-[11px]">
                      {i + 1}
                    </span>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                )
              })}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  )
}
