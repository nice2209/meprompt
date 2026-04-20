'use client'
import { useEffect, useState } from 'react'

export function Topbar() {
  const [time, setTime] = useState<string>('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { hour12: false }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="h-14 border-b border-border flex items-center justify-between px-8">
      <div />
      <p className="font-mono text-caption text-muted-foreground">{time} · LOCAL</p>
    </div>
  )
}
