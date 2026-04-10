'use client'

import { useEffect, useState } from 'react'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFading(true), 1200)
    const remove = setTimeout(() => setVisible(false), 1800)
    return () => {
      clearTimeout(timer)
      clearTimeout(remove)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-bg transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <span className="font-display text-5xl font-extrabold gradient-text">NI</span>
          <div className="absolute -inset-4 rounded-full border border-accent/20 animate-ping opacity-30" />
        </div>
        <div className="w-24 h-0.5 bg-border/30 rounded-full overflow-hidden">
          <div className="h-full bg-accent rounded-full animate-loader-bar" />
        </div>
      </div>
    </div>
  )
}
