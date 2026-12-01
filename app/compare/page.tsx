import type { Metadata } from 'next'
import { CompareView } from '@/components/compare/compare-view'
import { getAllCityAir } from '@/lib/air-quality'
import { CITY_BY_SLUG } from '@/lib/cities'

export const metadata: Metadata = {
  title: 'Compare cities — Vaayu TN',
  description: 'Compare current air quality and 3-day forecasts for up to 4 Tamil Nadu cities.',
}

const DEFAULT = ['chennai', 'coimbatore', 'madurai', 'thoothukudi']

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ cities?: string }> }) {
  const { cities } = await searchParams
  const requested = cities?.split(',').filter((s) => CITY_BY_SLUG[s]).slice(0, 4)
  const data = await getAllCityAir()
  return <CompareView data={data} initial={requested?.length ? requested : DEFAULT} />
}
