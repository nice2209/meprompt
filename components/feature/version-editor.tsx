'use client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MODELS } from '@/lib/validation'

export type VersionDefaults = {
  system_prompt?: string | null
  user_prompt?: string
  model?: string
  temperature?: number
  max_tokens?: number
  changelog?: string | null
}

export function VersionEditor({ defaultValue, showChangelog = false }: { defaultValue?: VersionDefaults; showChangelog?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="system_prompt">System prompt</Label>
        <Textarea id="system_prompt" name="system_prompt" rows={4} className="font-mono text-caption"
          defaultValue={defaultValue?.system_prompt ?? ''} />
      </div>
      <div className="space-y-1">
        <Label htmlFor="user_prompt">User prompt (use <code>{'{{input}}'}</code> for test case)</Label>
        <Textarea id="user_prompt" name="user_prompt" rows={8} required className="font-mono text-caption"
          defaultValue={defaultValue?.user_prompt ?? ''} />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1">
          <Label htmlFor="model">Model</Label>
          <select id="model" name="model" defaultValue={defaultValue?.model ?? 'mock-small'}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            {MODELS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="temperature">Temperature</Label>
          <Input id="temperature" name="temperature" type="number" step="0.1" min={0} max={2}
            defaultValue={defaultValue?.temperature ?? 0.7} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="max_tokens">Max tokens</Label>
          <Input id="max_tokens" name="max_tokens" type="number" min={1} max={4096}
            defaultValue={defaultValue?.max_tokens ?? 1024} />
        </div>
      </div>
      {showChangelog && (
        <div className="space-y-1">
          <Label htmlFor="changelog">Changelog</Label>
          <Input id="changelog" name="changelog" placeholder="이번 버전에서 바뀐 점" />
        </div>
      )}
    </div>
  )
}
