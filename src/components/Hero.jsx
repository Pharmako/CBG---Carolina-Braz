import { useEffect, useRef } from 'react'
import { ArrowUpRight, ShieldPlus, Users } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { WHATSAPP_URL } from '../lib/content'

export default function Hero() {
  const ref = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-hero-item]')
      const mask = el.querySelector('[data-frame-mask]')
      const wire = el.querySelector('[data-frame-wire]')

      if (prefersReducedMotion()) {
        gsap.set([items, wire], { autoAlpha: 1 })
        if (mask) gsap.set(mask, { clipPath: 'none' })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 })
      tl.fromTo(items, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 })
        .fromTo(
          mask,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' },
          0.12,
        )
        .fromTo(wire, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 1 }, 0.7)

      // Micro-interação magnética sutil no CTA principal
      const btn = ctaRef.current
      if (btn && !window.matchMedia('(pointer: coarse)').matches) {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.55, ease: 'power3.out' })
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.55, ease: 'power3.out' })
        const onMove = (e) => {
          const r = btn.getBoundingClientRect()
          xTo((e.clientX - (r.left + r.width / 2)) * 0.1)
          yTo((e.clientY - (r.top + r.height / 2)) * 0.2)
        }
        const onEnter = () => gsap.to(btn, { scale: 1.02, duration: 0.4, ease: 'power3.out' })
        const onLeave = () => {
          xTo(0)
          yTo(0)
          gsap.to(btn, { scale: 1, duration: 0.75, ease: 'elastic.out(1, 0.5)' })
        }
        btn.addEventListener('pointermove', onMove)
        btn.addEventListener('pointerenter', onEnter)
        btn.addEventListener('pointerleave', onLeave)
        return () => {
          btn.removeEventListener('pointermove', onMove)
          btn.removeEventListener('pointerenter', onEnter)
          btn.removeEventListener('pointerleave', onLeave)
        }
      }
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="topo"
      data-dark
      style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[#101A0F] bg-cover bg-center bg-no-repeat"
    >
      {/* Degradê suave apenas na extrema esquerda para leitura sem esconder a árvore do centro-direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101A0F]/60 via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-32 lg:grid-cols-12 lg:px-12">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-7">
          <p
            data-hero-item
            className="font-body text-xs uppercase tracking-[0.2em] text-[#E4E9DD]/80"
          >
            CBG ADVOCACIA • SOCIEDADE INDIVIDUAL DE ADVOCACIA • OAB/MG 121.523
          </p>

          <h1
            data-hero-item
            className="mt-4 font-display text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
          >
            Sua saúde. Seus direitos.
            <span className="mt-1 block text-[#E4E9DD]">Suas decisões.</span>
          </h1>

          <p
            data-hero-item
            className="mt-5 max-w-2xl font-body text-base leading-relaxed text-[#E4E9DD]/90 lg:text-lg"
          >
            Advocacia de Alta Sensibilidade • Atendimento jurídico especializado e individualizado em Direito do
            Paciente, Direito da Saúde e Direito das Famílias e Sucessões.
          </p>

          {/* Dois cards compactos lado a lado */}
          <div
            data-hero-item
            className="mt-8 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <a
              href="#areas"
              className="group flex items-center gap-3 rounded-sm border border-[#71875A]/45 bg-[#162315]/85 p-4 backdrop-blur-sm transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[#E4E9DD]/60 hover:bg-[#162315]"
            >
              <ShieldPlus size={20} strokeWidth={1.4} className="shrink-0 text-[#E4E9DD]" aria-hidden="true" />
              <span className="font-display text-sm font-medium leading-snug text-white">
                Direito do Paciente e da Saúde
              </span>
            </a>

            <a
              href="#areas"
              className="group flex items-center gap-3 rounded-sm border border-[#DCD4E5]/40 bg-[#162315]/85 p-4 backdrop-blur-sm transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[#DCD4E5]/75 hover:bg-[#162315]"
            >
              <Users size={20} strokeWidth={1.4} className="shrink-0 text-[#DCD4E5]" aria-hidden="true" />
              <span className="font-display text-sm font-medium leading-snug text-white">
                Direito das Famílias e Sucessões
              </span>
            </a>
          </div>

          {/* Botão CTA Principal */}
          <div data-hero-item className="mt-8">
            <a
              ref={ctaRef}
              id="btn-whatsapp-hero"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-btn="primary"
              className="whatsapp-cta group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-sm bg-[#71875A] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-xl transition hover:bg-[#5E724A]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 -translate-x-[101%] bg-[#5E724A] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              />
              <span className="relative flex items-center gap-3">
                AGENDAR CONSULTA JURÍDICA
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#E4E9DD]/70">
              Atendimento presencial em Belo Horizonte e on-line. Consulta remunerada e individualizada, mediante
              agendamento prévio.
            </p>
          </div>
        </div>

        {/* Coluna Direita — Moldura retangular arquitetônica */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative aspect-[3/4] w-full max-w-[400px]">
            <div
              data-frame-wire
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 translate-x-2.5 translate-y-2.5 border border-[#71875A]/55"
            />
            <div data-frame-mask className="relative h-full w-full bg-[#162315]/70">
              <img
                src="/images/carolina-hero.jpg"
                alt="Dra. Carolina Braz Gomes"
                loading="eager"
                fetchPriority="high"
                className="relative h-full w-full border border-[#E4E9DD]/25 object-cover object-top shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
