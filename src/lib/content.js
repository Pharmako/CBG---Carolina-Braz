/* ───────────────────────── CBG ADVOCACIA · CONTEÚDO & LINKS ───────────────────────── */

export const WHATSAPP_NUMBER = '553199086696'

export const DEFAULT_MESSAGE = 'Olá, Dra. Carolina. Gostaria de agendar uma consulta jurídica.'

export const whatsappLink = (message = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

/** Todos os CTAs `.whatsapp-cta` apontam para este link. */
export const WHATSAPP_URL = whatsappLink()

export const TRIAGE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScWQGW9QxtAonBDri5swOLo3WGfffzzmiiBESU5rHUp8_69Dg/viewform?usp=header'

/*
 * FOTOGRAFIAS
 * `src`      → arquivo oficial em /public/images.
 * `fallback` → fotografia editorial provisória (Unsplash) exibida enquanto o arquivo
 *              oficial não for salvo em /public/images.
 */
const u = (id, w = 900, h = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=82`

export const PHOTOS = {
  hero: {
    src: '/images/carolina-hero.jpg',
    fallback: u('photo-1567532939604-b6b5b0db2604', 900, 1125),
    alt: 'Retrato oficial da Dra. Carolina Braz Gomes',
  },
  signing: {
    src: '/images/carolina-assinatura.jpg',
    fallback: u('photo-1450101499163-c8848c66ca85', 900, 1080),
    alt: 'Mãos assinando documento jurídico sobre a pasta do escritório Carolina Braz',
  },
  areaSaude: {
    src: '/images/area-saude.jpg',
    fallback: u('photo-1454165804606-c3d57bc86b40', 800, 520),
    alt: 'Análise técnica de documentos e relatórios jurídicos sobre a mesa',
  },
  areaAutonomia: {
    src: '/images/area-autonomia.jpg',
    fallback: u('photo-1423592707957-3b212afa6733', 800, 520),
    alt: 'Volumes jurídicos, caderno aberto e caneta tinteiro sobre mesa escura',
  },
  areaFamilias: {
    src: '/images/area-familias.jpg',
    fallback: u('photo-1507842217343-583bb7270b66', 800, 520),
    alt: 'Biblioteca jurídica clássica com estantes em madeira',
  },
  sobre: {
    src: '/images/carolina-sobre.jpg',
    fallback: u('photo-1573497019940-1c28c88b4f3e', 900, 1125),
    alt: 'Dra. Carolina Braz Gomes apoiada na mesa do escritório com livros',
  },
}

export const NAV_LINKS = [
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Atendimento', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export const AREAS = [
  {
    id: 'saude',
    num: '01',
    photo: 'areaSaude',
    accent: 'sage',
    title: 'Direito do Paciente e Direito da Saúde',
    items: [
      'Negativas de cobertura assistencial',
      'Autorização de exames e medicamentos de alto custo',
      'Cirurgias e tratamentos de urgência',
      'Revisões contratuais de planos de saúde',
    ],
  },
  {
    id: 'autonomia',
    num: '02',
    photo: 'areaAutonomia',
    accent: 'reseda',
    title: 'Autonomia e Cuidados Preventivos',
    items: [
      'Diretivas antecipadas de vontade (testamento vital)',
      'Procurações para cuidados em saúde',
      'Autocuratela',
      'Tomada de decisão apoiada',
    ],
  },
  {
    id: 'familias',
    num: '03',
    photo: 'areaFamilias',
    accent: 'lavender',
    title: 'Direito das Famílias e Sucessões',
    items: [
      'Planejamento sucessório',
      'Testamentos e codicílios',
      'Inventários e partilhas judiciais ou extrajudiciais',
      'Curatela e prestação de contas',
    ],
  },
]

export const STEPS = [
  {
    n: '01',
    title: 'Escuta qualificada',
    description: 'Acolhimento reservado para compreender sua história e preocupações.',
  },
  {
    n: '02',
    title: 'Análise do contexto e da documentação',
    description: 'Exame de relatórios médicos, negativas ou documentos familiares.',
  },
  {
    n: '03',
    title: 'Orientação sobre direitos e alternativas',
    description: 'Esclarecimento claro sobre o cenário jurídico e caminhos cabíveis.',
  },
  {
    n: '04',
    title: 'Definição dos próximos passos',
    description: 'Planejamento seguro para agir com respaldo e tranquilidade.',
  },
]
