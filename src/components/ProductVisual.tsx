import { Icon } from '@/components/Icon'
import type { Product } from '@/data/products'

/** Product logo badge (initials) — used until official product logos are supplied. */
export function ProductBadge({ product, className = 'h-12 w-12 text-base' }: { product: Product; className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-brand font-display font-bold tracking-tight text-white ${className}`} aria-hidden="true">
      {product.monogram}
    </span>
  )
}

/**
 * Original concept illustration of a product (not a screenshot of its interface).
 * Shows the idea — people and institutions being matched — with abstract shapes only.
 */
export function ProductVisual({ product }: { product: Product }) {
  const isAcad = product.id === 'acadexmatch'
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 p-6 sm:p-8">
      <svg viewBox="0 0 480 300" className="h-auto w-full" fill="none" role="img" aria-label={`Concept illustration of ${product.name}`}>
        {/* browser frame */}
        <rect x="10" y="10" width="460" height="280" rx="16" className="fill-surface stroke-line" strokeWidth="1.5" />
        <path d="M10 44h460" className="stroke-line" strokeWidth="1.5" />
        {[30, 44, 58].map((x) => <circle key={x} cx={x} cy="27" r="4" className="fill-brand/25" />)}
        <rect x="180" y="19" width="200" height="16" rx="8" className="fill-surface-2" />
        {/* search bar */}
        <rect x="34" y="62" width="300" height="30" rx="15" className="fill-surface-2 stroke-brand/30" strokeWidth="1.2" />
        <circle cx="52" cy="77" r="6" className="stroke-brand" strokeWidth="2" /><path d="M56.5 81.5l5 5" className="stroke-brand" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="73" width="140" height="8" rx="4" className="fill-brand/20" />
        <rect x="346" y="62" width="100" height="30" rx="15" className="fill-brand" />
        <rect x="370" y="73" width="52" height="8" rx="4" className="fill-surface" />
        {/* left: candidate/teacher profile cards */}
        {[110, 162, 214].map((y, i) => (
          <g key={y}>
            <rect x="34" y={y} width="200" height="42" rx="10" className={`${i === 0 ? 'stroke-brand' : 'stroke-line'} fill-surface`} strokeWidth="1.5" />
            <circle cx="56" cy={y + 21} r="11" className="fill-brand/20" />
            <rect x="76" y={y + 12} width={[110, 90, 120][i]} height="7" rx="3.5" className="fill-brand/40" />
            <rect x="76" y={y + 24} width={[70, 96, 60][i]} height="6" rx="3" className="fill-brand/15" />
          </g>
        ))}
        {/* match link */}
        <path d="M234 131c40 0 40 30 86 30" className="stroke-brand" strokeWidth="2" strokeDasharray="5 5" />
        {/* right: institution / school card with match ring */}
        <rect x="320" y="110" width="126" height="146" rx="12" className="fill-surface stroke-brand/40" strokeWidth="1.5" />
        <circle cx="383" cy="160" r="30" className="stroke-brand/15" strokeWidth="8" />
        <path d="M383 130a30 30 0 1 1-28.5 39.3" className="stroke-brand" strokeWidth="8" strokeLinecap="round" />
        <rect x="343" y="206" width="80" height="8" rx="4" className="fill-brand/40" />
        <rect x="353" y="222" width="60" height="7" rx="3.5" className="fill-brand/15" />
      </svg>
      <div className="pointer-events-none absolute bottom-6 right-6 hidden items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-fg shadow sm:flex sm:bottom-8 sm:right-8">
        <Icon name={isAcad ? 'graduation' : 'school'} className="h-4 w-4 text-brand" />
        {isAcad ? 'Faculty ↔ Institutions' : 'Teachers ↔ Schools'}
      </div>
      <figcaption className="mt-3 pr-0 text-xs text-muted sm:pr-44">Concept illustration — visit the platform to see the live product.</figcaption>
    </figure>
  )
}
