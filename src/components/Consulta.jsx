import { STEPS } from '../lib/content'
import RevealTitle from './RevealTitle'

/** Consulta Jurídica Individualizada (Fundo #F7F5F0 — 4 cards estruturados com borda superior Reseda). */
export default function Consulta() {
  return (
    <section id="como-funciona" className="bg-ivory py-24 text-ink lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 text-reseda">Atendimento</p>
          <RevealTitle
            text="Consulta Jurídica Individualizada"
            className="heading-caps text-2xl text-ink sm:text-3xl lg:text-4xl"
          />
          <div className="mx-auto mt-6 h-px w-16 bg-reseda" aria-hidden="true" />
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li
              key={s.n}
              data-reveal
              className="flex flex-col border border-ink/10 border-t-4 border-t-reseda bg-white p-7 shadow-[0_8px_24px_rgba(21,33,20,0.04)] transition-[transform,box-shadow] duration-400 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(21,33,20,0.08)]"
            >
              <span className="font-display text-3xl font-bold leading-none text-reseda">
                {s.n}.
              </span>
              <h3 className="mt-5 font-display text-lg font-medium leading-snug text-ink">
                {s.title}
              </h3>
              <div className="my-4 h-px w-8 bg-reseda/35" aria-hidden="true" />
              <p className="font-body text-[0.94rem] font-normal leading-relaxed text-dim">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
