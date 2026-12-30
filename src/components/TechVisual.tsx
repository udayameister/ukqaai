import type { JSX, ReactNode } from 'react'
import type { TechVisualKind } from '@/data/technologies'

/**
 * Original line illustrations for each technology area (no stock imagery).
 * Colours follow the theme through Tailwind fill/stroke utilities.
 */
const S = 'stroke-brand' // strong line
const SL = 'stroke-brand/35' // light line
const F = 'fill-brand' // strong fill
const FL = 'fill-brand/12' // light fill
const FS = 'fill-surface' // surface fill

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label} className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="1" width="318" height="198" rx="18" className="fill-surface-2 stroke-line" />
      <g opacity=".5" className={SL} strokeWidth=".6">
        {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={32 * (i + 1)} y1="8" x2={32 * (i + 1)} y2="192" />)}
        {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="8" y1={32 * (i + 1) + 4} x2="312" y2={32 * (i + 1) + 4} />)}
      </g>
      {children}
    </svg>
  )
}

function AI() {
  const layers = [[60, [50, 85, 120, 155]], [130, [40, 75, 110, 145, 170]], [200, [60, 100, 140]], [262, [100]]] as const
  const lines: JSX.Element[] = []
  for (let l = 0; l < layers.length - 1; l++) {
    const [x1, ys1] = layers[l]
    const [x2, ys2] = layers[l + 1]
    ys1.forEach((y1) => ys2.forEach((y2) => lines.push(<line key={`${l}-${y1}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} className={SL} strokeWidth="1" />)))
  }
  return (
    <Frame label="Neural network diagram for artificial intelligence">
      {lines}
      {layers.map(([x, ys], l) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={l === 3 ? 11 : 7} className={`${l === 3 ? F : FS} ${S}`} strokeWidth="2" />))}
      <path d="M268 100h28" className={S} strokeWidth="2" />
      <path d="M290 94l7 6-7 6" className={S} strokeWidth="2" />
    </Frame>
  )
}

function ML() {
  const a = [[70, 140], [86, 120], [98, 150], [110, 132], [78, 160], [124, 150], [92, 105]]
  const b = [[200, 70], [220, 90], [236, 62], [250, 84], [214, 52], [262, 104], [190, 96]]
  return (
    <Frame label="Scatter plot with a decision boundary for machine learning">
      <path d="M40 176V28M40 176h250" className={S} strokeWidth="2" />
      <path d="M60 40c60 30 90 70 110 92s60 40 118 44" className={S} strokeWidth="2.5" strokeDasharray="6 6" />
      {a.map(([x, y]) => <circle key={`a${x}`} cx={x} cy={y} r="6" className={`${FS} ${S}`} strokeWidth="2" />)}
      {b.map(([x, y]) => <rect key={`b${x}`} x={x - 6} y={y - 6} width="12" height="12" rx="2" className={F} />)}
    </Frame>
  )
}

function GenAI() {
  return (
    <Frame label="Document being drafted with generative AI">
      <rect x="60" y="34" width="150" height="134" rx="10" className={`${FS} ${S}`} strokeWidth="2" />
      {[56, 76, 96, 116].map((y, i) => <rect key={y} x="76" y={y} width={[110, 96, 118, 70][i]} height="8" rx="4" className={i < 3 ? 'fill-brand/35' : F} />)}
      <rect x="150" y="113" width="3" height="14" className={F} />
      <path d="M244 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" className={F} />
      <path d="M262 118l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" className="fill-brand/60" />
      <path d="M226 150l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" className="fill-brand/40" />
    </Frame>
  )
}

function LLM() {
  const tokens = [48, 92, 136, 180, 224]
  return (
    <Frame label="Tokens and attention links in a large language model">
      <rect x="40" y="30" width="150" height="34" rx="12" className={`${FS} ${S}`} strokeWidth="2" />
      <rect x="130" y="72" width="150" height="34" rx="12" className={F} />
      <rect x="56" y="43" width="90" height="8" rx="4" className="fill-brand/35" />
      <rect x="146" y="85" width="100" height="8" rx="4" className="fill-surface" />
      {tokens.map((x) => <rect key={x} x={x} y="146" width="40" height="26" rx="6" className={`${FL} ${S}`} strokeWidth="1.5" />)}
      <path d="M68 146c10-30 120-30 132 0M112 146c10-22 80-22 92 0M156 146c6-14 46-14 52 0" className={S} strokeWidth="1.5" />
    </Frame>
  )
}

function Agents() {
  const tools = [[70, 60], [250, 60], [70, 150], [250, 150]]
  return (
    <Frame label="AI agent connected to tools">
      {tools.map(([x, y]) => <line key={`l${x}${y}`} x1="160" y1="105" x2={x} y2={y} className={SL} strokeWidth="2" strokeDasharray="5 5" />)}
      {tools.map(([x, y], i) => (
        <g key={`t${x}${y}`}>
          <rect x={x - 26} y={y - 18} width="52" height="36" rx="10" className={`${FS} ${S}`} strokeWidth="2" />
          {i === 0 && <><circle cx={x - 3} cy={y - 2} r="7" className={S} strokeWidth="2" /><path d={`M${x + 2} ${y + 3}l7 7`} className={S} strokeWidth="2" /></>}
          {i === 1 && <><ellipse cx={x} cy={y - 7} rx="11" ry="4" className={S} strokeWidth="2" /><path d={`M${x - 11} ${y - 7}v13c0 2 5 4 11 4s11-2 11-4v-13`} className={S} strokeWidth="2" /></>}
          {i === 2 && <><rect x={x - 12} y={y - 10} width="24" height="20" rx="3" className={S} strokeWidth="2" /><path d={`M${x - 7} ${y - 3}h14M${x - 7} ${y + 3}h9`} className={S} strokeWidth="2" /></>}
          {i === 3 && <path d={`M${x - 9} ${y}l6 6 12-12`} className={S} strokeWidth="2.5" />}
        </g>
      ))}
      <circle cx="160" cy="105" r="30" className={F} />
      <rect x="146" y="94" width="28" height="20" rx="6" className="fill-surface" />
      <circle cx="154" cy="104" r="3" className={F} /><circle cx="166" cy="104" r="3" className={F} />
      <path d="M160 75v-8" className={S} strokeWidth="2" /><circle cx="160" cy="64" r="3" className={F} />
    </Frame>
  )
}

function Software() {
  return (
    <Frame label="Code editor and deployment pipeline for software engineering">
      <rect x="34" y="28" width="168" height="112" rx="10" className={`${FS} ${S}`} strokeWidth="2" />
      <path d="M34 50h168" className={S} strokeWidth="2" />
      {[44, 54, 64].map((x) => <circle key={x} cx={x} cy="39" r="3" className="fill-brand/50" />)}
      <path d="M58 74l-12 12 12 12M178 74l12 12-12 12" className={S} strokeWidth="2.5" />
      {[[70, 70, 70], [80, 86, 84], [80, 102, 56], [70, 118, 90]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="7" rx="3.5" className="fill-brand/35" />)}
      {[[226, 46], [226, 96], [226, 146]].map(([x, y], i) => (
        <g key={y}>
          <rect x={x} y={y - 14} width="66" height="28" rx="8" className={i === 2 ? F : `${FL} ${S}`} strokeWidth="1.5" />
          <rect x={x + 12} y={y - 3} width="42" height="6" rx="3" className={i === 2 ? 'fill-surface' : 'fill-brand/50'} />
        </g>
      ))}
      <path d="M259 60v22M259 110v22" className={S} strokeWidth="2" />
      <path d="M202 140c14 0 18 6 24 6" className={S} strokeWidth="2" />
    </Frame>
  )
}

function Scientific() {
  const wave = Array.from({ length: 60 }, (_, i) => {
    const x = 36 + i * 2.6
    const y = 100 - Math.sin(i / 5) * 30 * Math.exp(-i / 70)
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')
  const nodes = [[226, 54], [276, 78], [254, 128], [208, 116], [262, 168], [214, 168]]
  const edges = [[0, 1], [0, 3], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]]
  return (
    <Frame label="Signal curve and graph network for scientific computing">
      <path d="M36 156h150M36 156V40" className={SL} strokeWidth="1.5" />
      <path d={wave} className={S} strokeWidth="2.5" />
      {edges.map(([a, b]) => <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className={S} strokeWidth="2" />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 2 ? 10 : 7} className={i === 2 ? F : `${FS} ${S}`} strokeWidth="2" />)}
    </Frame>
  )
}

function IoT() {
  const devices = [[60, 150], [160, 160], [260, 150]]
  return (
    <Frame label="Connected devices sending data to the cloud">
      <path d="M128 70a22 22 0 0 1 40-12 18 18 0 0 1 26 18 16 16 0 0 1-4 32h-66a20 20 0 0 1 4-38z" className={`${FS} ${S}`} strokeWidth="2" />
      {devices.map(([x, y]) => (
        <g key={x}>
          <line x1={x} y1={y - 18} x2="160" y2="110" className={SL} strokeWidth="2" strokeDasharray="4 6" />
          <rect x={x - 18} y={y - 18} width="36" height="36" rx="6" className={F} />
          <rect x={x - 9} y={y - 9} width="18" height="18" rx="3" className="fill-surface" />
          {[-12, 0, 12].map((d) => <path key={d} d={`M${x + d} ${y - 18}v-6M${x + d} ${y + 18}v6`} className={S} strokeWidth="2" />)}
        </g>
      ))}
      <path d="M240 46a20 20 0 0 1 28 0M246 54a11 11 0 0 1 16 0" className={S} strokeWidth="2.5" />
      <circle cx="254" cy="62" r="3" className={F} />
    </Frame>
  )
}

const visuals: Record<TechVisualKind, () => JSX.Element> = { ai: AI, ml: ML, genai: GenAI, llm: LLM, agents: Agents, software: Software, scientific: Scientific, iot: IoT }

export function TechVisual({ kind, className = '' }: { kind: TechVisualKind; className?: string }) {
  const V = visuals[kind]
  return <div className={className}><V /></div>
}
