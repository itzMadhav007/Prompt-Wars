'use client'

import Link from 'next/link'
import { UI } from '@/lib/i18n'
import { useLang } from './language-provider'

export function SiteFooter() {
  const { t } = useLang()
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>{t(UI.footer)}</p>
        <p className="text-pretty">
          {t(UI.limitationsShort)}{' '}
          <Link href="/about" className="font-medium text-primary underline underline-offset-4">
            {t(UI.learnMore)}
          </Link>
        </p>
      </div>
    </footer>
  )
}
