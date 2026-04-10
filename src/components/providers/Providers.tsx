'use client'

import { ThemeProvider } from 'next-themes'
import { ReactNode, useEffect, useState } from 'react'
import '@/i18n'
import i18n from '@/i18n'

export default function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-lang')
    const browser = navigator.language?.startsWith('fr') ? 'fr' : 'en'
    const lang = saved ?? browser
    if (lang !== i18n.language) i18n.changeLanguage(lang)
    setMounted(true)
  }, [])

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="portfolio-theme"
    >
      <div suppressHydrationWarning>
        {mounted ? children : null}
      </div>
    </ThemeProvider>
  )
}
