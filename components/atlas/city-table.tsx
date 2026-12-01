'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { POLLUTANT_LABEL, type CityAir } from '@/lib/aqi'
import { CITY_BY_SLUG } from '@/lib/cities'
import { UI, type Bilingual } from '@/lib/i18n'
import { AqiChip, CategoryBadge } from '../aqi-badge'
import { Sparkline } from '../sparkline'
import { useLang } from '../language-provider'

type SortKey = 'name' | 'aqi' | 'pm2_5' | 'pm10'

export function CityTable({ data }: { data: CityAir[] }) {
  const { lang, t } = useLang()
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'aqi', dir: 'asc' })

  const name = (slug: string) => (lang === 'ta' ? CITY_BY_SLUG[slug].ta : CITY_BY_SLUG[slug].name)

  const rows = useMemo(() => {
    const value = (d: CityAir): number | string => {
      if (sort.key === 'name') return name(d.slug)
      if (sort.key === 'aqi') return d.aqi ?? Number.POSITIVE_INFINITY
      return d.concentrations[sort.key] ?? Number.POSITIVE_INFINITY
    }
    return [...data].sort((a, b) => {
      const va = value(a)
      const vb = value(b)
      const cmp = typeof va === 'string' ? va.localeCompare(vb as string, lang) : va - (vb as number)
      return sort.dir === 'asc' ? cmp : -cmp
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, sort, lang])

  const toggle = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))

  const SortHeader = ({ k, label, className }: { k: SortKey; label: Bilingual | string; className?: string }) => {
    const active = sort.key === k
    const Icon = active ? (sort.dir === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
    return (
      <th
        scope="col"
        aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
        className={className}
      >
        <button
          type="button"
          onClick={() => toggle(k)}
          className="inline-flex items-center gap-1 rounded px-1 py-0.5 font-medium hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {typeof label === 'string' ? label : t(label)}
          <Icon className="size-3.5" aria-hidden="true" />
        </button>
      </th>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-[720px] text-sm">
        <caption className="sr-only">
          {t(UI.rankingTitle)}. {t(UI.rankingHint)}
        </caption>
        <thead className="border-b bg-muted/60 text-left text-muted-foreground">
          <tr>
            <th scope="col" className="w-10 px-4 py-3 font-medium">
              {t(UI.rank)}
            </th>
            <SortHeader k="name" label={UI.city} className="px-3 py-3" />
            <SortHeader k="aqi" label={UI.aqi} className="px-3 py-3" />
            <SortHeader k="pm2_5" label="PM2.5" className="px-3 py-3 text-right" />
            <SortHeader k="pm10" label="PM10" className="px-3 py-3 text-right" />
            <th scope="col" className="px-3 py-3 font-medium">
              {t(UI.dominant)}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {t(UI.trend24)}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((d, i) => (
            <tr key={d.slug} className="border-b last:border-0 hover:bg-muted/40">
              <td className="px-4 py-3 tabular-nums text-muted-foreground">{i + 1}</td>
              <th scope="row" className="px-3 py-3 text-left font-medium">
                <Link href={`/city/${d.slug}`} className="hover:text-primary hover:underline underline-offset-4">
                  {name(d.slug)}
                </Link>
              </th>
              <td className="px-3 py-3">
                <span className="flex items-center gap-2">
                  <AqiChip aqi={d.aqi} />
                  <CategoryBadge aqi={d.aqi} />
                </span>
              </td>
              <td className="px-3 py-3 text-right tabular-nums">{d.concentrations.pm2_5?.toFixed(1) ?? '–'}</td>
              <td className="px-3 py-3 text-right tabular-nums">{d.concentrations.pm10?.toFixed(1) ?? '–'}</td>
              <td className="px-3 py-3">{POLLUTANT_LABEL[d.dominant]}</td>
              <td className="px-4 py-3">
                <Sparkline points={d.past24} label={`${name(d.slug)} ${t(UI.trend24)}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t px-4 py-2 text-xs text-muted-foreground">PM2.5, PM10: µg/m³</p>
    </div>
  )
}
