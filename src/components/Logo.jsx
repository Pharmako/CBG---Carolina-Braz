import { useState } from 'react'

/**
 * Logotipo oficial (/images/logo-cbg.png) com fallback tipográfico em Ubuntu.
 */
export default function Logo({ className = '', imgClassName = 'h-10 w-auto object-contain', href = '#topo' }) {
  const [failed, setFailed] = useState(false)

  const content = failed ? (
    <span className="flex flex-col leading-none">
      <span className="font-display text-xl font-medium tracking-[0.02em] text-white">
        Carolina<span className="text-reseda">Braz</span>
      </span>
      <span className="mt-1 font-body text-[0.65rem] font-light tracking-[0.12em] text-sage/75">
        advocacia e consultoria jurídica
      </span>
    </span>
  ) : (
    <img
      src="/images/logo-cbg.png"
      alt="Carolina Braz Advocacia"
      onError={() => setFailed(true)}
      className={imgClassName}
    />
  )

  return href ? (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Carolina Braz Advocacia — início"
    >
      {content}
    </a>
  ) : (
    <div className={`inline-flex shrink-0 items-center ${className}`}>{content}</div>
  )
}
