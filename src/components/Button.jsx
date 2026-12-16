import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Botão institucional CBG — micro-interação magnética sutil + camada deslizante interna.
 */
const VARIANTS = {
  primary: {
    base: 'bg-reseda text-white font-bold shadow-md shadow-black/20',
    layer: 'bg-reseda-dark',
  },
  dark: {
    base: 'border border-forest bg-forest text-white font-bold',
    layer: 'bg-forest-hover',
  },
  'outline-light': {
    base: 'border border-reseda/70 bg-transparent text-white font-bold hover:border-sage',
    layer: 'bg-reseda/25',
  },
  'outline-dark': {
    base: 'border border-forest bg-transparent text-forest font-bold hover:text-white transition-colors duration-500',
    layer: 'bg-forest',
  },
}

export default function Button({
  href,
  type = 'button',
  variant = 'primary',
  external = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })

      const onMove = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.1)
        yTo((e.clientY - (r.top + r.height / 2)) * 0.2)
      }
      const onEnter = () => gsap.to(el, { scale: 1.02, duration: 0.4, ease: 'power3.out' })
      const onLeave = () => {
        xTo(0)
        yTo(0)
        gsap.to(el, { scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' })
      }

      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointerleave', onLeave)
      return () => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerenter', onEnter)
        el.removeEventListener('pointerleave', onLeave)
      }
    }, el)

    return () => ctx.revert()
  }, [])

  const v = VARIANTS[variant] ?? VARIANTS.primary
  const classes = `group relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded px-8 py-4 text-center font-body text-xs uppercase leading-snug tracking-wider will-change-transform ${v.base} ${className}`

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 -translate-x-[101%] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${v.layer}`}
      />
      <span className="relative flex items-center gap-2 transition-transform duration-150 group-active:scale-[0.98]">
        {children}
      </span>
    </>
  )

  if (href) {
    const ext = external && /^https?:/.test(href)
    return (
      <a
        ref={ref}
        href={href}
        data-btn={variant}
        className={classes}
        {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  }

  return (
    <button ref={ref} type={type} data-btn={variant} className={classes} {...rest}>
      {inner}
    </button>
  )
}
