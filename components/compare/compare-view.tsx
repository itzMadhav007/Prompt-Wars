'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { hourOf, POLLUTANT_LABEL, POLLUTANTS, type CityAir } from '@/lib/aqi'
import { CITIES, CITY_BY_SLUG } from '@/lib/cities'
import { formatDay, formatHour, UI } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { AqiChip, CategoryBadge } from '../aqi-badge'
import { useLang } from '../language-provider'

const MAX = 4
const LINE_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

export function CompareView({ data, initial }: { data: CityAir[]; initial: string[] }) {
  const { lang, t } = useLang()
  const router = useRouter()
  const [selected, setSelected] = useState<string[]>(initial)
  const bySlug = Object.fromEntries(data.map((d) => [d.slug, d]))
  const name = (slug: string) => (lang === 'ta' ? CITY_BY_SLUG[slug].ta : CITY_BY_SLUG[slug].name)

  const toggle = (slug: string) => {
    const next = selected.includes(slug) ? selected.filter((s) => s !== slug) : [...selected, slug].slice(0, MAX)
    setSelected(next)
    router.replace(next.length ? `/compare?cities=${next.join(',')}` : '/compare', { scroll: false })
  }

  const chosen = selected.map((s) => bySlug[s]).filter(Boolean)
  const chartData = (chosen[0]?.forecast ?? []).map((p, i) => {
    const row: Record<string, string | number | null> = { time: p.time }
    for (const c of chosen) row[c.slug] = c.forecast[i]?.aqi ?? null
    return row
  })

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t(UI.compareTitle)}</h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{t(UI.compareBody)}</p>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">
          {selected.length}/{MAX} {t(UI.selected)}
          {selected.length >= MAX && <span className="ml-2 text-muted-foreground">· {t(UI.maxReached)}</span>}
        </legend>
        <div className="flex flex-wrap gap-2">
          {CITIES.map((c) => {
            const on = selected.includes(c.slug)
            const disabled = !on && selected.length >= MAX
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={on}
                disabled={disabled}
                onClick={() => toggle(c.slug)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40',
                  on ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
                )}
              >
                {on && <Check className="size-3.5" aria-hidden="true" />}
                {name(c.slug)}
              </button>
            )
          })}
        </div>
      </fieldset>

      {chosen.length === 0 ? (
        <p className="rounded-xl border border-dashed bg-card p-8 text-center text-muted-foreground">{t(UI.compareEmpty)}</p>
      ) : (
        <>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {chosen.map((c, i) => (
              <li key={c.slug} className="flex flex-col gap-3 rounded-xl border bg-card p-4" style={{ borderTop: `4px solid ${LINE_COLORS[i]}` }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{name(c.slug)}</span>
                  <AqiChip aqi={c.aqi} />
                </div>
                <CategoryBadge aqi={c.aqi} className="w-fit" />
                <span className="text-sm text-muted-foreground">
                  {t(UI.dominant)}: <strong className="text-foreground">{POLLUTANT_LABEL[c.dominant]}</strong>
                </span>
                <Link href={`/city/${c.slug}`} className="mt-auto text-sm font-medium text-primary underline underline-offset-4">
                  {t(UI.viewCity)}
                </Link>
              </li>
            ))}
          </ul>

          <figure className="flex flex-col gap-3 rounded-xl border bg-card p-4">
            <figcaption className="font-semibold">{t(UI.forecastCompare)}</figcaption>
            <div className="h-72" aria-hidden="true">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="time"
                    interval={0}
                    tickFormatter={(v: string) => (hourOf(v) === 0 ? formatDay(v, lang) : '')}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                  />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Tooltip
                    labelFormatter={(v) => `${formatDay(String(v), lang)}, ${formatHour(String(v), lang)}`}
                    contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', fontSize: 12 }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {chosen.map((c, i) => (
                    <Line
                      key={c.slug}
                      dataKey={c.slug}
                      name={name(c.slug)}
                      stroke={LINE_COLORS[i]}
                      strokeWidth={2}
                      strokeDasharray={i % 2 ? '5 3' : undefined}
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </figure>

          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full min-w-[520px] text-sm">
              <caption className="sr-only">{t(UI.compareTitle)}</caption>
              <thead className="border-b bg-muted/60 text-left text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t(UI.pollutant)} (µg/m³)
                  </th>
                  {chosen.map((c) => (
                    <th key={c.slug} scope="col" className="px-4 py-3 text-right font-medium">
                      {name(c.slug)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <th scope="row" className="px-4 py-3 text-left font-medium">
                    AQI
                  </th>
                  {chosen.map((c) => (
                    <td key={c.slug} className="px-4 py-3 text-right">
                      <AqiChip aqi={c.aqi} />
                    </td>
                  ))}
                </tr>
                {POLLUTANTS.map((p) => {
                  const values = chosen.map((c) => c.concentrations[p.key] ?? Number.POSITIVE_INFINITY)
                  const lowest = Math.min(...values)
                  return (
                    <tr key={p.key} className="border-b last:border-0">
                      <th scope="row" className="px-4 py-3 text-left font-medium">
                        {p.label} <span className="font-normal text-muted-foreground">· WHO {p.who}</span>
                      </th>
                      {chosen.map((c) => {
                        const v = c.concentrations[p.key]
                        const over = v != null && v > p.who
                        return (
                          <td
                            key={c.slug}
                            className={cn('px-4 py-3 text-right tabular-nums', over && 'font-semibold text-[#9b1c1c]', chosen.length > 1 && v === lowest && 'text-[#1b5e2b]')}
                          >
                            {v?.toFixed(1) ?? '–'}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
