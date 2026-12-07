import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { useMotionAllowed, whenIdle } from '@/hooks/useMotion'

/** Two colour versions of the same video: navy for the dark theme, maroon for the light theme. */
const VARIANTS = {
  dark: { src: '/media/ukqaai-promo.mp4', poster: '/media/ukqaai-promo-poster.jpg' },
  light: { src: '/media/ukqaai-promo-light.mp4', poster: '/media/ukqaai-promo-light-poster.jpg' },
} as const
type Theme = keyof typeof VARIANTS

const currentTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

/**
 * Silent 30-second company video in the home hero, matched to the site theme.
 * Both posters are in the prerendered HTML and CSS shows the right one, so there is no colour flash.
 * The video file loads only after the page is idle, plays muted on a loop, never autoplays for
 * visitors who prefer reduced motion, and always has a play/pause button (WCAG 2.2.2).
 */
export function HeroVideo() {
  const refs = { dark: useRef<HTMLVideoElement>(null), light: useRef<HTMLVideoElement>(null) }
  const motionOk = useMotionAllowed()
  const [theme, setTheme] = useState<Theme>('dark')
  const [active, setActive] = useState(false) // video requested (autoplay or play button)
  const [paused, setPaused] = useState(false) // user pressed pause
  const [playing, setPlaying] = useState(false)

  // Follow theme switches.
  useEffect(() => {
    setTheme(currentTheme())
    const mo = new MutationObserver(() => setTheme(currentTheme()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])

  // Start after the page is idle (not for reduced-motion visitors).
  useEffect(() => {
    if (!motionOk) return
    return whenIdle(() => setActive(true))
  }, [motionOk])

  // Play the visible version, pause the hidden one, keeping the position in sync.
  useEffect(() => {
    if (!active) return
    const show = refs[theme].current
    const hide = refs[theme === 'dark' ? 'light' : 'dark'].current
    if (!show) return
    if (!show.src) show.src = VARIANTS[theme].src
    if (hide && !hide.paused) {
      const t = hide.currentTime
      hide.pause()
      const seek = () => { try { show.currentTime = t } catch { /* not seekable yet */ } }
      if (show.readyState >= 1) seek(); else show.addEventListener('loadedmetadata', seek, { once: true })
    }
    if (!paused) show.play().catch(() => setPlaying(false))
    else show.pause()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, theme, paused])

  const toggle = () => {
    if (!active) { setActive(true); setPaused(false); return }
    if (playing) { setPaused(true); return }
    setPaused(false)
    refs[theme].current?.play().catch(() => {})
  }

  const video = (v: Theme, cls: string) => (
    <video
      ref={refs[v]}
      className={`aspect-square w-full ${cls}`}
      poster={VARIANTS[v].poster}
      muted
      loop
      playsInline
      preload="none"
      width={720}
      height={720}
      aria-describedby="hero-video-desc"
      onPlay={() => setPlaying(true)}
      onPause={() => v === theme && setPlaying(false)}
    />
  )

  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-2xl shadow-black/15 ring-1 ring-black/5 dark:bg-[#050a1c] dark:ring-white/5">
        {video('light', 'block dark:hidden')}
        {video('dark', 'hidden dark:block')}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause company video' : 'Play company video'}
        className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#5a1027]/80 text-white backdrop-blur transition hover:bg-[#5a1027] dark:bg-black/45 dark:hover:bg-black/65"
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
