import { useEffect, useRef, useState } from 'react'
import type { Dispatch, MouseEvent, SetStateAction } from 'react'
import { Check, Eye, Menu, RotateCcw, Type, X } from 'lucide-react'

export const WHATSAPP_URL =
  'https://wa.me/553199086696?text=Olá%2C%20Dra.%20Carolina.%20Gostaria%20de%20agendar%20uma%20consulta%20jurídica.'

export const TRIAGE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScWQGW9QxtAonBDri5swOLo3WGfffzzmiiBESU5rHUp8_69Dg/viewform?usp=header'

export type NavItem =
  | { label: string; type: 'anchor'; href: string }
  | { label: string; type: 'route'; href: '/para-quem' }

export const NAV_LINKS: NavItem[] = [
  { label: 'Áreas de Atuação', type: 'anchor', href: '#areas' },
  { label: 'Atendimento', type: 'anchor', href: '#atendimento' },
  { label: 'Para Quem', type: 'route', href: '/para-quem' },
  { label: 'Sobre', type: 'anchor', href: '#sobre' },
  { label: 'Contato', type: 'anchor', href: '#contato' },
]

/* ───────────────────────── SÍMBOLO OFICIAL DA MARCA ───────────────────────── */
export function TreeMark({ className = 'w-8 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M50 8V109" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
      <path
        d="M50 14H28V29.5M28 36.6V52.5M28 59.6V80H45"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M55 14H72V80H50"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M50 24L44.5 18.5M50 52L20 31M42.5 46.8L38.5 25.5M50 75L20 54"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M50 33.5L68.5 20.5M50 64.5L79.5 43.8M59 58.2L63.5 38"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M34 115V103H66V110"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M42.5 119.5V114H57.5V125"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/* ───────────────────────── TEXTURA CAMURÇA ───────────────────────── */
export function SuedeTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-[0.05]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
      }}
    />
  )
}

export function BrandLogo({
  compact = false,
  onNavigateHome,
}: {
  compact?: boolean
  onNavigateHome?: (hash?: string) => void
}) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigateHome) return
    e.preventDefault()
    onNavigateHome('#topo')
  }

  return (
    <a
      href="/#topo"
      onClick={handleClick}
      aria-label="Carolina Braz Advocacia e Consultoria Jurídica — início"
      className="inline-flex shrink-0 items-center gap-3 text-white transition-opacity hover:opacity-90"
    >
      <TreeMark className={compact ? 'h-9 w-7 text-[#8FA876]' : 'h-14 w-10 text-[#8FA876]'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-[0.01em] ${
            compact ? 'text-lg' : 'text-2xl sm:text-[26px]'
          }`}
        >
          <span className="text-white">Carolina</span>
          <span className="text-[#8FA876]">Braz</span>
        </span>
        <span
          className={`mt-1 font-body font-light tracking-[0.08em] text-[#E4E9DD]/75 ${
            compact ? 'text-[0.66rem]' : 'text-xs'
          }`}
        >
          advocacia e consultoria jurídica
        </span>
      </span>
    </a>
  )
}

/* ───────────────────────── HEADER INDEPENDENTE ───────────────────────── */
export type HeaderProps = {
  currentPath: string
  onNavigate: (to: string) => void
  largeText: boolean
  setLargeText: Dispatch<SetStateAction<boolean>>
  highContrast: boolean
  setHighContrast: Dispatch<SetStateAction<boolean>>
}

export function Header({
  currentPath,
  onNavigate,
  largeText,
  setLargeText,
  highContrast,
  setHighContrast,
}: HeaderProps) {
  const comfortRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [comfortOpen, setComfortOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isParaQuem = currentPath === '/para-quem'

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 30
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!comfortOpen) return
    const handlePointerDown = (e: PointerEvent) => {
      if (comfortRef.current && !comfortRef.current.contains(e.target as Node)) {
        setComfortOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComfortOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [comfortOpen])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const hasAccessibilityActive = largeText || highContrast

  const handleRestoreDefaults = () => {
    setLargeText(false)
    setHighContrast(false)
  }

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    if (item.type === 'route') {
      onNavigate(item.href)
    } else {
      onNavigate(`/${item.href}`)
    }
  }

  return (
    <header
      className={`fixed top-0 z-50 h-20 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || mobileMenuOpen || isParaQuem
          ? 'border-b border-[#71875A]/30 bg-[#0E160D]/95 shadow-lg backdrop-blur-md'
          : 'border-b border-[#71875A]/15 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        <BrandLogo onNavigateHome={(hash) => onNavigate(hash ? `/${hash}` : '/')} />

        {/* Links Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = link.type === 'route' && currentPath === link.href
            const resolvedHref = link.type === 'route' ? link.href : `/${link.href}`
            return (
              <a
                key={link.href}
                href={resolvedHref}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link)}
                className={`group relative inline-flex min-h-11 items-center whitespace-nowrap font-body text-sm tracking-[0.02em] transition-colors ${
                  active
                    ? 'font-medium text-white'
                    : 'font-normal text-[#E4E9DD]/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-[#8FA876] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* Controles à Direita */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Botão funcional A+ • Conforto Visual */}
          <div ref={comfortRef} className="relative">
            <button
              type="button"
              aria-expanded={comfortOpen}
              aria-haspopup="menu"
              onClick={() => setComfortOpen((prev) => !prev)}
              className={`inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.02em] backdrop-blur-md transition-colors duration-300 ${
                comfortOpen || hasAccessibilityActive
                  ? 'border-[#B4C89E]/70 bg-[#71875A]/30 text-white shadow-[0_0_16px_rgba(143,168,118,0.2)]'
                  : 'border-[#E4E9DD]/25 bg-white/[0.06] text-[#E4E9DD] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#8FA876]/70 hover:bg-white/[0.1] hover:text-white'
              }`}
            >
              <span className="font-bold text-white">A+</span>
              <span aria-hidden="true" className="hidden opacity-60 md:inline">
                •
              </span>
              <span className="hidden md:inline">Conforto Visual</span>
              <span className="sr-only md:hidden">Conforto Visual</span>
            </button>

            {comfortOpen && (
              <div
                role="menu"
                aria-label="Opções de Conforto Visual"
                className="absolute right-0 top-full z-50 mt-3 w-[min(18.5rem,calc(100vw-2rem))] rounded-md border border-[#71875A]/30 bg-[#F7F5F0] p-4 text-[#111111] shadow-2xl"
              >
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#111111]">
                  Conforto Visual
                </p>
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={largeText}
                    onClick={() => setLargeText((prev) => !prev)}
                    className={`flex min-h-11 w-full items-center justify-between rounded-sm border px-3.5 py-2 text-left text-sm transition-colors ${
                      largeText
                        ? 'border-[#71875A] bg-[#71875A] font-bold text-white'
                        : 'border-[#111111]/15 bg-white text-[#111111] hover:border-[#71875A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Type size={16} strokeWidth={1.8} />
                      Aumentar Tamanho do Texto
                    </span>
                    {largeText && <Check size={15} strokeWidth={2.5} />}
                  </button>

                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={highContrast}
                    onClick={() => setHighContrast((prev) => !prev)}
                    className={`flex min-h-11 w-full items-center justify-between rounded-sm border px-3.5 py-2 text-left text-sm transition-colors ${
                      highContrast
                        ? 'border-[#71875A] bg-[#71875A] font-bold text-white'
                        : 'border-[#111111]/15 bg-white text-[#111111] hover:border-[#71875A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Eye size={16} strokeWidth={1.8} />
                      Ativar Alto Contraste
                    </span>
                    {highContrast && <Check size={15} strokeWidth={2.5} />}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    disabled={!hasAccessibilityActive}
                    onClick={handleRestoreDefaults}
                    className="flex min-h-10 w-full items-center justify-center gap-2 rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#727272] transition-colors hover:text-[#111111] disabled:cursor-default disabled:opacity-40"
                  >
                    <RotateCcw size={14} strokeWidth={1.8} />
                    Restaurar Padrão
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Botão AGENDAR CONSULTA */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-cta group relative hidden items-center gap-2 overflow-hidden rounded-sm px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:border-[#A3BC8A]/75 sm:inline-flex"
            style={{
              background:
                'linear-gradient(135deg, rgba(113, 135, 90, 0.26) 0%, rgba(21, 33, 20, 0.65) 100%)',
              backdropFilter: 'blur(12px) saturate(130%)',
              WebkitBackdropFilter: 'blur(12px) saturate(130%)',
              border: '1px solid rgba(163, 188, 138, 0.38)',
              boxShadow:
                'inset 0 1px 1px rgba(255, 255, 255, 0.28), 0 6px 18px -4px rgba(8, 15, 7, 0.55)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />
            {!highContrast && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-[cbgGlassSweep_5.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            )}
            <span className="relative z-10">Agendar Consulta</span>
          </a>

          {/* Botão Hambúrguer Mobile */}
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex size-10 items-center justify-center rounded-lg border border-[#71875A]/45 bg-white/[0.05] text-white backdrop-blur-md transition-colors hover:border-[#E4E9DD] xl:hidden"
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Responsivo */}
      {mobileMenuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="border-b border-[#71875A]/25 bg-[#0E160D]/98 px-6 pb-6 pt-3 backdrop-blur-xl xl:hidden"
        >
          <ul className="mx-auto max-w-7xl divide-y divide-[#71875A]/20">
            {NAV_LINKS.map((link) => {
              const active = link.type === 'route' && currentPath === link.href
              const resolvedHref = link.type === 'route' ? link.href : `/${link.href}`
              return (
                <li key={link.href}>
                  <a
                    href={resolvedHref}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`flex min-h-12 items-center justify-between font-display text-base font-medium transition-colors ${
                      active ? 'text-[#A3BC8A]' : 'text-white hover:text-[#E4E9DD]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8FA876]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="mx-auto mt-5 max-w-7xl">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-cta flex w-full items-center justify-center rounded-lg border border-[#DCE5D0]/55 bg-[#71875A]/80 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#5E724A]"
            >
              AGENDAR CONSULTA
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

/* ───────────────────────── RODAPÉ INSTITUCIONAL OAB ───────────────────────── */
export function Footer({
  currentPath,
  onNavigate,
  standalone = false,
}: {
  currentPath: string
  onNavigate: (to: string) => void
  standalone?: boolean
}) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault()
    if (item.type === 'route') {
      onNavigate(item.href)
    } else {
      onNavigate(`/${item.href}`)
    }
  }

  const content = (
    <>
      <div className="flex flex-col gap-6 border-b border-[#71875A]/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <BrandLogo compact onNavigateHome={(hash) => onNavigate(hash ? `/${hash}` : '/')} />

        <nav aria-label="Links do rodapé">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {NAV_LINKS.map((link) => {
              const active = link.type === 'route' && currentPath === link.href
              const resolvedHref = link.type === 'route' ? link.href : `/${link.href}`
              return (
                <li key={link.href}>
                  <a
                    href={resolvedHref}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`inline-flex min-h-9 items-center font-body text-sm transition-colors ${
                      active
                        ? 'font-medium text-white underline decoration-[#8FA876] underline-offset-4'
                        : 'text-[#E4E9DD]/75 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="space-y-1.5 pt-6 text-center font-body text-xs leading-relaxed text-[#E4E9DD]/70 lg:text-left">
        <p className="text-[#E4E9DD]/90">
          Carolina Braz Gomes Sociedade Individual de Advocacia{' '}
          <span className="mx-1.5 text-[#71875A]">|</span> CNPJ: 52.134.717/0001-20{' '}
          <span className="mx-1.5 text-[#71875A]">|</span> OAB/MG 121.523
        </p>
        <p className="text-[#E4E9DD]/85">
          Rua Guiacuí, 1002, CEP 30.380-380, mod. 142, Coração de Jesus, Belo Horizonte | MG - Tel{' '}
          <a
            href="tel:+5531999086696"
            className="whitespace-nowrap font-medium text-[#A3BC8A] underline decoration-[#8FA876]/70 underline-offset-2 transition-colors hover:text-white hover:decoration-white"
          >
            (31) 99908-6696
          </a>
        </p>
        <p>
          Este site possui caráter meramente informativo, em conformidade com o Código de Ética e
          Disciplina e o Provimento 205/2021 da OAB.
        </p>
      </div>
    </>
  )

  if (standalone) {
    return (
      <footer className="border-t border-[#71875A]/20 bg-[#152114] px-6 pb-10 pt-8 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">{content}</div>
      </footer>
    )
  }

  return <footer className="mt-12 border-t border-[#71875A]/20 pt-8">{content}</footer>
}

/* ───────────────────────── BOTÃO FLUTUANTE WHATSAPP ───────────────────────── */
export function WhatsAppFloat() {
  return (
    <a
      id="btn-whatsapp-float"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      title="Falar no WhatsApp"
      className="whatsapp-cta fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#A3BC8A]/50 bg-[#71875A] text-white shadow-[0_10px_28px_rgba(10,18,9,0.55)] transition-transform duration-300 hover:scale-105 hover:bg-[#5E724A]"
    >
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
      </svg>
    </a>
  )
}
