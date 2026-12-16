import { ArrowUpRight } from 'lucide-react'
import { PHOTOS, WHATSAPP_URL } from '../lib/content'
import PhotoFrame from './PhotoFrame'
import Button from './Button'
import RevealTitle from './RevealTitle'

/** Seção Prevenção / Split-Screen (Fundo #F7F5F0 — 45% foto esquerda, 55% texto direita). */
export default function SplitEditorial() {
  return (
    <section id="orientacao" className="bg-ivory py-24 text-ink lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[45fr_55fr] lg:gap-16 lg:px-12">
        {/* Esquerda — 45%: Foto retangular estruturada com fio fino */}
        <div className="mx-auto w-full max-w-[380px] lg:max-w-[440px]">
          <PhotoFrame photo={PHOTOS.signing} tone="light" offset="right" aspect="aspect-[5/6]" />
        </div>

        {/* Direita — 55% */}
        <div className="max-w-2xl">
          <p className="eyebrow mb-4 text-reseda">Orientação e Prevenção</p>

          <RevealTitle
            text="A orientação jurídica não precisa começar com um conflito."
            className="heading-caps text-3xl text-ink lg:text-4xl"
          />

          <div className="my-6 h-px w-14 bg-reseda" aria-hidden="true" />

          <p data-reveal className="font-body text-[1.05rem] font-normal leading-[1.8] text-dim">
            Conhecer seus direitos, compreender as alternativas legais e planejar suas escolhas são formas de cuidar
            de você, da sua família e do seu patrimônio.
          </p>

          {/* Box de Destaque */}
          <aside
            data-reveal
            className="my-6 rounded-r border-l-4 border-reseda bg-sage/40 p-5"
          >
            <p className="font-display text-base font-bold text-ink">
              Recebeu uma negativa do plano de saúde?
            </p>
            <p className="mt-2 font-body text-[0.96rem] leading-relaxed text-ink/80">
              Teve a cobertura de um exame, medicamento, internação ou tratamento negada? A consulta jurídica permite
              avaliar as alternativas e definir os próximos passos com segurança.
            </p>
          </aside>

          <div data-reveal className="mt-2">
            <Button
              id="btn-whatsapp-split"
              href={WHATSAPP_URL}
              variant="dark"
              className="whatsapp-cta w-full px-6! py-3.5! sm:w-auto"
            >
              Conversar Sobre o Meu Caso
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
