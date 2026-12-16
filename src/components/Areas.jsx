import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AREAS, PHOTOS, WHATSAPP_URL } from '../lib/content'
import Button from './Button'
import RevealTitle from './RevealTitle'

const ACCENTS = {
  sage: {
    topRule: 'border-t-sage/75',
    badge: 'text-sage',
    bullet: 'bg-sage',
  },
  reseda: {
    topRule: 'border-t-reseda',
    badge: 'text-sage',
    bullet: 'bg-reseda',
  },
  lavender: {
    topRule: 'border-t-lavender/80',
    badge: 'text-lavender',
    bullet: 'bg-lavender',
  },
}

function AreaPhoto({ photo }) {
  const [src, setSrc] = useState(photo.src)
  return (
    <div className="border border-reseda/30 p-1.5">
      <div className="aspect-[16/10] w-full overflow-hidden bg-forest">
        <img
          src={src}
          alt={photo.alt}
          onError={() => src !== photo.fallback && setSrc(photo.fallback)}
          loading="lazy"
          decoding="async"
          width="800"
          height="500"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

/** Áreas de Atuação (Fundo #1C2B1B — 3 colunas editoriais com fotos retangulares emolduradas). */
export default function Areas() {
  return (
    <section id="areas" data-dark className="border-t border-reseda/20 bg-forest-areas py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Cabeçalho centralizado */}
        <div className="mx-auto max-w-2xl text-center">
          <RevealTitle
            text="Áreas de Atuação"
            className="heading-caps text-3xl text-white sm:text-4xl"
          />
          <p data-reveal className="mt-4 font-body text-base font-light leading-relaxed text-sage/80 sm:text-lg">
            Atuação especializada e estratégica para pacientes e familiares
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-reseda" aria-hidden="true" />
        </div>

        {/* 3 Colunas Editoriais */}
        <ul className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {AREAS.map((area) => {
            const accent = ACCENTS[area.accent] ?? ACCENTS.reseda
            return (
              <li
                key={area.id}
                data-reveal
                className={`group flex flex-col border border-reseda/25 border-t-2 bg-forest-card/70 p-6 transition-[transform,border-color,background-color] duration-400 hover:-translate-y-1 hover:border-reseda/55 hover:bg-forest-card ${accent.topRule}`}
              >
                <AreaPhoto photo={PHOTOS[area.photo]} />

                <div className="mt-6 flex items-center gap-3">
                  <span className={`font-display text-xs font-bold tracking-[0.2em] ${accent.badge}`}>
                    {area.num}
                  </span>
                  <span className="h-px flex-1 bg-reseda/30" aria-hidden="true" />
                </div>

                <h3 className="heading-caps mt-4 text-base tracking-[0.06em] text-white sm:text-[1.05rem]">
                  {area.title}
                </h3>

                <ul className="mt-6 flex-1 space-y-3 border-t border-reseda/20 pt-5">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-body text-[0.94rem] font-light leading-relaxed text-sage/85"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[0.58em] size-1.5 shrink-0 ${accent.bullet}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>

        <div data-reveal className="mt-14 flex justify-center">
          <Button
            id="btn-whatsapp-areas"
            href={WHATSAPP_URL}
            variant="primary"
            className="whatsapp-cta w-full sm:w-auto"
          >
            Agendar Consulta Jurídica
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Button>
        </div>
      </div>
    </section>
  )
}
