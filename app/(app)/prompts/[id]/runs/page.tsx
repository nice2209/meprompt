import { listVersions } from '@/lib/db/versions'
import { listTestCases } from '@/lib/db/test-cases'
import { createClient } from '@/lib/supabase/server'
import { RunTrigger } from '@/components/feature/run-trigger'
import { RunCard } from '@/components/feature/run-card'

export default async function RunsPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const [versions, testCases] = await Promise.all([
    listVersions(params.id),
    listTestCases(params.id),
  ])
  const versionIds = versions.map(v => v.id)
  const runsResult = versionIds.length
    ? await supabase.from('executions').select('*').in('prompt_version_id', versionIds).order('created_at', { ascending: false })
    : { data: [] as any[] }
  const runs = runsResult.data ?? []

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
              <RunCard key={r.id} run={r as any} index={runs.length - i}
                href={`/prompts/${params.id}/runs/${r.id}`} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
