'use client'
import { useState, useTransition } from 'react'
import { VersionHistory } from '@/components/feature/version-history'
import { VersionEditor } from '@/components/feature/version-editor'
import { TestCaseList } from '@/components/feature/test-case-list'
import { Button } from '@/components/ui/button'
import { saveNewVersion } from '../actions'

type Version = {
  id: string
  version_number: number
  model: string
  created_at: string
  changelog: string | null
  system_prompt?: string | null
  user_prompt?: string
  temperature?: number
  max_tokens?: number
}

type TestCase = {
  id: string
  label: string | null
  input_text: string
  sort_order: number
  [key: string]: unknown
}

export function WorkspaceClient({
  promptId, initialVersions, initialTestCases,
}: { promptId: string; initialVersions: Version[]; initialTestCases: TestCase[] }) {
  const [versions, setVersions] = useState(initialVersions)
  const [selectedId, setSelectedId] = useState(initialVersions[0]!.id)
  const selected = versions.find(v => v.id === selectedId)!
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div className="grid grid-cols-[260px_1fr_360px] gap-6 min-h-[60vh]">
      <VersionHistory versions={versions} selectedId={selectedId} onSelect={setSelectedId} />
      <form
        className="space-y-4 min-w-0"
        action={(fd) => {
          setError(null)
          startTransition(async () => {
            const res = await saveNewVersion(promptId, fd)
            if (!res.ok) { setError(res.message); return }
            setVersions(prev => [res.version as Version, ...prev])
            setSelectedId(res.version.id)
          })
        }}
      >
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">editing based on v{selected.version_number}</p>
        <VersionEditor defaultValue={selected} showChangelog />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save as new version →'}</Button>
      </form>
      <TestCaseList promptId={promptId} initial={initialTestCases} />
    </div>
  )
}
