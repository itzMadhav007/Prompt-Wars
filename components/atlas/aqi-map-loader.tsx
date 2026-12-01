'use client'

import dynamic from 'next/dynamic'

export const AqiMapLoader = dynamic(() => import('./aqi-map'), {
  ssr: false,
  loading: () => <div className="h-[420px] animate-pulse rounded-xl border bg-muted md:h-[540px]" />,
})
