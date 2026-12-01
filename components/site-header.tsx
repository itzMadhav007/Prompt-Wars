'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Languages, Wind } from 'lucide-react'
import { cn } from '@/lib/utils'
import { UI } from '@/lib/i18n'
import { useLang } from './language-provider'

const NAV = [
  { href: '/', label: UI.navAtlas },
  { href: '/compare', label: UI.navCompare },
  { href: '/about', label: UI.navAbout },
]

export function SiteHeader() {
  const { lang, setLang, t } = useLang()
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-[1100] border-b bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label={`${t(UI.brand)} — ${t(UI.tagline)}`}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wind className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight">{t(UI.brand)}</span>
            <span className="text-xs text-muted-foreground">{t(UI.tagline)}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="order-3 w-full sm:order-none sm:w-auto sm:flex-1">
          <ul className="flex gap-1 overflow-x-auto">
            {NAV.map((item) => {
              const active = item.href === '/' ? pathname === '/' || pathname.startsWith('/city') : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                      active ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {t(item.label)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
          aria-label={t(UI.switchLangLabel)}
          className="ml-auto inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm font-medium hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 sm:ml-0"
        >
          <Languages className="size-4" aria-hidden="true" />
          <span lang={lang === 'en' ? 'ta' : 'en'}>{t(UI.switchLang)}</span>
        </button>
      </div>
    </header>
  )
}
