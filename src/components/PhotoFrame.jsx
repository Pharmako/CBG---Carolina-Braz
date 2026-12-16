import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

/**
 * Moldura retangular arquitetônica com borda dupla fina em Reseda (#71875A/50).
 * Geometria sóbria e rigorosa — sem arcos e sem ornamentos.
 */
export default function PhotoFrame({
  photo,
  offset = 'right',
  aspect = 'aspect-[4/5]',
  tone = 'dark', // 'dark' (sobre #152114) | 'light' (sobre #F7F5F0)
  priority = false,
  revealOnScroll = true,
  className = '',
}) {
  const rootRef = useRef(null)
  const [src, setSrc] = useState(photo.src)

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelector('[data-frame-img]'),
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )

      if (revealOnScroll) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 84%', once: true } })
        tl.fromTo(
          root.querySelector('[data-frame-mask]'),
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' },
        ).fromTo(
          root.querySelectorAll('[data-frame-wire]'),
          { autoAlpha: 0, scale: 0.98 },
          { autoAlpha: 1, scale: 1, duration: 0.95, ease: 'power3.out', stagger: 0.1 },
          '-=0.55',
        )
      }
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh, { once: true })
    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [revealOnScroll])

  const outerBorder = tone === 'dark' ? 'border-reseda/50' : 'border-reseda/55'
  const innerBorder = tone === 'dark' ? 'border-reseda/35' : 'border-ink/15'
  const shift = offset === 'right' ? 'translate-x-3 translate-y-3' : '-translate-x-3 translate-y-3'

  return (
    <div ref={rootRef} className={`relative ${className}`} data-frame>
      {/* Fio arquitetônico externo deslocado */}
      <div
        data-frame-wire
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border ${outerBorder} ${shift}`}
      />

      {/* Moldura interna dupla */}
      <div
        data-frame-wire
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1.5 border ${innerBorder}`}
      />

      {/* Fotografia retangular */}
      <div
        data-frame-mask
        className={`relative w-full overflow-hidden bg-forest-card shadow-[0_24px_56px_-22px_rgba(0,0,0,0.55)] ${aspect}`}
      >
        <img
          data-frame-img
          src={src}
          alt={photo.alt}
          onError={() => src !== photo.fallback && setSrc(photo.fallback)}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          width="900"
          height="1125"
          className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover object-top"
        />
      </div>
    </div>
  )
}
