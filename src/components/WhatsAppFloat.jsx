import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '../lib/content'

/** Botão flutuante discreto do WhatsApp no canto inferior direito. */
export default function WhatsAppFloat() {
  return (
    <a
      id="btn-whatsapp-float"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta jurídica pelo WhatsApp"
      className="whatsapp-cta fixed bottom-5 right-5 z-[55] flex size-14 items-center justify-center rounded-full border border-sage/30 bg-reseda text-white shadow-[0_12px_32px_-10px_rgba(0,0,0,0.65)] transition-[transform,background-color] duration-300 hover:scale-105 hover:bg-reseda-dark sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" />
    </a>
  )
}
