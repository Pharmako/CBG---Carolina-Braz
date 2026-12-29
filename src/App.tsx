import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import {
  Footer,
  Header,
  SuedeTexture,
  TRIAGE_FORM_URL,
  TreeMark,
  WHATSAPP_URL,
  WhatsAppFloat,
} from './components/SiteChrome'
import VideoIntroSection from './components/VideoIntroSection'
import ParaQuemPage from './pages/ParaQuemPage'

/* ───────────────────────── IMAGENS EXISTENTES DO PROJETO ───────────────────────── */
const SITE_IMAGES = {
  heroPortrait: '/images/hero.jpeg',
  signingDetail: '/images/orientacao-prevencao.jpeg',
  aboutPortrait: '/images/sobre-foto.jpeg',
  areaSaude: '/images/card1.jpeg',
  areaAutonomia: '/images/card3.jpeg',
  areaFamilias: '/images/card2.jpeg',
}

const HOME_TITLE = 'CBG Advocacia | Carolina Braz Gomes — Direito à Saúde, Pacientes e Famílias'

const AREAS = [
  {
    num: '01',
    title: 'Direito do Paciente e Direito da Saúde',
    image: SITE_IMAGES.areaSaude,
    imageAlt: 'Dra. Carolina Braz em atendimento acolhedor com paciente idosa assinando documento',
    imagePosition: 'object-[center_28%]',
    accentBorder: 'border-t-[#E4E9DD]/75',
    bulletColor: 'bg-[#E4E9DD]',
    items: [
      'Ação judicial para medicamentos de alto custo e tratamentos negados pelo plano de saúde ou SUS',
      'Acompanhamento de solicitações para tratamentos especiais, cirurgias, exames e atenção domiciliar (home care)',
      'Orientação jurídica diante de diagnóstico grave e negativas de cobertura assistencial',
      'Revisão de contratos e análise de reajustes abusivos de planos de saúde',
    ],
  },
  {
    num: '02',
    title: 'Autonomia e Cuidados Preventivos',
    image: SITE_IMAGES.areaAutonomia,
    imageAlt:
      'Dra. Carolina Braz acompanhando leitura de documento com paciente idosa, representando autonomia e cuidados preventivos',
    imagePosition: 'object-center',
    accentBorder: 'border-t-[#71875A]',
    bulletColor: 'bg-[#8FA876]',
    items: [
      'Elaboração de Procuração para Cuidados em Saúde e orientação para registro em cartório',
      'Suporte especializado em Diretivas Antecipadas de Vontade (testamento vital)',
      'Autocuratela e Tomada de Decisão Apoiada para pessoas com deficiência intelectual ou doença neurodegenerativa',
    ],
  },
  {
    num: '03',
    title: 'Direito das Famílias e Sucessões',
    image: SITE_IMAGES.areaFamilias,
    imageAlt:
      'Dra. Carolina Braz em momento de acolhimento e conexão com paciente idosa em Direito das Famílias e Sucessões',
    imagePosition: 'object-center',
    accentBorder: 'border-t-[#DCD4E5]/75',
    bulletColor: 'bg-[#DCD4E5]',
    items: [
      'Ação de Curatela e Prestação de Contas com acompanhamento jurídico',
      'Planejamento patrimonial e sucessório: testamentos, doações, codicilos e partilha em vida',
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

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned || '/'
}

function scrollToSectionHash(hash: string) {
  if (!hash || hash === '#topo') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const id = hash.replace(/^#/, '')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

/* ───────────────────────── APLICAÇÃO PRINCIPAL ───────────────────────── */
export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const pendingHashRef = useRef<string | null>(null)
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  )
  const [largeText, setLargeText] = useState(false)
  const [highContrast, setHighContrast] = useState(false)

  const isParaQuem = currentPath === '/para-quem'

  /* Aplica tamanho de fonte raiz (114%) via estado React nas duas páginas */
  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? '114%' : ''
  }, [largeText])

  /* Sincroniza navegação SPA com botão Voltar/Avançar do navegador */
  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname)
      setCurrentPath(nextPath)
      if (nextPath !== '/para-quem' && window.location.hash) {
        pendingHashRef.current = window.location.hash
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  /* Atualiza título na Home e executa scroll pendente ao retornar de /para-quem */
  useEffect(() => {
    if (isParaQuem) return
    document.title = HOME_TITLE

    const targetHash = pendingHashRef.current
    if (targetHash) {
      pendingHashRef.current = null
      requestAnimationFrame(() => {
        scrollToSectionHash(targetHash)
      })
    }
  }, [isParaQuem])

  const handleNavigate = useCallback(
    (to: string) => {
      if (to === '/para-quem') {
        if (currentPath !== '/para-quem') {
          window.history.pushState({}, '', '/para-quem')
          setCurrentPath('/para-quem')
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        return
      }

      const hashIndex = to.indexOf('#')
      const hash = hashIndex >= 0 ? to.slice(hashIndex) : ''
      const nextUrl = hash && hash !== '#topo' ? `/${hash}` : '/'

      if (currentPath !== '/') {
        pendingHashRef.current = hash || '#topo'
        window.history.pushState({}, '', nextUrl)
        setCurrentPath('/')
      } else {
        if (window.location.pathname !== '/' || window.location.hash !== (hash === '#topo' ? '' : hash)) {
          window.history.pushState({}, '', nextUrl)
        }
        scrollToSectionHash(hash || '#topo')
      }
    },
    [currentPath],
  )

  /* Reveal estável por IntersectionObserver na Home */
  useEffect(() => {
    if (isParaQuem) return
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
  }, [highContrast, isParaQuem])

  /* Micro-interação magnética sutil nos CTAs com gsap.context() */
  useEffect(() => {
    if (isParaQuem) return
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
  }, [highContrast, isParaQuem])

  return (
    <div
      ref={rootRef}
      className={`min-h-screen overflow-x-clip text-white ${highContrast ? 'contrast-125' : ''}`}
    >
      {/* Link de acessibilidade para teclado */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-[#F7F5F0] focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-[#111111]"
      >
        Pular para o conteúdo principal
      </a>

      {/* Header independente reutilizado nas duas páginas */}
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        largeText={largeText}
        setLargeText={setLargeText}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
      />

      {isParaQuem ? (
        <ParaQuemPage onNavigate={handleNavigate} highContrast={highContrast} />
      ) : (
        <main id="conteudo">
          {/* ───────────────────────── BLOCO 1 — HERO SECTION ───────────────────────── */}
          <section
            id="topo"
            className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#152114]"
          >
            {!highContrast && <SuedeTexture />}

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

            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-1/2 top-[48%] z-[2] hidden h-[640px] w-[480px] -translate-x-1/2 -translate-y-1/2 text-[#71875A] opacity-[0.13] lg:block xl:h-[710px] xl:w-[540px]"
            >
              <TreeMark className="h-full w-full" />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-14 pt-28 lg:px-10 lg:pb-16">
              <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                {/* Coluna Esquerda (7 cols) */}
                <div className="relative z-10 lg:col-span-7">
                  <p
                    style={{ animationDelay: '80ms' }}
                    className="animate-cbg-enter flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5D1B8]"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-8 bg-[#8FA876]/75 sm:inline-block"
                    />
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
                    Atendimento jurídico em Direito Civil e Bioética. Orientação para pessoas,
                    famílias e rede de apoio para decisões de saúde e cuidado, gestão de bens e
                    sucessão patrimonial.
                  </p>

                  <div
                    style={{ animationDelay: '380ms' }}
                    className="animate-cbg-enter mt-8 grid max-w-xl grid-cols-1 gap-6 sm:grid-cols-2"
                  >
                    <div className="flex items-center border-l-2 border-[#71875A]/70 py-1 pl-4">
                      <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.18em] text-[#8FA876]">
                        Direito do Paciente e da Saúde
                      </span>
                    </div>

                    <div className="flex items-center border-l-2 border-[#DCD4E5]/45 py-1 pl-4">
                      <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.18em] text-[#DCD4E5]">
                        Direito das Famílias e Sucessões
                      </span>
                    </div>
                  </div>

                  <div style={{ animationDelay: '480ms' }} className="animate-cbg-enter mt-9">
                    <a
                      id="btn-whatsapp-hero"
                      data-magnetic
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-cta group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg border border-[#DCE5D0]/45 border-t-[#F4F8EF]/80 bg-gradient-to-b from-[#8CA374]/60 via-[#71875A]/55 to-[#4D613C]/65 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_38px_-8px_rgba(113,135,90,0.45),inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(14,22,13,0.4)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:from-[#98B080]/75 hover:via-[#71875A]/75 hover:to-[#566C43]/80 hover:shadow-[0_18px_46px_-8px_rgba(143,168,118,0.58),inset_0_1px_1px_rgba(255,255,255,0.6)] sm:w-auto"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
                      />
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
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Coluna Direita (5 cols) */}
                <div
                  style={{ animationDelay: '260ms' }}
                  className="animate-cbg-enter relative z-10 flex justify-center pb-5 lg:col-span-5 lg:justify-end"
                >
                  <div className="group relative w-full max-w-[395px] pr-3 pb-3 md:pr-4 md:pb-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-3 right-0 bottom-0 z-0 rounded-none border border-[#71875A]/65 md:top-4 md:left-4"
                    />

                    <div className="relative z-10 aspect-[4/5] w-full">
                      <div className="h-full w-full overflow-hidden rounded-none shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)]">
                        <img
                          src={SITE_IMAGES.heroPortrait}
                          alt="Retrato da advogada Carolina Braz Gomes"
                          loading="eager"
                          fetchPriority="high"
                          className="h-full w-full rounded-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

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
            </div>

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

            <div className="relative z-10 w-full border-t border-[#71875A]/25 bg-[#111B10]/85 backdrop-blur-sm">
              <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#71875A]/20 px-6 py-4 text-center md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
                <div className="py-2 md:px-6 md:py-1">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#9AB382]">
                    MODALIDADE
                  </p>
                  <p className="mt-1 font-body text-xs font-light text-[#E4E9DD]/85">
                    Presencial e domiciliar em Belo Horizonte e on-line no Brasil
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

          {/* Espaço de vídeo oculto (SOMENTE na Home, logo abaixo da Hero) */}
          <VideoIntroSection highContrast={highContrast} />

          {/* ───────────────────────── BLOCO 2 — ORIENTAÇÃO E PREVENÇÃO ───────────────────────── */}
          <section id="prevencao" className="bg-[#F7F5F0] px-6 py-24 text-[#111111] lg:px-10">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Esquerda — Moldura de galeria simétrica */}
              <div data-reveal className="flex justify-center lg:col-span-5">
                <div className="group relative w-full max-w-[450px] border border-[#71875A]/25 bg-white p-3.5 shadow-[0_22px_50px_-15px_rgba(21,33,20,0.12)] sm:p-4">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[1px] -top-[1px] h-5 w-5 border-l-2 border-t-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#71875A] transition-[width,height] duration-300 group-hover:h-7 group-hover:w-7"
                  />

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

              {/* Direita — Copy preventiva + box de destaque */}
              <div className="max-w-2xl lg:col-span-7">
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
                  A ORIENTAÇÃO JURÍDICA NÃO PRECISA COMEÇAR NA NEGATIVA.
                </h2>

                <div className="my-6 h-px w-14 bg-[#71875A]" aria-hidden="true" />

                <p
                  data-reveal
                  className="font-body text-base leading-[1.82] text-[#575C56] lg:text-[1.05rem]"
                >
                  O diagnóstico de uma doença grave ou a recusa de um tratamento exigem ação rápida.
                  Conhecer seus direitos, agir com segurança na urgência e planejar as próximas
                  escolhas são formas de cuidar de você, da sua família e do seu patrimônio.
                </p>

                <aside
                  data-reveal
                  className="my-7 border-l-4 border-[#71875A] bg-[#E4E9DD]/65 p-6 sm:p-7"
                >
                  <ul className="space-y-3 text-sm font-medium leading-relaxed text-[#262C25] sm:text-[15px]">
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="shrink-0 font-bold text-[#71875A]">
                        •
                      </span>
                      <span>
                        Teve um medicamento de alto custo negado ou recebeu um diagnóstico grave?
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="shrink-0 font-bold text-[#71875A]">
                        •
                      </span>
                      <span>Enfrenta dificuldades ou abusos com o plano de saúde?</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="shrink-0 font-bold text-[#71875A]">
                        •
                      </span>
                      <span>
                        Quer organizar decisões em saúde, patrimônio e proteção familiar antes que a
                        urgência chegue?
                      </span>
                    </li>
                  </ul>
                  <p className="mt-5 border-t border-[#71875A]/25 pt-4 text-sm italic leading-relaxed text-[#3B4239] sm:text-[15px]">
                    Da atuação rápida na crise ao planejamento preventivo: a consulta jurídica
                    orienta seus direitos, caminhos legais e decisões.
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
                      AGENDAR ORIENTAÇÃO JURÍDICA ESPECIALIZADA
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
              <div className="mx-auto max-w-4xl text-center">
                <h2
                  data-reveal
                  className="font-display text-3xl font-medium uppercase tracking-[0.08em] text-white sm:text-4xl"
                >
                  ÁREAS DE ATUAÇÃO
                </h2>
                <p
                  data-reveal
                  className="mt-3 text-balance font-body text-base font-light leading-relaxed text-[#E4E9DD]/85 lg:text-lg"
                >
                  Atuação especializada e estratégica para pacientes, familiares e profissionais da
                  saúde e cuidado
                </p>
                <div className="mx-auto mt-5 h-px w-16 bg-[#71875A]" aria-hidden="true" />
              </div>

              <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-3 lg:gap-10">
                {AREAS.map((area) => (
                  <article key={area.num} data-reveal className="group flex flex-col">
                    <div className="mb-5 overflow-hidden bg-[#152114]">
                      <img
                        src={area.image}
                        alt={area.imageAlt}
                        loading="lazy"
                        className={`aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${area.imagePosition ?? 'object-center'}`}
                      />
                    </div>

                    <h3 className="font-display text-[0.98rem] font-medium uppercase leading-snug tracking-[0.05em] text-white lg:min-h-[2.75em]">
                      <span className="mr-1.5 text-[#8FA876]">{area.num}.</span>
                      {area.title}
                    </h3>

                    <div className="my-4 h-px w-10 bg-[#71875A]/60" aria-hidden="true" />

                    <ul className="space-y-3">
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
                <p
                  data-reveal
                  className="mt-5 font-body text-base leading-relaxed text-[#575C56] lg:text-[1.04rem]"
                >
                  O tempo é um ativo valioso. A consulta é remunerada e dedicada à análise
                  individualizada do seu caso.
                </p>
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
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-[#575C56]">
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
                {/* Esquerda — Retrato com moldura deslocada limpa (sem margem/borda branca) */}
                <div data-reveal className="flex justify-center lg:col-span-5">
                  <div className="group relative w-full max-w-[390px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-2.5 translate-y-2.5 border border-[#71875A]/45 transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-2 sm:-translate-x-3 sm:translate-y-3"
                    />
                    <div className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_22px_50px_-15px_rgba(21,33,20,0.22)]">
                      <img
                        src={SITE_IMAGES.aboutPortrait}
                        alt="Dra. Carolina Braz Gomes"
                        loading="lazy"
                        className="h-full w-full object-cover object-[center_65%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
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

                  <div className="space-y-5 font-body text-base leading-[1.82] text-[#575C56]">
                    <p data-reveal>
                      À frente da Carolina Braz Sociedade de Advocacia, conduz um atendimento
                      jurídico individualizado, pautado pela escuta qualificada, pelo rigor técnico
                      e pelo respeito ao momento vivido por cada paciente e família.
                    </p>
                    <p data-reveal className="text-[#111111]/85">
                      Com 15 anos de experiência profissional em operadoras de planos de saúde,
                      hospitais e estabelecimentos de saúde, sua atuação reúne conhecimento jurídico
                      e visão estratégica do setor. Dedica-se ao Direito Civil, Saúde e Bioética,
                      aliando orientação preventiva e planejamento sucessório à atuação ágil em
                      demandas administrativas e judiciais, como ações de medicamentos de alto custo
                      e curatela.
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
                        AGENDAR CONSULTA JURÍDICA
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

          {/* ───────────────────────── BLOCO 5 — CONTATO + RODAPÉ OAB ───────────────────────── */}
          <section
            id="contato"
            className="relative overflow-hidden bg-[#152114] px-6 pb-10 pt-16 text-white lg:px-10"
          >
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

                  <p
                    data-reveal
                    className="font-body text-base font-light leading-relaxed text-[#E4E9DD]/85"
                  >
                    Atendimento presencial e domiciliar em Belo Horizonte e Região Metropolitana, e
                    on-line para todo o Brasil. Consulta remunerada e individualizada, mediante
                    agendamento prévio.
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
                        <svg
                          className="h-[18px] w-[18px] shrink-0"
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
                  <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                    Como iniciar seu atendimento jurídico?
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#E4E9DD]/85 sm:text-[15px]">
                    Atendimento presencial, domiciliar e on-line, realizado mediante consulta
                    jurídica remunerada e previamente agendada.
                  </p>

                  <p className="mt-2 text-sm italic leading-relaxed text-[#E4E9DD]/90 sm:text-[15px]">
                    Condições próprias para atendimento a pessoas hospitalizadas.
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#E4E9DD]/85 sm:text-[15px]">
                    Preencha o formulário inicial para conhecer as condições de atendimento e
                    prosseguir com a solicitação de agendamento.
                  </p>

                  <div className="mt-6">
                    <a
                      id="btn-triagem-forms"
                      href={TRIAGE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-[#E4E9DD]/40 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#71875A] hover:bg-[#71875A]/20 sm:w-auto"
                    >
                      SOLICITAR AGENDAMENTO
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
              <Footer currentPath={currentPath} onNavigate={handleNavigate} />
            </div>
          </section>
        </main>
      )}

      {/* Botão flutuante WhatsApp reutilizado nas duas páginas */}
      <WhatsAppFloat />
    </div>
  )
}
