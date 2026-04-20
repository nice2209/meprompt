'use client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CATEGORIES } from '@/lib/validation'

export type PromptMeta = {
  title?: string
  description?: string | null
  category?: string | null
  tags?: string[]
}

export function PromptMetaForm({ defaultValue }: { defaultValue?: PromptMeta }) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={defaultValue?.title ?? ''} required maxLength={120} />
      </div>
      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={defaultValue?.description ?? ''} rows={2} maxLength={500} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <select id="category" name="category" defaultValue={defaultValue?.category ?? ''}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            <option value="">(none)</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input id="tags" name="tags" defaultValue={(defaultValue?.tags ?? []).join(', ')} />
        </div>
      </div>
    </div>
  )
}
