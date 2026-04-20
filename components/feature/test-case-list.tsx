'use client'
import { useState, useTransition } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { addTestCase, removeTestCase } from '@/app/(app)/prompts/[id]/test-case-actions'

type TC = { id: string; label: string | null; input_text: string; sort_order: number }

export function TestCaseList({ promptId, initial }: { promptId: string; initial: TC[] }) {
  const [cases, setCases] = useState<TC[]>(initial)
  const [adding, setAdding] = useState(false)
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const reachedLimit = cases.length >= 10

  return (
    <aside className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">
          test cases ({cases.length}/10)
        </p>
        {!adding && !reachedLimit && (
          <Button variant="outline" size="sm" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add
          </Button>
        )}
      </div>

      {adding && (
        <form
          className="space-y-2 border border-dashed border-border rounded-md p-3"
          action={(fd) => {
            setError(null)
            startTransition(async () => {
              const res = await addTestCase(promptId, fd)
              if (!res.ok) { setError(res.message); return }
              setCases(prev => [...prev, res.testCase])
              setAdding(false)
            })
          }}
        >
          <input type="hidden" name="sort_order" value={cases.length} />
          <Input name="label" placeholder="Label (optional)" maxLength={80} />
          <Textarea name="input_text" placeholder="Input..." rows={3} required className="font-mono text-caption" />
          {error && <p className="text-caption text-destructive">{error}</p>}
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={pending}>Add</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <ul className="space-y-2">
        {cases.map((tc, i) => (
          <li key={tc.id} className="border border-border rounded-md p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-caption text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <button
                onClick={() => startTransition(async () => {
                  await removeTestCase(promptId, tc.id)
                  setCases(prev => prev.filter(x => x.id !== tc.id))
                })}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 size={14} />
              </button>
            </div>
            {tc.label && <p className="text-sm font-medium mt-1">{tc.label}</p>}
            <p className="font-mono text-caption text-muted-foreground mt-1 line-clamp-3">{tc.input_text}</p>
          </li>
        ))}
      </ul>
    </aside>
  )
}
