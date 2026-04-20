import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Route } from 'next'
import type { Json } from '@/lib/supabase/database.types'

type Run = {
  id: string
  status: 'pending' | 'running' | 'succeeded' | 'failed'
  model: string
  latency_ms: number | null
  token_usage: Json | null
  created_at: string
  prompt_version_id: string
  test_case_id: string | null
}

const statusLabel: Record<Run['status'], string> = {
  pending: 'PENDING', running: 'RUNNING', succeeded: 'OK', failed: 'FAIL',
}
const statusClass: Record<Run['status'], string> = {
  pending: 'text-muted-foreground',
  running: 'text-accent',
  succeeded: 'text-foreground',
  failed: 'text-destructive',
}

function getTotal(usage: Json | null): string | number {
  if (usage && typeof usage === 'object' && !Array.isArray(usage) && 'total' in usage) {
    return usage.total as number
  }
  return '-'
}

export function RunCard({ run, index, href }: { run: Run; index: number; href: string }) {
  const id = '#' + String(index).padStart(3, '0')
  const total = getTotal(run.token_usage)
  return (
    <Link href={href as Route}
      className="block border border-border rounded-md p-4 hover:border-accent transition-colors">
      <div className="flex items-center justify-between">
        <span className="font-mono text-caption">{id}</span>
        <span className={cn('font-mono text-caption uppercase', statusClass[run.status])}>{statusLabel[run.status]}</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-caption text-muted-foreground">
        <span>{run.model}</span>
        <span>{run.latency_ms != null ? `${run.latency_ms}ms` : '-'}</span>
        <span>{total} tok</span>
      </div>
    </Link>
  )
}
