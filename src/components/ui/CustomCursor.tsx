'use client'

import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only enable on devices with a pointer (no touch)
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const hide = () => setVisible(false)
    const show = () => setVisible(true)

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseenter', show)

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseenter', show)
    }
  }, [visible])

  if (!visible) return null

  return (
    <>
      {/* Dot */}
      <div
        className="pointer-events-none fixed z-[9999] w-2 h-2 rounded-full bg-accent mix-blend-difference transition-transform duration-75"
        style={{ left: pos.x - 4, top: pos.y - 4 }}
      />
      {/* Ring */}
      <div
        className="pointer-events-none fixed z-[9998] w-8 h-8 rounded-full border border-accent/40 mix-blend-difference transition-all duration-200 ease-out"
        style={{ left: pos.x - 16, top: pos.y - 16 }}
      />
    </>
  )
}
