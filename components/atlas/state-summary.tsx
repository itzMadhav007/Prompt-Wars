'use client'

import Link from 'next/link'
import { getCategory, type CityAir } from '@/lib/aqi'
import { CITY_BY_SLUG } from '@/lib/cities'
import { formatUpdated, UI } from '@/lib/i18n'
import { CategoryBadge } from '../aqi-badge'
import { useLang } from '../language-provider'

export function StateSummary({ data }: { data: CityAir[] }) {
  const { lang, t } = useLang()
  const valid = data.filter((d) => d.aqi != null)
  const avg = Math.round(valid.reduce((s, d) => s + (d.aqi ?? 0), 0) / Math.max(valid.length, 1))
  const sorted = [...valid].sort((a, b) => (a.aqi ?? 0) - (b.aqi ?? 0))
  const cleanest = sorted[0]
  const worst = sorted[sorted.length - 1]
  const name = (slug: string) => (lang === 'ta' ? CITY_BY_SLUG[slug].ta : CITY_BY_SLUG[slug].name)

  const cards = [
    { label: UI.stateAverage, aqi: avg, title: null as string | null, slug: null as string | null },
    { label: UI.cleanest, aqi: cleanest?.aqi ?? null, title: cleanest ? name(cleanest.slug) : null, slug: cleanest?.slug ?? null },
    { label: UI.mostPolluted, aqi: worst?.aqi ?? null, title: worst ? name(worst.slug) : null, slug: worst?.slug ?? null },
  ]

  return (
    <div className="flex flex-col gap-3">
      <dl className="grid gap-3 sm:grid-cols-3">
        {cards.map((c) => {
          const cat = getCategory(c.aqi)
          const inner = (
            <>
              <dt className="text-sm text-muted-foreground">{t(c.label)}</dt>
              <dd className="mt-2 flex items-end justify-between gap-3">
                <span className="flex flex-col">
                  <span className="text-4xl font-semibold tabular-nums tracking-tight" style={{ color: cat.ink }}>
                    {c.aqi ?? '–'}
                  </span>
                  {c.title && <span className="mt-1 font-medium">{c.title}</span>}
                </span>
                <CategoryBadge aqi={c.aqi} />
              </dd>
            </>
          )
          return c.slug ? (
            <Link
              key={c.label.en}
              href={`/city/${c.slug}`}
              className="rounded-xl border bg-card p-4 transition-colors hover:border-primary/40"
              style={{ borderTop: `4px solid ${cat.color}` }}
            >
              {inner}
            </Link>
          ) : (
            <div key={c.label.en} className="rounded-xl border bg-card p-4" style={{ borderTop: `4px solid ${cat.color}` }}>
              {inner}
            </div>
          )
        })}
      </dl>
      {data[0] && (
        <p className="text-xs text-muted-foreground">
          {t(UI.updated)}: <time dateTime={data[0].time}>{formatUpdated(data[0].time, lang)}</time>
        </p>
      )}
    </div>
  )
}
