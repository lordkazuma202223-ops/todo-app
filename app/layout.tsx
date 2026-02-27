'use client'

import Link from 'next/link'
import { useState } from 'react'

type Settings = {
  theme: 'light' | 'dark'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [theme, setTheme] = useState<Settings['theme']>('light')

  return (
    <html lang="en" className={theme === 'dark' ? 'dark' : ''}>
      <body className={theme === 'dark' ? 'dark' : ''}>
        {children}
      </body>
    </html>
  )
}
