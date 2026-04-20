import Link from 'next/link'
import type { Route } from 'next'
import { ArrowUpRight } from 'lucide-react'

type Summary = {
  prompt_id: string | null
  title: string | null
  category: string | null
  updated_at: string | null
  latest_version: number | null
  test_case_count: number | null
  execution_count: number | null
}

export function PromptCard({ prompt, index }: { prompt: Summary; index: number }) {
  const num = String(index).padStart(2, '0')
  return (
    <Link
      href={`/prompts/${prompt.prompt_id}` as Route}
      className="group border border-border rounded-lg p-5 hover:border-accent transition-colors bg-card"
    >
      <div className="flex items-start justify-between">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">{num}</p>
        <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-accent" />
      </div>
      <h3 className="text-h3 mt-4 line-clamp-2">{prompt.title}</h3>
      <div className="mt-4 flex gap-3 font-mono text-caption text-muted-foreground">
        <span>v{prompt.latest_version ?? 0}</span>
        <span>·</span>
        <span>{prompt.test_case_count ?? 0} tests</span>
        <span>·</span>
        <span>{prompt.execution_count ?? 0} runs</span>
      </div>
      {prompt.category && (
        <p className="mt-3 font-mono text-caption uppercase text-muted-foreground">{prompt.category}</p>
      )}
    </Link>
  )
}
