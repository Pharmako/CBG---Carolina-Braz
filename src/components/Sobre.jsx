import { ArrowUpRight } from 'lucide-react'
import { PHOTOS, WHATSAPP_URL } from '../lib/content'
import PhotoFrame from './PhotoFrame'
import Button from './Button'
import RevealTitle from './RevealTitle'

/** Sobre Carolina Braz (Fundo #F7F5F0 — Grid 2 colunas com divisória fina). */
export default function Sobre() {
  return (
    <section id="sobre" className="bg-ivory text-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="h-px bg-ink/10" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28">
        {/* Esquerda — Retrato em moldura retangular arquitetônica */}
        <div className="mx-auto w-full max-w-[360px] lg:max-w-[420px]">
          <PhotoFrame photo={PHOTOS.sobre} tone="light" offset="left" aspect="aspect-[4/5]" />
        </div>

        {/* Direita — Biografia institucional */}
        <div className="max-w-xl">
          <p className="eyebrow mb-4 leading-relaxed text-reseda">
            OAB/MG 121.523 • Advocacia de Alta Sensibilidade
          </p>

          <RevealTitle
            text="Sobre Carolina Braz"
            className="heading-caps text-3xl text-ink lg:text-4xl"
          />

          <div className="my-6 h-px w-14 bg-reseda" aria-hidden="true" />

          <div className="space-y-5 font-body text-[1.03rem] font-normal leading-[1.82] text-dim">
            <p data-reveal>
              À frente da CBG Advocacia, a Dra. Carolina Braz Gomes conduz um atendimento jurídico individualizado,
              pautado pela escuta qualificada, pelo rigor técnico e pelo respeito ao momento vivido por cada paciente
              e família.
            </p>
            <p data-reveal className="text-ink/85">
              Com atuação dedicada ao Direito do Paciente, Direito da Saúde e Direito das Famílias e Sucessões, seu
              trabalho une orientação preventiva, planejamento seguro e condução estratégica — seja diante de
              negativas assistenciais ou na estruturação de decisões de cuidado e patrimônio.
            </p>
          </div>

          <div data-reveal className="mt-9">
            <Button
              id="btn-whatsapp-sobre"
              href={WHATSAPP_URL}
              variant="dark"
              className="whatsapp-cta w-full sm:w-auto"
            >
              Falar com a Dra. Carolina
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
