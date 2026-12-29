import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { SuedeTexture, WHATSAPP_URL } from './SiteChrome'

const SHOW_VIDEO_SECTION = false
const VIDEO_ORIENTATION: 'landscape' | 'portrait' = 'landscape'
const VIDEO_SRC = '/video-apresentacao.mp4'
const VIDEO_POSTER = '/capa-video.jpg'
const VIDEO_DURATION_LABEL = '1 MIN · COM ÁUDIO'
const VIDEO_TITLE = 'Apresentação da Dra. Carolina Braz'

export default function VideoIntroSection({ highContrast = false }: { highContrast?: boolean }) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  if (!SHOW_VIDEO_SECTION) {
    return null
  }

  const isPortrait = VIDEO_ORIENTATION === 'portrait'

  const handleActivateVideo = () => {
    setPlaying(true)
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {
        /* Controles nativos permitem reprodução manual caso o navegador bloqueie */
      })
    })
  }

  return (
    <section
      aria-label={VIDEO_TITLE}
      className="relative overflow-hidden border-t border-[#71875A]/20 bg-[#152114] px-6 py-16 text-white lg:px-10 lg:py-20"
    >
      {!highContrast && <SuedeTexture />}

      <div className="relative z-10 mx-auto max-w-4xl">
        <div
          className={`mx-auto overflow-hidden rounded-2xl border border-[#E8DFCE]/20 bg-[#0E160D] shadow-[0_24px_70px_rgba(0,0,0,0.5)] ${
            isPortrait ? 'aspect-[9/16] max-w-sm' : 'aspect-video w-full'
          }`}
        >
          {playing ? (
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              poster={VIDEO_POSTER}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full bg-black object-cover"
            >
              Seu navegador não suporta a reprodução de vídeo.
            </video>
          ) : (
            <button
              type="button"
              onClick={handleActivateVideo}
              aria-label={`Reproduzir vídeo: ${VIDEO_TITLE}`}
              className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#0E160D] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8DFCE]"
            >
              <img
                src={VIDEO_POSTER}
                alt={VIDEO_TITLE}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E160D]/90 via-[#152114]/45 to-[#152114]/30"
              />

              <div className="relative z-10 flex w-full flex-col items-start justify-end self-end p-6 sm:p-8">
                <span className="inline-flex items-center rounded-full border border-[#E8DFCE]/30 bg-black/35 px-3 py-1 font-body text-[11px] font-medium uppercase tracking-[0.16em] text-[#E8DFCE] backdrop-blur-sm">
                  {VIDEO_DURATION_LABEL}
                </span>

                <p className="mt-3 font-display text-xl font-medium leading-snug text-white sm:text-2xl">
                  {VIDEO_TITLE}
                </p>

                <span className="mt-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F1E8] text-[#152114] shadow-xl ring-4 ring-[#E8DFCE]/20 transition-transform duration-300 group-hover:scale-105">
                  <Play size={22} className="ml-0.5 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>
          )}
        </div>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-cta inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F1E8] px-8 py-4 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#152114] ring-4 ring-[#E8DFCE]/15 transition hover:bg-white hover:ring-[#E8DFCE]/25 sm:text-sm"
          >
            AGENDAR CONSULTA JURÍDICA ↗
          </a>
        </div>
      </div>
    </section>
  )
}
