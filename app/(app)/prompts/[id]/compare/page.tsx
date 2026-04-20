import { listVersions } from '@/lib/db/versions'
import { listTestCases } from '@/lib/db/test-cases'
import { latestSucceededExecution } from '@/lib/db/executions'
import { ComparePicker } from '@/components/feature/compare-picker'
import { DiffViewer } from '@/components/feature/diff-viewer'

export default async function ComparePage({
  params, searchParams,
}: {
  params: { id: string }
  searchParams: { left?: string; right?: string; tc?: string }
}) {
  const [versions, testCases] = await Promise.all([
    listVersions(params.id),
    listTestCases(params.id),
  ])
  if (versions.length === 0 || testCases.length === 0) {
    return <p className="text-muted-foreground">비교하려면 버전 2개 이상과 테스트 케이스가 필요합니다.</p>
  }

  const leftId = searchParams.left ?? versions[1]?.id ?? versions[0]!.id
  const rightId = searchParams.right ?? versions[0]!.id
  const tcId = searchParams.tc ?? testCases[0]!.id

  const [leftRun, rightRun] = await Promise.all([
    latestSucceededExecution(leftId, tcId),
    latestSucceededExecution(rightId, tcId),
  ])

  return (
    <div className="space-y-6">
      <ComparePicker promptId={params.id} versions={versions} testCases={testCases}
        current={{ leftId, rightId, testCaseId: tcId }} />

      {(!leftRun || !rightRun) ? (
        <p className="text-muted-foreground">
          선택한 조합에 대해 성공한 실행이 없습니다. Runs 탭에서 먼저 실행하세요.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <RunCol label={`v${versions.find(v => v.id === leftId)!.version_number}`} text={leftRun.output_text ?? ''} meta={runMeta(leftRun)} />
            <RunCol label={`v${versions.find(v => v.id === rightId)!.version_number}`} text={rightRun.output_text ?? ''} meta={runMeta(rightRun)} />
          </div>
          <section className="space-y-2">
            <p className="font-mono text-eyebrow uppercase text-muted-foreground">diff (A → B)</p>
            <DiffViewer left={leftRun.output_text ?? ''} right={rightRun.output_text ?? ''} />
          </section>
        </>
      )}
    </div>
  )
}

function RunCol({ label, text, meta }: { label: string; text: string; meta: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-caption uppercase">{label}</p>
        <p className="font-mono text-caption text-muted-foreground">{meta}</p>
      </div>
      <pre className="font-mono text-caption whitespace-pre-wrap border border-border rounded-md p-4 bg-card min-h-40">{text}</pre>
    </div>
  )
}

type RunRow = {
  latency_ms: number | null
  token_usage: import('@/lib/supabase/database.types').Json | null
}

function getTotal(usage: import('@/lib/supabase/database.types').Json | null): string | number {
  if (usage && typeof usage === 'object' && !Array.isArray(usage) && 'total' in usage) {
    return usage.total as number
  }
  return '-'
}

function runMeta(r: RunRow): string {
  return `${r.latency_ms ?? '-'}ms · ${getTotal(r.token_usage)}tok`
}
