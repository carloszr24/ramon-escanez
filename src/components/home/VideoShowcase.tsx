'use client'

import { whatsappHref } from '@/lib/contact'

const VIDEOS = [
  { id: 'oportunidad-1', label: 'Chalet con piscina en Miraflores de la Sierra' },
  { id: 'oportunidad-2', label: 'Chalet con piscina en Granada' },
]

const message = encodeURIComponent('Hola Ramón, he visto los vídeos en su web y me gustaría más información.')

function pauseOthers(current: HTMLVideoElement) {
  document.querySelectorAll('video').forEach((video) => {
    if (video !== current) video.pause()
  })
}

export function VideoShowcase() {
  return (
    <section className="py-20 md:py-24 px-6 md:px-10 text-center">
      <h2 className="mb-12 font-display text-[26px] md:text-[40px] leading-tight font-extrabold">
        Nuevas <span className="text-brand-burgundy">oportunidades</span>
      </h2>
      <div className="mx-auto grid max-w-3xl grid-cols-1 justify-items-center gap-8 sm:grid-cols-2">
        {VIDEOS.map((video) => (
          <video
            key={video.id}
            controls
            playsInline
            preload="none"
            poster={`/videos/${video.id}.jpg`}
            aria-label={video.label}
            onPlay={(event) => pauseOthers(event.currentTarget)}
            className="aspect-[9/16] w-full max-w-[22rem] rounded-xl bg-black object-contain shadow-lg"
          >
            <source src={`/videos/${video.id}.mp4`} type="video/mp4" />
          </video>
        ))}
      </div>
      <a
        href={`${whatsappHref}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold mt-12"
      >
        Escríbeme por WhatsApp
      </a>
    </section>
  )
}
