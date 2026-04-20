'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Route } from 'next'

export function ComparePicker({
  promptId, versions, testCases, current,
}: {
  promptId: string
  versions: { id: string; version_number: number }[]
  testCases: { id: string; label: string | null }[]
  current: { leftId: string; rightId: string; testCaseId: string }
}) {
  const router = useRouter()
  const sp = useSearchParams()

  function update(key: string, value: string) {
    const p = new URLSearchParams(sp.toString())
    p.set(key, value)
    router.push(`/prompts/${promptId}/compare?${p.toString()}` as Route)
  }

  return (
    <div className="flex flex-wrap gap-4 items-end">
      <div>
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">test case</p>
        <select value={current.testCaseId} onChange={e => update('tc', e.target.value)}
          className="rounded-md border border-input bg-background px-2 py-1 text-sm mt-1">
          {testCases.map(tc => <option key={tc.id} value={tc.id}>{tc.label ?? tc.id.slice(0, 6)}</option>)}
        </select>
      </div>
      <div>
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">left (A)</p>
        <select value={current.leftId} onChange={e => update('left', e.target.value)}
          className="rounded-md border border-input bg-background px-2 py-1 text-sm mt-1">
          {versions.map(v => <option key={v.id} value={v.id}>v{v.version_number}</option>)}
        </select>
      </div>
      <div>
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">right (B)</p>
        <select value={current.rightId} onChange={e => update('right', e.target.value)}
          className="rounded-md border border-input bg-background px-2 py-1 text-sm mt-1">
          {versions.map(v => <option key={v.id} value={v.id}>v{v.version_number}</option>)}
        </select>
      </div>
    </div>
  )
}
