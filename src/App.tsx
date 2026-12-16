import { useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import {
  ArrowUpRight,
  Check,
  Eye,
  Menu,
  MessageCircle,
  RotateCcw,
  Type,
  X,
} from 'lucide-react'
import { gsap } from 'gsap'

/* ───────────────────────── IMAGENS PROVISÓRIAS (TROCA RÁPIDA) ───────────────────────── */
const SITE_IMAGES = {
  heroPortrait: '/images/hero.jpeg',
  signingDetail: '/images/orientacao-prevencao.jpeg',
  aboutPortrait: '/images/sobre.jpeg',
  areaSaude:
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
  areaAutonomia:
    'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
  areaFamilias:
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
}

const WHATSAPP_URL =
  'https://wa.me/553199086696?text=Olá%2C%20Dra.%20Carolina.%20Gostaria%20de%20agendar%20uma%20consulta%20jurídica.'

const TRIAGE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScWQGW9QxtAonBDri5swOLo3WGfffzzmiiBESU5rHUp8_69Dg/viewform?usp=header'

const NAV_LINKS = [
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

const AREAS = [
  {
    num: '01',
    title: 'Direito do Paciente e Direito da Saúde',
    image: SITE_IMAGES.areaSaude,
    imageAlt: 'Documentos jurídicos e óculos sobre mesa de análise',
    accentBorder: 'border-t-[#E4E9DD]/75',
    bulletColor: 'bg-[#E4E9DD]',
    items: [
      'Orientação jurídica diante do diagnóstico desafiador',
      'Acompanhamento para autorização de exames, medicamentos e tratamentos',
      'Orientação diante de negativas de cobertura assistencial',
      'Revisão contratual e análise de reajustes de planos de saúde',
    ],
  },
  {
    num: '02',
    title: 'Autonomia e Cuidados Preventivos',
    image: SITE_IMAGES.areaAutonomia,
    imageAlt: 'Caderno e anotações de planejamento preventivo e autonomia em saúde',
    accentBorder: 'border-t-[#71875A]',
    bulletColor: 'bg-[#8FA876]',
    items: [
      'Elaboração de procuração para cuidados em saúde',
      'Suporte especializado para Diretivas Antecipadas de Vontade',
      'Orientação sobre autocuratela e Tomada de Decisão Apoiada para pessoas com deficiência intelectual ou doença neurodegenerativa',
    ],
  },
  {
    num: '03',
    title: 'Direito das Famílias e Sucessões',
    image: SITE_IMAGES.areaFamilias,
    imageAlt: 'Biblioteca jurídica clássica representando Direito das Famílias e Sucessões',
    accentBorder: 'border-t-[#DCD4E5]/75',
    bulletColor: 'bg-[#DCD4E5]',
    items: [
      'Ação de Curatela e Prestação de Contas',
      'Planejamento patrimonial e sucessório: testamentos, codicílios e doações',
      'Inventários e partilhas judiciais ou extrajudiciais',
    ],
  },
]

const CONSULTATION_STEPS = [
  {
    num: '01.',
    title: 'Escuta qualificada',
    description:
      'Acolhimento reservado para compreender sua história, suas preocupações e o momento vivido.',
  },
  {
    num: '02.',
    title: 'Análise do contexto e da documentação',
    description:
      'Exame criterioso de relatórios médicos, negativas assistenciais ou documentos familiares.',
  },
  {
    num: '03.',
    title: 'Orientação sobre direitos e alternativas',
    description:
      'Esclarecimento acessível e transparente sobre o cenário jurídico e os caminhos cabíveis.',
  },
  {
    num: '04.',
    title: 'Definição dos próximos passos',
    description:
      'Planejamento seguro das medidas preventivas ou judiciais para agir com tranquilidade.',
  },
]

/* ───────────────────────── SÍMBOLO OFICIAL DA MARCA ───────────────────────── */
function TreeMark({ className = 'w-8 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tronco central contínuo (passa acima do topo e desce levemente abaixo da 1ª raiz) */}
      <path
        d="M50 8V109"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
      />

      {/* Moldura externa — topo-esquerdo conectado ao tronco + lateral esquerda com 2 aberturas + base esquerda aberta */}
      <path
        d="M50 14H28V29.5M28 36.6V52.5M28 59.6V80H45"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Moldura externa — topo-direito aberto + lateral direita contínua + base direita conectada ao tronco */}
      <path
        d="M55 14H72V80H50"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Galhos esquerdos: broto superior + galho médio atravessando a moldura com ramificação inclinada + galho inferior limpo */}
      <path
        d="M50 24L44.5 18.5M50 52L20 31M42.5 46.8L38.5 25.5M50 75L20 54"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Galhos direitos: galho superior interno + galho inferior atravessando a moldura com ramificação inclinada */}
      <path
        d="M50 33.5L68.5 20.5M50 64.5L79.5 43.8M59 58.2L63.5 38"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Raiz superior contínua (perna esquerda mais longa, perna direita mais curta) */}
      <path
        d="M34 115V103H66V110"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Raiz inferior contínua (perna esquerda mais curta, perna direita mais longa) */}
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

/* ───────────────────────── TEXTURA CAMURÇA (DATA-URI ESTÁTICO — ZERO REPAINT NO SCROLL) ───────────────────────── */
function SuedeTexture() {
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

/* ───────────────────────── HEADER INDEPENDENTE (ISOLA O ESTADO scrolled) ───────────────────────── */
type HeaderProps = {
  largeText: boolean
  setLargeText: Dispatch<SetStateAction<boolean>>
  highContrast: boolean
  setHighContrast: Dispatch<SetStateAction<boolean>>
}

function Header({ largeText, setLargeText, highContrast, setHighContrast }: HeaderProps) {
  const comfortRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [comfortOpen, setComfortOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  /* Listener de scroll isolado no Header — rolar nunca re-renderiza a Hero */
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 30
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Fecha menu de conforto ao clicar fora ou pressionar Escape */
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

  /* Fecha menu mobile com Escape */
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

  return (
    <header
      className={`fixed top-0 z-50 h-20 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#71875A]/30 bg-[#0E160D]/95 shadow-lg backdrop-blur-md'
          : 'border-b border-[#71875A]/15 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        <BrandLogo />

        {/* Links Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-11 items-center whitespace-nowrap font-body text-sm font-normal tracking-[0.02em] text-[#E4E9DD]/85 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-[#8FA876] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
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

          {/* Botão AGENDAR CONSULTA (vidro fumê esmeralda com reflexo sincronizado) */}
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
            {/* Reflexo especular fino na borda superior do vidro */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />
            {/* Feixe diagonal sincronizado no mesmo tempo (5.5s) do botão da Hero */}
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
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-12 items-center font-display text-base font-medium text-white transition-colors hover:text-[#E4E9DD]"
                >
                  {link.label}
                </a>
              </li>
            ))}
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

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#topo"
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

/* ───────────────────────── APLICAÇÃO PRINCIPAL ───────────────────────── */
export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [largeText, setLargeText] = useState(false)
  const [highContrast, setHighContrast] = useState(false)

  /* Aplica tamanho de fonte raiz (114%) via estado React */
  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? '114%' : ''
  }, [largeText])

  /* Reveal estável por IntersectionObserver (dispara uma única vez e nunca retorna a opacity: 0) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || highContrast

    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => {
        el.classList.remove('cbg-reveal-pending')
        el.classList.add('cbg-reveal-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = entry.target as HTMLElement
          target.classList.remove('cbg-reveal-pending')
          target.classList.add('cbg-reveal-visible')
          observer.unobserve(target)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )

    nodes.forEach((el) => {
      if (el.classList.contains('cbg-reveal-visible')) return
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight) {
        el.classList.add('cbg-reveal-visible')
      } else {
        el.classList.add('cbg-reveal-pending')
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [highContrast])

  /* Micro-interação magnética sutil nos CTAs com gsap.context() */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      highContrast ||
      window.matchMedia('(pointer: coarse)').matches

    if (reduced) return

    const ctx = gsap.context(() => {
      const buttons = root.querySelectorAll<HTMLElement>('[data-magnetic]')
      const cleanups: Array<() => void> = []

      buttons.forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' })
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' })

        const onMove = (e: PointerEvent) => {
          const rect = btn.getBoundingClientRect()
          xTo((e.clientX - (rect.left + rect.width / 2)) * 0.09)
          yTo((e.clientY - (rect.top + rect.height / 2)) * 0.18)
        }
        const onEnter = () => gsap.to(btn, { scale: 1.02, duration: 0.35, ease: 'power3.out' })
        const onLeave = () => {
          xTo(0)
          yTo(0)
          gsap.to(btn, { scale: 1, duration: 0.65, ease: 'elastic.out(1, 0.5)' })
        }

        btn.addEventListener('pointermove', onMove)
        btn.addEventListener('pointerenter', onEnter)
        btn.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          btn.removeEventListener('pointermove', onMove)
          btn.removeEventListener('pointerenter', onEnter)
          btn.removeEventListener('pointerleave', onLeave)
        })
      })

      return () => cleanups.forEach((fn) => fn())
    }, root)

    return () => ctx.revert()
  }, [highContrast])

  return (
    <div
      ref={rootRef}
      className={`min-h-screen text-white ${highContrast ? 'contrast-125' : ''}`}
    >
      {/* Link de acessibilidade para teclado */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-[#F7F5F0] focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-[#111111]"
      >
        Pular para o conteúdo principal
      </a>

      {/* Header independente com scroll isolado */}
      <Header
        largeText={largeText}
        setLargeText={setLargeText}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
      />

      <main id="conteudo">
        {/* ───────────────────────── BLOCO 1 — HERO SECTION (FUNDO CONTÍNUO & HIERARQUIA LIMPA) ───────────────────────── */}
        <section
          id="topo"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#152114]"
        >
          {/* Camada de camurça estática */}
          {!highContrast && <SuedeTexture />}

          {/* Iluminação radial estática e difusa muito suave atrás da área da foto */}
          {!highContrast && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  'radial-gradient(circle at 74% 48%, rgba(113, 135, 90, 0.14) 0%, rgba(21, 33, 20, 0) 62%)',
              }}
            />
          )}

          {/* Marca d'água vetorial da árvore em grande escala no centro da Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-1/2 top-[48%] z-[2] hidden h-[640px] w-[480px] -translate-x-1/2 -translate-y-1/2 text-[#71875A] opacity-[0.13] lg:block xl:h-[710px] xl:w-[540px]"
          >
            <TreeMark className="h-full w-full" />
          </div>

          {/* Conteúdo principal sem linhas verticais nas laterais */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-14 pt-28 lg:px-10 lg:pb-16">
            <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Coluna Esquerda (7 cols) */}
              <div className="relative z-10 lg:col-span-7">
                <p
                  style={{ animationDelay: '80ms' }}
                  className="animate-cbg-enter flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5D1B8]"
                >
                  <span aria-hidden="true" className="hidden h-px w-8 bg-[#8FA876]/75 sm:inline-block" />
                  <span>CBG ADVOCACIA • ADVOCACIA DE ALTA SENSIBILIDADE • OAB/MG 121.523</span>
                </p>

                <h1
                  style={{ animationDelay: '180ms' }}
                  className="animate-cbg-enter mt-4 font-display text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.45rem]"
                >
                  Sua saúde. Seus direitos.
                  <span className="mt-1.5 block text-[#DCE5D0]">Suas decisões.</span>
                </h1>

                <p
                  style={{ animationDelay: '280ms' }}
                  className="animate-cbg-enter mt-5 max-w-xl font-body text-[0.98rem] font-light leading-[1.75] text-[#E4E9DD]/85 lg:text-[1.04rem]"
                >
                  Orientação, prevenção e planejamento. Atendimento jurídico especializado, técnico e
                  individualizado em Direito do Paciente, Direito da Saúde e Direito das Famílias e
                  Sucessões.
                </p>

                {/* Duas colunas tipográficas limpas com filete vertical e ícones finos */}
                <div
                  style={{ animationDelay: '380ms' }}
                  className="animate-cbg-enter mt-8 grid max-w-xl grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  {/* Item 01 — Saúde */}
                  <div className="flex items-start gap-3 border-l-2 border-[#71875A]/70 pl-4">
                    <svg
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#8FA876]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3l7 3v5c0 4.97-3.05 9.18-7 10-3.95-.82-7-5.03-7-10V6l7-3z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.5v5M9.5 11h5" />
                    </svg>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FA876]">
                        01 • Direito do Paciente e da Saúde
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#E4E9DD]/75">
                        Negativas assistenciais, medicamentos de alto custo e cirurgias
                      </span>
                    </div>
                  </div>

                  {/* Item 02 — Famílias */}
                  <div className="flex items-start gap-3 border-l-2 border-[#DCD4E5]/45 pl-4">
                    <svg
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#DCD4E5]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h4v-1.5a3.5 3.5 0 00-4.5-3.35M14 20H3v-1.5a4.5 4.5 0 019 0V20zm-5.5-9a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm8 1a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
                      />
                    </svg>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#DCD4E5]">
                        02 • Direito das Famílias e Sucessões
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#E4E9DD]/75">
                        Curatela, inventários e planejamento sucessório
                      </span>
                    </div>
                  </div>
                </div>

                {/* Único botão CTA da Hero — ponto focal em vidro esmeralda com reflexo especular */}
                <div style={{ animationDelay: '480ms' }} className="animate-cbg-enter mt-9">
                  <a
                    id="btn-whatsapp-hero"
                    data-magnetic
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-cta group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg border border-[#DCE5D0]/45 border-t-[#F4F8EF]/80 bg-gradient-to-b from-[#8CA374]/60 via-[#71875A]/55 to-[#4D613C]/65 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_38px_-8px_rgba(113,135,90,0.45),inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(14,22,13,0.4)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:from-[#98B080]/75 hover:via-[#71875A]/75 hover:to-[#566C43]/80 hover:shadow-[0_18px_46px_-8px_rgba(143,168,118,0.58),inset_0_1px_1px_rgba(255,255,255,0.6)] sm:w-auto"
                  >
                    {/* Filete especular superior */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
                    />
                    {/* Feixe de reflexo diagonal de vidro */}
                    {!highContrast && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-[cbgGlassSweep_5.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      />
                    )}
                    <span className="relative flex items-center gap-3">
                      AGENDAR CONSULTA JURÍDICA
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </a>
                </div>
              </div>

              {/* Coluna Direita (5 cols) — Moldura dupla geométrica + placa em vidro fosco */}
              <div
                style={{ animationDelay: '260ms' }}
                className="animate-cbg-enter relative z-10 flex justify-center pb-5 lg:col-span-5 lg:justify-end"
              >
                <div className="group relative aspect-[4/5] w-full max-w-[395px]">
                  {/* Moldura geométrica dupla cruzada nos cantos */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-3 inset-y-3 border border-[#C5D1B8]/40 transition-colors duration-500 group-hover:border-[#DCE5D0]/65"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 -inset-y-3 border border-[#C5D1B8]/40 transition-colors duration-500 group-hover:border-[#DCE5D0]/65"
                  />

                  {/* Fotografia com cantos refinados */}
                  <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#DCE5D0]/30 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)]">
                    <img
                      src={SITE_IMAGES.heroPortrait}
                      alt="Retrato da advogada Carolina Braz Gomes"
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Placa flutuante em vidro fosco sobre a base da foto */}
                  <div className="absolute -bottom-5 left-1/2 z-20 w-[88%] -translate-x-1/2 rounded-lg border border-[#DCE5D0]/45 bg-[#1B2719]/80 px-4 py-3 text-center shadow-[0_14px_34px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md">
                    <p className="font-display text-xs font-medium tracking-[0.02em] text-white sm:text-[13px]">
                      Dra. Carolina Braz Gomes • OAB/MG 121.523
                    </p>
                    <p className="mt-0.5 font-body text-[11px] font-light text-[#E4E9DD]/80">
                      Advocacia Especializada
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Indicador EXPLORAR ancorado na base, tocando o filete da barra institucional */}
          <a
            href="#prevencao"
            aria-label="Explorar próxima seção"
            className="relative z-10 mx-auto hidden flex-col items-center gap-2 text-[#E4E9DD]/65 transition-colors hover:text-white lg:flex"
          >
            <span className="animate-pulse text-[10px] uppercase tracking-[0.28em]">EXPLORAR</span>
            <span
              aria-hidden="true"
              className="relative h-9 w-[1px] overflow-hidden bg-[#71875A]/35"
            >
              <span className="absolute inset-x-0 top-0 h-1/2 w-full animate-[cbgScrollLine_2.1s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-gradient-to-b from-transparent via-[#E4E9DD] to-[#8FA876] shadow-[0_0_8px_rgba(228,233,221,0.7)]" />
            </span>
          </a>

          {/* Barra inferior de credenciais institucionais (3 colunas) */}
          <div className="relative z-10 w-full border-t border-[#71875A]/25 bg-[#111B10]/85 backdrop-blur-sm">
            <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#71875A]/20 px-6 py-4 text-center md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
              <div className="py-2 md:px-6 md:py-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#9AB382]">
                  MODALIDADE
                </p>
                <p className="mt-1 font-body text-xs font-light text-[#E4E9DD]/85">
                  Presencial em Belo Horizonte e on-line no Brasil
                </p>
              </div>
              <div className="py-2 md:px-6 md:py-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#9AB382]">
                  CONSULTA INDIVIDUALIZADA
                </p>
                <p className="mt-1 font-body text-xs font-light text-[#E4E9DD]/85">
                  Atendimento remunerado e exclusivo
                </p>
              </div>
              <div className="py-2 md:px-6 md:py-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#9AB382]">
                  REGISTRO
                </p>
                <p className="mt-1 font-body text-xs font-light text-[#E4E9DD]/85">
                  Sociedade Individual de Advocacia • CNPJ: 52.134.717/0001-20
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── BLOCO 2 — PREVENÇÃO E ACOLHIMENTO ───────────────────────── */}
        <section id="prevencao" className="bg-[#F7F5F0] px-6 py-24 text-[#111111] lg:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Esquerda — Moldura de galeria simétrica (passepartout + cantoneiras) */}
            <div data-reveal className="flex justify-center lg:col-span-5">
              <div className="group relative w-full max-w-[450px] border border-[#71875A]/25 bg-white p-3.5 shadow-[0_22px_50px_-15px_rgba(21,33,20,0.12)] sm:p-4">
                {/* Cantoneiras arquitetônicas simétricas */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[1px] -top-[1px] h-5 w-5 border-l-2 border-t-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                />

                {/* Imagem com respiro uniforme nos 4 lados */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#152114]/10 bg-[#E4E9DD]/30">
                  <img
                    src={SITE_IMAGES.signingDetail}
                    alt="Atendimento e análise documental"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>

            {/* Direita — Copy preventiva + box de negativa */}
            <div className="max-w-xl lg:col-span-7">
              <p
                data-reveal
                className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#71875A]"
              >
                ORIENTAÇÃO E PREVENÇÃO
              </p>

              <h2
                data-reveal
                className="mt-3.5 font-display text-3xl font-medium uppercase leading-[1.18] tracking-[0.04em] text-[#111111] lg:text-4xl"
              >
                A ORIENTAÇÃO JURÍDICA NÃO PRECISA COMEÇAR COM UM CONFLITO.
              </h2>

              <div className="my-6 h-px w-14 bg-[#71875A]" aria-hidden="true" />

              <p data-reveal className="font-body text-base leading-[1.8] text-[#727272] lg:text-[1.05rem]">
                Conhecer seus direitos, compreender as alternativas legais e planejar suas escolhas são formas
                de cuidar de você, da sua família e do seu patrimônio.
              </p>

              {/* Box de destaque */}
              <aside
                data-reveal
                className="my-7 border-l-4 border-[#71875A] bg-[#E4E9DD]/65 p-6"
              >
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Recebeu uma negativa do plano de saúde?
                </h3>
                <p className="mt-2 font-body text-[0.95rem] leading-relaxed text-[#111111]/80">
                  Teve a cobertura de um exame, medicamento, internação ou tratamento negada? A consulta
                  jurídica permite compreender seus direitos, avaliar alternativas e definir os próximos passos
                  com segurança.
                </p>
              </aside>

              <div data-reveal>
                <a
                  id="btn-whatsapp-prevencao"
                  data-magnetic
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-cta group relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[#152114] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#1C2B1B] sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 -translate-x-[101%] bg-[#243522] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                  />
                  <span className="relative flex items-center gap-2.5">
                    CONVERSAR SOBRE O MEU CASO
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── BLOCO 3 — ÁREAS DE ATUAÇÃO (3 COLUNAS) ───────────────────────── */}
        <section id="areas" className="relative overflow-hidden bg-[#1C2B1B] px-6 py-20 lg:px-10">
          {!highContrast && <SuedeTexture />}
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2
                data-reveal
                className="font-display text-3xl font-medium uppercase tracking-[0.08em] text-white sm:text-4xl"
              >
                ÁREAS DE ATUAÇÃO
              </h2>
              <p
                data-reveal
                className="mt-3 font-body text-base font-light leading-relaxed text-[#E4E9DD]/80 lg:text-lg"
              >
                Atuação especializada e estratégica para pacientes e familiares
              </p>
              <div className="mx-auto mt-5 h-px w-16 bg-[#71875A]" aria-hidden="true" />
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
              {AREAS.map((area) => (
                <article key={area.num} data-reveal className="group flex flex-col">
                  <div className="mb-5 overflow-hidden bg-[#152114]">
                    <img
                      src={area.image}
                      alt={area.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="font-display text-[0.98rem] font-medium uppercase leading-snug tracking-[0.05em] text-white">
                    <span className="mr-1.5 text-[#8FA876]">{area.num}.</span>
                    {area.title}
                  </h3>

                  <div className="my-4 h-px w-10 bg-[#71875A]/60" aria-hidden="true" />

                  <ul className="flex-1 space-y-2.5">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-[0.94rem] font-light leading-relaxed text-[#E4E9DD]/85"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-[0.6em] size-1 shrink-0 ${area.bulletColor}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div data-reveal className="mt-14 flex justify-center">
              <a
                id="btn-whatsapp-areas"
                data-magnetic
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-cta group relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[#71875A] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-xl transition hover:bg-[#5E724A] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 -translate-x-[101%] bg-[#5E724A] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                />
                <span className="relative flex items-center gap-2.5">
                  AGENDAR CONSULTA JURÍDICA
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ───────────────────────── BLOCO 4 — CONSULTA INDIVIDUALIZADA + SOBRE ───────────────────────── */}
        <section id="atendimento" className="bg-[#F7F5F0] px-6 py-20 text-[#111111] lg:px-10">
          <div className="mx-auto max-w-7xl">
            {/* Parte 1: Consulta Jurídica Individualizada */}
            <div className="mx-auto max-w-2xl text-center">
              <p
                data-reveal
                className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#71875A]"
              >
                ATENDIMENTO
              </p>
              <h2
                data-reveal
                className="mt-3 font-display text-2xl font-medium uppercase tracking-[0.06em] text-[#111111] sm:text-3xl lg:text-4xl"
              >
                CONSULTA JURÍDICA INDIVIDUALIZADA
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-[#71875A]" aria-hidden="true" />
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {CONSULTATION_STEPS.map((step) => (
                <li
                  key={step.num}
                  data-reveal
                  className="rounded-none border border-[#71875A]/25 bg-white p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#71875A]/55 hover:shadow-[0_10px_24px_rgba(21,33,20,0.06)]"
                >
                  <span className="font-display text-2xl font-bold leading-none text-[#71875A]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 font-display text-base font-medium leading-snug text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 font-body text-sm leading-relaxed text-[#727272]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Divisor contínuo entre Consulta e Sobre */}
            <hr className="my-16 border-[#71875A]/20" />

            {/* Parte 2: Sobre Carolina Braz */}
            <div
              id="sobre"
              className="grid scroll-mt-24 grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
            >
              {/* Esquerda — Moldura de galeria simétrica em proporção vertical */}
              <div data-reveal className="flex justify-center lg:col-span-5">
                <div className="group relative w-full max-w-[390px] border border-[#71875A]/25 bg-white p-3.5 shadow-[0_22px_50px_-15px_rgba(21,33,20,0.12)] sm:p-4">
                  {/* Cantoneiras arquitetônicas simétricas */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[1px] -top-[1px] h-5 w-5 border-l-2 border-t-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                  />

                  {/* Retrato com respiro uniforme nos 4 lados */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#152114]/10 bg-[#E4E9DD]/30">
                    <img
                      src={SITE_IMAGES.aboutPortrait}
                      alt="Dra. Carolina Braz Gomes"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-xl lg:col-span-7">
                <p
                  data-reveal
                  className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#71875A]"
                >
                  OAB/MG 121.523 • ADVOCACIA DE ALTA SENSIBILIDADE
                </p>

                <h2
                  data-reveal
                  className="mt-3.5 font-display text-3xl font-medium uppercase tracking-[0.06em] text-[#111111] lg:text-4xl"
                >
                  SOBRE CAROLINA BRAZ
                </h2>

                <div className="my-6 h-px w-14 bg-[#71875A]" aria-hidden="true" />

                <div className="space-y-5 font-body text-base leading-[1.82] text-[#727272]">
                  <p data-reveal>
                    À frente da CBG Advocacia, a Dra. Carolina Braz Gomes conduz um atendimento jurídico
                    individualizado, pautado pela escuta qualificada, pelo rigor técnico e pelo respeito ao
                    momento vivido por cada paciente e família.
                  </p>
                  <p data-reveal className="text-[#111111]/85">
                    Com atuação dedicada ao Direito do Paciente, Direito da Saúde e Direito das Famílias e
                    Sucessões, seu trabalho une orientação preventiva, planejamento seguro e condução
                    estratégica — seja diante de negativas assistenciais ou na estruturação de decisões de
                    cuidado e patrimônio.
                  </p>
                </div>

                <div data-reveal className="mt-9">
                  <a
                    id="btn-whatsapp-sobre"
                    data-magnetic
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-cta group relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-sm border border-[#152114] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#152114] transition-colors duration-300 hover:text-white sm:w-auto"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 -translate-x-[101%] bg-[#152114] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                    />
                    <span className="relative flex items-center gap-2.5">
                      FALAR COM A DRA. CAROLINA
                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── BLOCO 5 — CONTATO + RODAPÉ OAB (COESO E COMPACTO) ───────────────────────── */}
        <section id="contato" className="relative overflow-hidden bg-[#152114] px-6 pb-10 pt-16 text-white lg:px-10">
          {!highContrast && <SuedeTexture />}
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
              {/* Esquerda — WhatsApp direto */}
              <div className="max-w-lg">
                <p
                  data-reveal
                  className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#8FA876]"
                >
                  AGENDAMENTO
                </p>

                <h2
                  data-reveal
                  className="mt-2.5 font-display text-3xl font-medium uppercase tracking-[0.06em] text-white sm:text-4xl"
                >
                  ENTRE EM CONTATO
                </h2>

                <div className="my-5 h-px w-14 bg-[#71875A]" aria-hidden="true" />

                <p data-reveal className="font-body text-base font-light leading-relaxed text-[#E4E9DD]/85">
                  Atendimento presencial em Belo Horizonte e on-line para todo o Brasil. Consulta remunerada e
                  individualizada, mediante agendamento prévio.
                </p>

                <div data-reveal className="mt-7">
                  <a
                    id="btn-whatsapp-contato"
                    data-magnetic
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-cta group relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[#71875A] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-xl transition hover:bg-[#5E724A] sm:w-auto"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 -translate-x-[101%] bg-[#5E724A] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                    />
                    <span className="relative flex items-center gap-2.5">
                      <MessageCircle size={16} strokeWidth={2} />
                      FALAR NO WHATSAPP
                    </span>
                  </a>
                </div>
              </div>

              {/* Direita — Box de triagem antecipada */}
              <div
                data-reveal
                className="rounded-sm border border-[#71875A]/35 bg-[#1C2B1B] p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-medium text-white">
                  Já possui a documentação do caso?
                </h3>
                <p className="mt-2.5 font-body text-sm font-light leading-relaxed text-[#E4E9DD]/80">
                  Caso prefira adiantar as informações do atendimento e o envio inicial de documentos, você
                  também pode acessar a solicitação de agendamento.
                </p>
                <div className="mt-6">
                  <a
                    id="btn-triagem-forms"
                    href={TRIAGE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-[#E4E9DD]/40 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#71875A] hover:bg-[#71875A]/20 sm:w-auto"
                  >
                    PREENCHER FORMULÁRIO DE AGENDAMENTO
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2}
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Rodapé Institucional OAB integrado */}
            <footer className="mt-12 border-t border-[#71875A]/20 pt-8">
              <div className="flex flex-col gap-6 border-b border-[#71875A]/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
                <BrandLogo compact />

                <nav aria-label="Links do rodapé">
                  <ul className="flex flex-wrap gap-x-7 gap-y-2">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="inline-flex min-h-9 items-center font-body text-sm text-[#E4E9DD]/75 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="space-y-1.5 pt-6 text-center font-body text-xs leading-relaxed text-[#E4E9DD]/65 lg:text-left">
                <p className="text-[#E4E9DD]/85">
                  Carolina Braz Gomes Sociedade Individual de Advocacia{' '}
                  <span className="mx-1.5 text-[#71875A]">|</span> CNPJ: 52.134.717/0001-20{' '}
                  <span className="mx-1.5 text-[#71875A]">|</span> OAB/MG 121.523
                </p>
                <p>
                  Este site possui caráter meramente informativo, em conformidade com o Código de Ética e
                  Disciplina e o Provimento 205/2021 da OAB.
                </p>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* ───────────────────────── BOTÃO FLUTUANTE WHATSAPP ───────────────────────── */}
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
    </div>
  )
}
