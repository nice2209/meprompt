'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function RunTrigger({
  versions, testCases,
}: {
  versions: { id: string; version_number: number }[]
  testCases: { id: string; label: string | null }[]
}) {
  const router = useRouter()
  const [versionId, setVersionId] = useState(versions[0]?.id ?? '')
  const [selected, setSelected] = useState<string[]>(testCases.map(t => t.id))
  const [running, setRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function run() {
    if (!versionId || selected.length === 0) return
    setRunning(true); setError(null)
    try {
      const res = await fetch('/api/llm/run', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ promptVersionId: versionId, testCaseIds: selected }),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error(json.error ?? 'run failed')
      router.refresh()
    } catch (e) { setError(e instanceof Error ? e.message : 'unknown error') }
    finally { setRunning(false) }
  }

  return (
    <div className="border border-border rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-caption uppercase text-muted-foreground">version</span>
        <select value={versionId} onChange={e => setVersionId(e.target.value)}
          className="rounded-md border border-input bg-background px-2 py-1 text-sm">
          {versions.map(v => <option key={v.id} value={v.id}>v{v.version_number}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        {testCases.map(tc => {
          const on = selected.includes(tc.id)
          return (
            <button key={tc.id}
              onClick={() => setSelected(on ? selected.filter(x => x !== tc.id) : [...selected, tc.id])}
              className={`px-3 py-1 rounded-md border text-caption font-mono ${on ? 'border-accent text-foreground' : 'border-border text-muted-foreground'}`}>
              {tc.label ?? tc.id.slice(0, 6)}
            </button>
          )
        })}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button onClick={run} disabled={running || !versionId || selected.length === 0}>
        <Play size={14} /> {running ? 'Running...' : `Run ${selected.length} case(s)`}
      </Button>
    </div>
  )
}
