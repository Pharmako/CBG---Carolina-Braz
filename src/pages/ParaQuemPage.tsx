import { useEffect, useState } from 'react'
import { Footer, SuedeTexture, WHATSAPP_URL } from '../components/SiteChrome'

type AudienceCategory = 'Pacientes e Planejamento' | 'Famílias' | 'Saúde e Instituições'
type FilterOption = 'Todos' | AudienceCategory

type AudienceItem = {
  num: string
  label: string
  category: AudienceCategory
}

const AUDIENCE_ITEMS: AudienceItem[] = [
  { num: '01', label: 'Pessoas com perfil planejador', category: 'Pacientes e Planejamento' },
  { num: '02', label: 'Pessoas idosas', category: 'Pacientes e Planejamento' },
  { num: '03', label: 'Pessoas com demência', category: 'Pacientes e Planejamento' },
  {
    num: '04',
    label: 'Pessoas com deficiência intelectual',
    category: 'Pacientes e Planejamento',
  },
  {
    num: '05',
    label: 'Pessoas com histórico de internação psiquiátrica',
    category: 'Pacientes e Planejamento',
  },
  {
    num: '06',
    label: 'Pacientes em situação de conflito ou vulnerabilidade',
    category: 'Pacientes e Planejamento',
  },
  { num: '07', label: 'Famílias e redes de apoio e cuidado', category: 'Famílias' },
  { num: '08', label: 'Profissionais de saúde', category: 'Saúde e Instituições' },
  { num: '09', label: 'Estabelecimentos de saúde', category: 'Saúde e Instituições' },
  {
    num: '10',
    label: 'Instituições de Longa Permanência para Pessoas Idosas (ILPI)',
    category: 'Saúde e Instituições',
  },
]

const FILTERS: Array<{ value: FilterOption; label: string }> = [
  { value: 'Todos', label: 'Todos (10)' },
  { value: 'Pacientes e Planejamento', label: 'Pacientes e Planejamento' },
  { value: 'Famílias', label: 'Famílias' },
  { value: 'Saúde e Instituições', label: 'Saúde e Instituições' },
]

const MODALITIES = [
  {
    title: 'PRESENCIAL',
    description: 'Belo Horizonte e Região Metropolitana',
  },
  {
    title: 'DOMICILIAR',
    description: 'Em casa ou condições próprias para pessoas hospitalizadas',
  },
  {
    title: 'ON-LINE',
    description: 'Atendimento para todo o Brasil',
  },
]

type ParaQuemPageProps = {
  onNavigate: (to: string) => void
  highContrast: boolean
}

export default function ParaQuemPage({ onNavigate, highContrast }: ParaQuemPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Todos')

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Para quem fazemos a diferença | CBG Advocacia'
  }, [])

  const visibleItems =
    activeFilter === 'Todos'
      ? AUDIENCE_ITEMS
      : AUDIENCE_ITEMS.filter((item) => item.category === activeFilter)

  return (
    <div className="min-h-screen overflow-x-clip bg-[#152114] pt-20 text-white">
      {/* Faixa fina superior institucional */}
      <div className="w-full border-b border-[#152114]/15 bg-[#F5F1E8] px-4 py-1.5 text-center font-body text-[11px] font-medium uppercase tracking-[0.16em] text-[#152114]">
        ATENDIMENTO PRESENCIAL, DOMICILIAR E ON-LINE · CONSULTA MEDIANTE AGENDAMENTO
      </div>

      <main id="conteudo" className="relative bg-[#152114]">
        {/* Topo atmosférico com imagem de fundo da Hero + overlay verde escuro */}
        <section className="relative overflow-hidden">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#152114]/75 via-[#152114]/82 to-[#152114]"
          />
          {!highContrast && <SuedeTexture />}

          <div className="relative z-10 mx-auto max-w-4xl px-4 pb-28 pt-12 text-center">
            <div className="mb-6 flex justify-center">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('/')
                }}
                className="inline-flex min-h-11 items-center gap-1.5 font-body text-xs font-medium tracking-[0.06em] text-[#E8DFCE]/85 transition-colors hover:text-white"
              >
                ← Voltar para a página inicial
              </a>
            </div>

            <div className="inline-flex items-center rounded-full border border-[#E8DFCE]/30 bg-black/25 px-4 py-1.5 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8DFCE] backdrop-blur-sm">
              PÚBLICO ATENDIDO
            </div>

            <h1 className="mt-5 font-display text-3xl font-medium uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              PARA QUEM FAZEMOS A DIFERENÇA
            </h1>

            <p className="mx-auto mt-5 max-w-2xl font-body text-base font-light leading-relaxed text-[#E4E9DD]/90 sm:text-lg">
              Atuamos no assessoramento jurídico, individualizado e acolhedor de:
            </p>
          </div>
        </section>

        {/* Card principal sobreposto em creme/off-white */}
        <section aria-label="Lista de públicos atendidos" className="relative z-10 mx-auto -mt-20 max-w-4xl px-4">
          <div className="rounded-2xl border border-[#1E2A1E]/10 bg-[#F5F1E8] p-6 text-[#152114] shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:p-10">
            {/* Pílulas de filtro */}
            <div
              role="group"
              aria-label="Filtrar públicos atendidos"
              className="mb-6 flex flex-wrap justify-center gap-2 md:justify-start"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.value
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 font-body text-xs font-medium tracking-[0.03em] transition-colors sm:text-sm ${
                      isActive
                        ? 'border-[#152114] bg-[#152114] text-[#F5F1E8]'
                        : 'border-[#1E2A1E]/20 bg-transparent text-[#152114]/80 hover:border-[#71875A] hover:text-[#152114]'
                    }`}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>

            {/* Lista editorial dos 10 públicos */}
            <ol className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {visibleItems.map((item) => (
                <li
                  key={item.num}
                  className="flex items-baseline gap-3.5 border-b border-[#1E2A1E]/12 py-4 transition-colors hover:bg-[#152114]/[0.03]"
                >
                  <span className="shrink-0 font-display text-sm font-bold tracking-[0.04em] text-[#71875A]">
                    {item.num}.
                  </span>
                  <span className="font-body text-[0.98rem] font-normal leading-relaxed text-[#152114] sm:text-base">
                    {item.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Botão pill largo de assinatura + microtexto */}
        <div className="relative z-10 mx-auto mt-8 max-w-2xl px-4 text-center">
          <a
            id="btn-whatsapp-para-quem"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-cta inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F1E8] px-8 py-4 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#152114] ring-4 ring-[#E8DFCE]/15 transition hover:bg-white hover:ring-[#E8DFCE]/25 sm:text-sm"
          >
            AGENDAR CONSULTA JURÍDICA ↗
          </a>
          <p className="mt-3.5 font-body text-xs leading-relaxed text-[#E4E9DD]/80 sm:text-[13px]">
            Consulta jurídica remunerada e individualizada, mediante agendamento prévio.
          </p>
        </div>

        {/* Trio de cards translúcidos na base */}
        <section
          aria-label="Modalidades de atendimento"
          className="relative z-10 mx-auto mb-20 mt-12 grid max-w-3xl grid-cols-1 gap-4 px-4 md:grid-cols-3"
        >
          {MODALITIES.map((modality) => (
            <div
              key={modality.title}
              className="rounded-xl border border-[#E8DFCE]/20 bg-[#E8DFCE]/[0.07] px-5 py-4 text-left"
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#E8DFCE]">
                {modality.title}
              </p>
              <p className="mt-1.5 font-body text-sm font-light leading-relaxed text-[#E4E9DD]/85">
                {modality.description}
              </p>
            </div>
          ))}
        </section>
      </main>

      <Footer currentPath="/para-quem" onNavigate={onNavigate} standalone />
    </div>
  )
}
