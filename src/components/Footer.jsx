import { NAV_LINKS } from '../lib/content'
import Logo from './Logo'

/** Rodapé institucional OAB (Fundo #152114 com filete superior fino). */
export default function Footer() {
  return (
    <footer data-dark className="border-t border-reseda/20 bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-reseda/15 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <Logo href="#topo" imgClassName="h-8 w-auto object-contain opacity-80" />

          <nav aria-label="Seções do site">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex min-h-10 items-center font-body text-sm text-sage/75 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-2 pt-7 text-center font-body text-xs leading-relaxed text-sage/65 lg:text-left">
          <p className="text-sage/85">
            Carolina Braz Gomes Sociedade Individual de Advocacia{' '}
            <span className="mx-1.5 text-reseda/60">|</span> CNPJ: 52.134.717/0001-20{' '}
            <span className="mx-1.5 text-reseda/60">|</span> OAB/MG 121.523
          </p>
          <p>
            Este site possui caráter meramente informativo, em conformidade com o Código de Ética e Disciplina e o
            Provimento 205/2021 da OAB.
          </p>
        </div>
      </div>
    </footer>
  )
}
