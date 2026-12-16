import { useEffect, useId, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { SCALES, useComfort } from '../lib/comfort'

/**
 * Botão pílula "A+ • Conforto Visual" no Header.
 * Dropdown funcional: Aumentar Texto (100% / 112% / 125%), Alto Contraste e Restaurar Padrão.
 */
export default function ComfortControl() {
  const { scale, setScale, hc, toggleContrast, reset, isDefault } = useComfort()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        wrapRef.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const cycleText = () => {
    const idx = SCALES.indexOf(scale)
    setScale(SCALES[(idx + 1) % SCALES.length])
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs tracking-[0.03em] text-sage transition-colors duration-300 ${
          open || !isDefault
            ? 'border-reseda bg-reseda/25 text-white'
            : 'border-sage/30 hover:border-reseda hover:text-white'
        }`}
      >
        <span className="font-bold text-white">A+</span>
        <span aria-hidden="true" className="hidden opacity-60 @4xl:inline">•</span>
        <span className="hidden @4xl:inline">Conforto Visual</span>
        <span className="sr-only @4xl:hidden">Conforto Visual</span>
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Conforto Visual"
          className="absolute right-0 top-full z-20 mt-3 w-[min(19.5rem,calc(100vw-2rem))] rounded border border-forest/15 bg-ivory p-5 text-left text-ink shadow-[0_24px_60px_-18px_rgba(0,0,0,0.55)]"
        >
          <p className="font-display text-sm font-medium uppercase tracking-[0.08em] text-ink">
            Conforto Visual
          </p>

          {/* 1. Aumentar Texto */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-dim">
                Aumentar Texto
              </span>
              <button
                type="button"
                onClick={cycleText}
                className="text-xs font-bold text-reseda hover:text-reseda-dark"
              >
                {scale}%
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {SCALES.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={scale === s}
                  aria-label={`Aumentar texto para ${s}%`}
                  onClick={() => setScale(s)}
                  className={`min-h-11 rounded border text-center font-display transition-colors duration-200 ${
                    scale === s
                      ? 'border-reseda bg-reseda text-white'
                      : 'border-forest/15 bg-white text-ink hover:border-reseda'
                  }`}
                >
                  <span style={{ fontSize: `${0.8 + i * 0.14}rem` }}>A</span>
                  <span className="ml-1 text-[0.7rem] opacity-85">{s}%</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Alto Contraste */}
          <button
            type="button"
            role="switch"
            aria-checked={hc}
            onClick={toggleContrast}
            className="mt-4 flex min-h-11 w-full items-center justify-between gap-3 rounded border border-forest/15 bg-white px-3.5 text-left text-sm text-ink transition-colors hover:border-reseda"
          >
            <span>Alto Contraste</span>
            <span
              aria-hidden="true"
              className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                hc ? 'bg-reseda' : 'bg-forest/20'
              }`}
            >
              <span
                className={`flex size-5 items-center justify-center rounded-full bg-white transition-transform duration-300 ${
                  hc ? 'translate-x-5' : ''
                }`}
              >
                {hc && <Check size={12} strokeWidth={3} className="text-reseda" />}
              </span>
            </span>
          </button>

          {/* 3. Restaurar Padrão */}
          <button
            type="button"
            onClick={reset}
            disabled={isDefault}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-dim transition-colors hover:text-ink disabled:cursor-default disabled:opacity-40"
          >
            <RotateCcw size={13} strokeWidth={1.8} />
            Restaurar Padrão
          </button>
        </div>
      )}
    </div>
  )
}
