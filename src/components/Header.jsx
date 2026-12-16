import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, WHATSAPP_URL } from '../lib/content'
import ComfortControl from './ComfortControl'

/**
 * Header fixo full-width — logo oficial /images/logo-cbg.png, links discretos,
 * Conforto Visual e botão AGENDAR CONSULTA.
 */
export default function Header() {
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    if (!menu) return
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menu])

  return (
    <header
      data-dark
      className="@container fixed top-0 z-50 h-20 w-full border-b border-[#71875A]/25 bg-[#111B10]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-6 lg:px-12 @6xl:grid @6xl:grid-cols-[1fr_auto_1fr]">
        {/* Esquerda — Logotipo exclusivo em imagem */}
        <a
          href="#topo"
          aria-label="Carolina Braz Advocacia — início"
          className="inline-flex shrink-0 items-center justify-self-start"
        >
          <img
            src="/images/logo-cbg.png"
            alt="Carolina Braz Advocacia"
            className="h-11 w-auto object-contain"
          />
        </a>

        {/* Centro — Links discretos */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 @6xl:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative inline-flex min-h-11 items-center whitespace-nowrap font-body text-sm font-normal tracking-[0.03em] text-[#E4E9DD]/85 transition-colors duration-300 hover:text-white"
            >
              {l.label}
              <span className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-[#71875A] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Direita — Conforto Visual + AGENDAR CONSULTA */}
        <div className="flex items-center justify-self-end gap-3">
          <ComfortControl />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-btn="primary"
            className="whatsapp-cta hidden items-center justify-center rounded-sm bg-[#71875A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:bg-[#5E724A] @3xl:inline-flex"
          >
            Agendar Consulta
          </a>
          <button
            type="button"
            aria-expanded={menu}
            aria-controls="menu-mobile"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenu((m) => !m)}
            className="flex size-10 items-center justify-center rounded-sm border border-[#71875A]/45 text-white transition-colors hover:border-[#E4E9DD] @6xl:hidden"
          >
            {menu ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menu && (
        <nav
          id="menu-mobile"
          aria-label="Menu"
          className="border-b border-[#71875A]/25 bg-[#111B10]/95 px-6 pb-6 pt-3 backdrop-blur-xl @6xl:hidden"
        >
          <ul className="mx-auto max-w-7xl divide-y divide-[#71875A]/20">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenu(false)}
                  className="flex min-h-12 items-center font-display text-base font-medium text-white transition-colors hover:text-[#E4E9DD]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-5 max-w-7xl">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-btn="primary"
              className="whatsapp-cta flex w-full items-center justify-center rounded-sm bg-[#71875A] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#5E724A]"
            >
              Agendar Consulta
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
