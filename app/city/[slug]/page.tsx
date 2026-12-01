import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CityView } from '@/components/city/city-view'
import { getCityAir } from '@/lib/air-quality'
import { CITIES, CITY_BY_SLUG } from '@/lib/cities'
import { AtlasError } from '@/components/atlas-error'

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const city = CITY_BY_SLUG[slug]
  if (!city) return {}
  return {
    title: `${city.name} air quality — Vaayu TN`,
    description: `Live AQI, pollutant levels, 3-day forecast and health guidance for ${city.name}, Tamil Nadu.`,
  }
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const city = CITY_BY_SLUG[slug]
  if (!city) notFound()
  const air = await getCityAir(slug)
  if (!air) return <AtlasError />
  return <CityView city={city} air={air} />
}
