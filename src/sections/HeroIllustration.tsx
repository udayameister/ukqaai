import { LogoMark } from '@/components/Logo'
import { Icon, type IconName } from '@/components/Icon'

/**
 * Original blue technical illustration for the home hero: the UKQAAI mark at the centre of a
 * network that links the three business pillars. Decorative — the same content is in the page text.
 */
const pillars: { icon: IconName; title: string; text: string; pos: string }[] = [
  { icon: 'brain', title: 'AI & Software Engineering', text: 'ML · LLMs · AI agents · SaaS', pos: 'left-0 top-[8%]' },
  { icon: 'microscope', title: 'Research & Scientific Innovation', text: 'GNNs · medical imaging · PINNs', pos: 'right-0 top-[46%] lg:-right-4' },
  { icon: 'graduation', title: 'EdTech & Digital Platforms', text: 'AcadexMatch · TheSchoolTeacher', pos: 'left-[4%] bottom-[6%]' },
]

const nodes = [
  [70, 80], [140, 40], [250, 60], [340, 30], [420, 90], [470, 190], [430, 300], [470, 400], [360, 450], [250, 470], [140, 430], [60, 350], [40, 230], [120, 170], [380, 160], [360, 360], [150, 320],
]
const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 0], [0, 13], [13, 2], [2, 14], [14, 4], [14, 5], [6, 15], [15, 8], [15, 9], [10, 16], [16, 11], [16, 13], [13, 12]]

export function HeroIllustration() {
  return (
    <div aria-hidden="true">
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[540px]">
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity=".14" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="250" cy="250" r="240" fill="url(#hero-glow)" />
        {[90, 150, 210].map((r) => <circle key={r} cx="250" cy="250" r={r} className="stroke-brand/20" strokeWidth="1.2" strokeDasharray={r === 150 ? '4 8' : undefined} />)}
        {links.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="stroke-brand/25" strokeWidth="1.2" />)}
        {nodes.map(([x, y], i) => <line key={`c${i}`} x1="250" y1="250" x2={x} y2={y} className="stroke-brand/10" strokeWidth="1" />)}
        {nodes.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r={i % 4 === 0 ? 6 : 4} className={i % 4 === 0 ? 'fill-brand' : 'fill-surface stroke-brand'} strokeWidth="1.6" />)}
        <circle cx="250" cy="250" r="62" className="fill-surface stroke-brand/30" strokeWidth="1.5" />
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <LogoMark className="h-20 w-20" />
      </div>
      {pillars.map((p) => (
        <div key={p.title} className={`card absolute hidden max-w-[15rem] sm:flex items-center gap-3 p-3 pr-4 ${p.pos}`}>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white"><Icon name={p.icon} className="h-5 w-5" /></span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight text-fg">{p.title}</span>
            <span className="mt-0.5 block text-xs text-muted">{p.text}</span>
          </span>
        </div>
      ))}
    </div>
    <div className="mt-4 grid gap-3 sm:hidden">
      {pillars.map((p) => (
        <div key={p.title} className="card flex items-center gap-3 p-3 pr-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white"><Icon name={p.icon} className="h-5 w-5" /></span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight text-fg">{p.title}</span>
            <span className="mt-0.5 block text-xs text-muted">{p.text}</span>
          </span>
        </div>
      ))}
    </div>
    </div>
  )
}
