import { getExecution } from '@/lib/db/executions'
import { listExecutionsByVersion } from '@/lib/db/executions'
import { listTestCases } from '@/lib/db/test-cases'
import { listFeedbackByExecution } from '@/lib/db/feedback'
import { RunViewer } from '@/components/feature/run-viewer'
import { ScoreForm } from '@/components/feature/score-form'
import { Separator } from '@/components/ui/separator'

export default async function RunDetailPage({ params }: { params: { id: string; runId: string } }) {
  const run = await getExecution(params.runId)
  const testCases = await listTestCases(params.id)
  const testCase = testCases.find(tc => tc.id === run.test_case_id) ?? null

  // run의 인덱스 — 같은 version의 run 리스트에서 역순으로 번호 매김
  const allForVersion = await listExecutionsByVersion(run.prompt_version_id)
  const reversed = [...allForVersion].reverse()
  const index = reversed.findIndex(r => r.id === run.id) + 1

  const feedback = await listFeedbackByExecution(run.id)

  return (
    <div className="space-y-10 max-w-3xl">
      <RunViewer run={run as any} testCase={testCase as any} index={index} />
      <Separator />
      <ScoreForm promptId={params.id} executionId={run.id} />
      {feedback.length > 0 && (
        <section className="space-y-2">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground">previous feedback</p>
          <ul className="space-y-2">
            {feedback.map(f => (
              <li key={f.id} className="border border-border rounded-md p-3">
                <div className="font-mono text-caption text-muted-foreground">
                  overall: {f.overall_score ?? '-'} · acc {f.score_accuracy ?? '-'} / fmt {f.score_format ?? '-'} / use {f.score_usefulness ?? '-'}
                </div>
                {f.comment && <p className="text-sm mt-2">{f.comment}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
