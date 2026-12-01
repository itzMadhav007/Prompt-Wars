import type { Metadata } from 'next'
import { AboutView } from '@/components/about-view'

export const metadata: Metadata = {
  title: 'About the data — Vaayu TN',
  description: 'Data sources, limitations and future scope of the Vaayu TN air quality atlas.',
}

export default function AboutPage() {
  return <AboutView />
}
