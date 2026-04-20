'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Route } from 'next'

export function WorkspaceTabs({ promptId }: { promptId: string }) {
  const pathname = usePathname()
  const tabs = [
    { href: `/prompts/${promptId}`, label: 'Workspace' },
    { href: `/prompts/${promptId}/runs`, label: 'Runs' },
    { href: `/prompts/${promptId}/compare`, label: 'Compare' },
  ]
  return (
    <nav className="flex gap-6 border-b border-border">
      {tabs.map(t => {
        const active = pathname === t.href
        return (
          <Link key={t.href} href={t.href as Route}
            className={cn(
              'font-mono text-caption uppercase pb-3 border-b-2 -mb-px',
              active ? 'text-foreground border-accent' : 'text-muted-foreground border-transparent hover:text-foreground'
            )}>
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
