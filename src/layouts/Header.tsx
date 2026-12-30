import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/Logo'
import { Icon } from '@/components/Icon'
import { ThemeToggle } from '@/components/ThemeToggle'
import { ButtonLink, Badge } from '@/components/ui'
import { mainNav, menuData, type MenuKey } from '@/data/navigation'
import { productStatusLabels } from '@/data/products'
import { statusLabels } from '@/data/services'
import { site } from '@/config/site'
import { mapsLink } from '@/components/OfficeMap'

const { technologies, solutions, products, services } = menuData

const isActivePath = (pathname: string, to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`))

function MenuLink({ to, icon, title, text, badge }: { to: string; icon: Parameters<typeof Icon>[0]['name']; title: string; text?: string; badge?: string }) {
  return (
    <Link to={to} className="group flex gap-3 rounded-xl p-3 transition hover:bg-surface-2">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"><Icon name={icon} className="h-[18px] w-[18px]" /></span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-sm font-semibold text-fg group-hover:text-brand">{title}{badge && <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[0.65rem] font-semibold text-amber-800 dark:text-amber-300">{badge}</span>}</span>
        {text && <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">{text}</span>}
      </span>
    </Link>
  )
}

function MegaMenu({ menu }: { menu: MenuKey }) {
  if (menu === 'technology') {
    return (
      <div className="grid gap-6 p-5 lg:grid-cols-[1fr_260px]">
        <ul className="grid gap-1 sm:grid-cols-2">
          {technologies.map((t) => (
            <li key={t.slug}><MenuLink to={`/technology/${t.slug}`} icon={t.icon} title={t.title} text={t.summary} /></li>
          ))}
        </ul>
        <div className="flex flex-col justify-between rounded-xl bg-surface-2 p-5">
          <div>
            <p className="eyebrow">Technology</p>
            <p className="mt-3 text-sm text-muted">Eight technology areas behind our products, research and client solutions.</p>
          </div>
          <Link to="/technology" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">Technology overview <Icon name="arrowRight" className="h-4 w-4" /></Link>
        </div>
      </div>
    )
  }
  if (menu === 'products') {
    return (
      <div className="p-4">
        <ul className="grid gap-1">
          {products.map((p) => (
            <li key={p.id}><MenuLink to={`/products/${p.id}`} icon={p.icon} title={p.name} text={p.tagline} badge={p.status !== 'live' ? productStatusLabels[p.status] : undefined} /></li>
          ))}
        </ul>
        <Link to="/products" className="mt-2 flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-sm font-semibold text-fg hover:text-brand">All products <Icon name="arrowRight" className="h-4 w-4" /></Link>
      </div>
    )
  }
  return (
    <div className="grid gap-6 p-5 md:grid-cols-2">
      <div>
        <p className="eyebrow px-3">By industry</p>
        <ul className="mt-2 grid gap-1">
          {solutions.map((s) => <li key={s.slug}><MenuLink to={`/solutions/${s.slug}`} icon={s.icon} title={s.short} /></li>)}
        </ul>
      </div>
      <div>
        <p className="eyebrow px-3">By service</p>
        <ul className="mt-2 grid gap-1">
          {services.map((s) => <li key={s.slug}><MenuLink to={`/services/${s.slug}`} icon={s.icon} title={s.shortTitle} badge={s.status !== 'available' ? statusLabels[s.status] : undefined} /></li>)}
        </ul>
        <Link to="/solutions" className="mt-2 flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-sm font-semibold text-fg hover:text-brand">All solutions <Icon name="arrowRight" className="h-4 w-4" /></Link>
      </div>
    </div>
  )
}

const menuWidth: Record<MenuKey, string> = { technology: 'w-[min(94vw,880px)]', products: 'w-[min(92vw,420px)]', solutions: 'w-[min(94vw,720px)]' }

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const navRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => { setMobileOpen(false); setOpenMenu(null) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenMenu(null); setMobileOpen(false) } }
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  useEffect(() => { document.body.style.overflow = mobileOpen ? 'hidden' : '' }, [mobileOpen])

  const hoverOpen = (m: MenuKey) => { window.clearTimeout(closeTimer.current); setOpenMenu(m) }
  const hoverClose = () => { closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160) }

  return (
    <header className={`sticky top-0 z-50 border-b bg-bg/95 backdrop-blur-xl transition-shadow ${scrolled || mobileOpen ? 'border-line shadow-[0_6px_24px_-18px_rgb(11_27_63/0.35)]' : 'border-line'}`}>
      <div className="bg-[var(--bar-bg)] text-[var(--bar-fg)]">
        <div className="container-x flex h-8 items-center justify-between gap-4 text-xs">
          <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-1.5 font-medium hover:text-white">
            <Icon name="mail" className="h-3.5 w-3.5 text-[var(--bar-icon)]" />{site.contact.email}
          </a>
          <div className="flex items-center gap-5">
            <Link to="/careers/engineering-internship" className="hidden items-center gap-1.5 font-medium hover:text-white sm:inline-flex">
              <Icon name="graduation" className="h-3.5 w-3.5 text-[var(--bar-icon)]" />Internships open
            </Link>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 hover:text-white md:inline-flex">
              <Icon name="mapPin" className="h-3.5 w-3.5 text-[var(--bar-icon)]" />Panruti, Tamil Nadu, India<span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="min-w-0 rounded-lg" aria-label="UKQAAI Technologies home">
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden items-center xl:flex">
          {mainNav.map((item) =>
            item.menu ? (
              <div key={item.to} className="relative" onMouseEnter={() => hoverOpen(item.menu!)} onMouseLeave={hoverClose}>
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition hover:text-brand ${isActivePath(pathname, item.to) ? 'text-brand' : 'text-fg'}`}
                  aria-expanded={openMenu === item.menu}
                  aria-controls={`menu-${item.menu}`}
                  onClick={() => setOpenMenu((o) => (o === item.menu ? null : item.menu!))}
                >
                  {item.label}
                  <ChevronDown className={`h-4 w-4 transition ${openMenu === item.menu ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {openMenu === item.menu && (
                  <div id={`menu-${item.menu}`} className={`absolute left-1/2 top-full z-50 pt-3 ${menuWidth[item.menu]} ${item.menu === 'technology' ? '-translate-x-[38%]' : '-translate-x-1/2'}`}>
                    <div className="card overflow-hidden shadow-2xl shadow-[rgb(11_27_63/0.18)]">
                      <MegaMenu menu={item.menu} />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-medium transition hover:text-brand ${isActive ? 'text-brand' : 'text-fg'}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <span className="hidden sm:block"><ButtonLink to="/contact" icon={null}>Start a Project</ButtonLink></span>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu />}
    </header>
  )
}

function MobileMenu() {
  const [section, setSection] = useState<MenuKey | null>(null)
  const sub: Record<MenuKey, { to: string; label: string; badge?: string }[]> = {
    technology: [{ to: '/technology', label: 'Technology overview' }, ...technologies.map((t) => ({ to: `/technology/${t.slug}`, label: t.title }))],
    products: [{ to: '/products', label: 'All products' }, ...products.map((p) => ({ to: `/products/${p.id}`, label: p.name, badge: p.status !== 'live' ? productStatusLabels[p.status] : undefined }))],
    solutions: [{ to: '/solutions', label: 'All solutions' }, ...solutions.map((s) => ({ to: `/solutions/${s.slug}`, label: s.short })), ...services.map((s) => ({ to: `/services/${s.slug}`, label: s.shortTitle }))],
  }
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-104px)] overflow-y-auto border-t border-line bg-bg xl:hidden">
      <div className="container-x py-4">
        <ul>
          {mainNav.map((n) => (
            <li key={n.to} className="border-b border-line">
              {n.menu ? (
                <>
                  <button type="button" aria-expanded={section === n.menu} onClick={() => setSection((s) => (s === n.menu ? null : n.menu!))} className="flex w-full items-center justify-between px-1 py-4 text-left font-display text-lg font-semibold">
                    {n.label}<ChevronDown className={`h-5 w-5 transition ${section === n.menu ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  {section === n.menu && (
                    <ul className="pb-3">
                      {sub[n.menu].map((l) => (
                        <li key={l.to}>
                          <Link to={l.to} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-muted hover:bg-surface-2 hover:text-fg">
                            {l.label}{l.badge && <Badge tone="amber">{l.badge}</Badge>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <NavLink to={n.to} end={n.to === '/'} className="block px-1 py-4 font-display text-lg font-semibold">{n.label}</NavLink>
              )}
            </li>
          ))}
        </ul>
        <ButtonLink to="/contact" className="mt-6 w-full">Start a Project</ButtonLink>
      </div>
    </nav>
  )
}
