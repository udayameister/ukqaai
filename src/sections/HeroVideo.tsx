import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { useMotionAllowed, whenIdle } from '@/hooks/useMotion'

const SRC = '/media/ukqaai-promo.mp4'
const POSTER = '/media/ukqaai-promo-poster.jpg'

/**
 * Silent 30-second company video in the home hero.
 * Loads only after the page is idle, plays muted on a loop, never autoplays for
 * visitors who prefer reduced motion, and always has a play/pause button (WCAG 2.2.2).
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const motionOk = useMotionAllowed()
  const [playing, setPlaying] = useState(false)
  const [src, setSrc] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (!motionOk) return
    return whenIdle(() => setSrc(SRC))
  }, [motionOk])

  useEffect(() => {
    const v = ref.current
    if (!v || !src) return
    v.play().catch(() => setPlaying(false))
  }, [src])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (!src) { setSrc(SRC); return }
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-[28px] border border-line bg-[#050a1c] shadow-2xl shadow-black/25 ring-1 ring-white/5">
        <video
          ref={ref}
          className="block aspect-square w-full"
          src={src}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="none"
          width={720}
          height={720}
          aria-describedby="hero-video-desc"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause company video' : 'Play company video'}
        className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/65"
      >
        <Icon name={playing ? 'pause' : 'playSolid'} className="h-5 w-5" />
      </button>
      <figcaption id="hero-video-desc" className="sr-only">
        Silent 30-second video about UKQAAI Technologies: our logo and tagline “Quantum and AI solution for everything”;
        Engineering Intelligence, Empowering Innovation; eight domains — AI and machine learning, software and SaaS, EdTech platforms,
        research computing, training and FDPs, HR for faculty, IoT and embedded, and quantum R&amp;D; our platforms AcadexMatch (live)
        and TheSchoolTeacher (coming soon); 16+ years in higher education, AI and research; Udyam registered MSME, Government of India;
        contact www.ukqaai.com, info@ukqaai.com, Panruti, Tamil Nadu, India.
      </figcaption>
    </figure>
  )
}
