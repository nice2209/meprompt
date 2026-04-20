'use client'
import { cn } from '@/lib/utils'

type Version = {
  id: string
  version_number: number
  model: string
  created_at: string
  changelog: string | null
}

export function VersionHistory({
  versions, selectedId, onSelect,
}: { versions: Version[]; selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div className="space-y-2">
      <p className="font-mono text-eyebrow uppercase text-muted-foreground">versions</p>
      <ul className="space-y-1">
        {versions.map(v => {
          const active = v.id === selectedId
          return (
            <li key={v.id}>
              <button
                onClick={() => onSelect(v.id)}
                className={cn(
                  'w-full text-left rounded-md border p-3 transition-colors',
                  active ? 'border-accent bg-secondary' : 'border-border hover:border-accent/50'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm">v{v.version_number}</span>
                  <span className="font-mono text-caption text-muted-foreground">{v.model}</span>
                </div>
                {v.changelog && <p className="text-caption text-muted-foreground mt-1 line-clamp-2">{v.changelog}</p>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
