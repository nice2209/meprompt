import { listVersions } from '@/lib/db/versions'
import { listTestCases } from '@/lib/db/test-cases'
import { createClient } from '@/lib/supabase/server'
import { RunTrigger } from '@/components/feature/run-trigger'
import { RunCard } from '@/components/feature/run-card'
import type { Json } from '@/lib/supabase/database.types'

type Execution = {
  id: string
  status: 'pending' | 'running' | 'succeeded' | 'failed'
  model: string
  latency_ms: number | null
  token_usage: Json | null
  created_at: string
  prompt_version_id: string
  test_case_id: string | null
}

export default async function RunsPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const [versions, testCases] = await Promise.all([
    listVersions(params.id),
    listTestCases(params.id),
  ])
  const versionIds = versions.map(v => v.id)
  const runsResult = versionIds.length
    ? await supabase.from('executions').select('*').in('prompt_version_id', versionIds).order('created_at', { ascending: false })
    : { data: [] as Execution[] }
  const runs = (runsResult.data ?? []) as Execution[]

  return (
    <div className="space-y-6">
      <RunTrigger versions={versions} testCases={testCases} />
      <section className="space-y-3">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">run history</p>
        {runs.length === 0 ? (
          <p className="text-muted-foreground">아직 실행 이력이 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {runs.map((r, i) => (
              <RunCard key={r.id} run={r} index={runs.length - i}
                href={`/prompts/${params.id}/runs/${r.id}`} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
