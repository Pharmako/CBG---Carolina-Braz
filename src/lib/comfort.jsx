import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { gsap, ScrollTrigger } from './gsap'

/**
 * Conforto Visual — tamanho da fonte raiz (100/112/125%) e modo de alto contraste.
 * Persistido em sessionStorage; aplicado ao <html> (font-size + classe `hc`).
 */
export const SCALES = [100, 112, 125]
const KEY = 'cbg-comfort'

const ComfortContext = createContext(null)

function read() {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || '{}')
    return { scale: SCALES.includes(s.scale) ? s.scale : 100, hc: Boolean(s.hc) }
  } catch {
    return { scale: 100, hc: false }
  }
}

export function ComfortProvider({ children }) {
  const [state, setState] = useState(read)

  useEffect(() => {
    const root = document.documentElement
    root.style.fontSize = `${state.scale}%`
    root.classList.toggle('hc', state.hc)
    if (state.hc) root.classList.remove('js-motion')
    // Alto contraste desliga todo movimento (timelines congelam no estado final via CSS)
    state.hc ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume()
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* armazenamento indisponível — segue sem persistir */
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(t)
  }, [state])

  const setScale = useCallback((scale) => setState((s) => ({ ...s, scale })), [])
  const toggleContrast = useCallback(() => setState((s) => ({ ...s, hc: !s.hc })), [])
  const reset = useCallback(() => setState({ scale: 100, hc: false }), [])

  const value = useMemo(
    () => ({ ...state, setScale, toggleContrast, reset, isDefault: state.scale === 100 && !state.hc }),
    [state, setScale, toggleContrast, reset],
  )
  return <ComfortContext.Provider value={value}>{children}</ComfortContext.Provider>
}

export const useComfort = () => useContext(ComfortContext)
