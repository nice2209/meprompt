'use client'
import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { submitFeedback } from '@/app/(app)/prompts/[id]/feedback-actions'

function Stars({ name, defaultValue }: { name: string; defaultValue?: number | null }) {
  const [v, setV] = useState<number>(defaultValue ?? 0)
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button" onClick={() => setV(n)}
          className={`h-7 w-7 rounded-sm border ${v >= n ? 'bg-accent border-accent text-accent-foreground' : 'border-border text-muted-foreground'}`}>
          {n}
        </button>
      ))}
      <input type="hidden" name={name} value={v || ''} />
    </div>
  )
}

export function ScoreForm({ promptId, executionId }: { promptId: string; executionId: string }) {
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="space-y-4"
      action={(fd) => {
        setMessage(null)
        startTransition(async () => {
          const res = await submitFeedback(promptId, fd)
          setMessage(res.ok ? 'Feedback saved.' : res.message)
        })
      }}
    >
      <input type="hidden" name="execution_id" value={executionId} />
      <p className="font-mono text-eyebrow uppercase text-muted-foreground">score</p>
      <div className="grid grid-cols-3 gap-4">
        <div><p className="text-caption mb-1">Accuracy</p><Stars name="score_accuracy" /></div>
        <div><p className="text-caption mb-1">Format</p><Stars name="score_format" /></div>
        <div><p className="text-caption mb-1">Usefulness</p><Stars name="score_usefulness" /></div>
      </div>
      <div>
        <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-2">comment</p>
        <Textarea name="comment" rows={3} />
      </div>
      {message && <p className="text-caption text-muted-foreground">{message}</p>}
      <Button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save feedback →'}</Button>
    </form>
  )
}
