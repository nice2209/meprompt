import Link from 'next/link'
import type { Route } from 'next'
import { listMyPrompts } from '@/lib/db/prompts'
import { Button } from '@/components/ui/button'
import { PromptCard } from '@/components/feature/prompt-card'
import { Plus } from 'lucide-react'

export default async function DashboardPage() {
  const prompts = await listMyPrompts()

  return (
    <div className="space-y-10">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground">01 / dashboard</p>
          <h1 className="text-h1">Your prompts</h1>
          <p className="text-muted-foreground">작성·테스트·비교·개선할 프롬프트 모음</p>
        </div>
        <Button asChild>
          <Link href={"/prompts/new" as Route}><Plus size={16} /> New prompt</Link>
        </Button>
      </div>

      {prompts.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-12 text-center space-y-3">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground">empty</p>
          <p className="text-h3">아직 프롬프트가 없습니다.</p>
          <Button asChild variant="outline"><Link href={"/prompts/new" as Route}>첫 프롬프트 만들기 →</Link></Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {prompts.map((p, i) => (
            <PromptCard key={p.prompt_id!} prompt={p} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
