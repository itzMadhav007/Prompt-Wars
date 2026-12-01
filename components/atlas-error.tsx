'use client'

import { UI } from '@/lib/i18n'
import { useLang } from './language-provider'

export function AtlasError() {
  const { t } = useLang()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p role="alert" className="rounded-xl border bg-card p-4">
        {t(UI.dataError)}
      </p>
    </div>
  )
}
