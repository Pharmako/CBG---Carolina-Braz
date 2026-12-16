import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { TRIAGE_FORM_URL, WHATSAPP_URL } from '../lib/content'
import Button from './Button'
import RevealTitle from './RevealTitle'

/** Contato (Fundo #152114 — sem formulário de inputs; conversão direta WhatsApp + triagem). */
export default function Contato() {
  return (
    <section id="contato" data-dark className="forest-depth border-t border-reseda/20 py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-12">
        {/* Esquerda — WhatsApp direto */}
        <div className="max-w-lg">
          <p className="eyebrow mb-4 text-reseda">Agendamento</p>

          <RevealTitle
            text="Entre em Contato"
            className="heading-caps text-3xl text-white sm:text-4xl"
          />

          <div className="my-6 h-px w-14 bg-reseda" aria-hidden="true" />

          <p data-reveal className="font-body text-[1.03rem] font-light leading-[1.82] text-sage/85">
            Atendimento presencial em Belo Horizonte e on-line para todo o Brasil. Consulta remunerada e
            individualizada, mediante agendamento prévio.
          </p>

          <div data-reveal className="mt-8">
            <Button
              id="btn-whatsapp-footer"
              href={WHATSAPP_URL}
              variant="primary"
              className="whatsapp-cta w-full sm:w-auto"
            >
              <MessageCircle size={16} strokeWidth={2} />
              Falar no WhatsApp
            </Button>
          </div>
        </div>

        {/* Direita — Card destacado de triagem */}
        <div
          data-reveal
          className="rounded border border-reseda/40 bg-forest-card/60 p-6 sm:p-8"
        >
          <h3 className="font-display text-xl font-medium text-white">
            Já possui a documentação do caso?
          </h3>
          <p className="mt-3 font-body text-[0.96rem] font-light leading-relaxed text-sage/80">
            Caso prefira adiantar as informações e o envio de documentos, acesse a solicitação de agendamento.
          </p>
          <div className="mt-7">
            <Button
              id="btn-triagem"
              href={TRIAGE_FORM_URL}
              variant="outline-light"
              className="w-full px-6! py-3.5! sm:w-auto"
            >
              Preencher Formulário de Agendamento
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
