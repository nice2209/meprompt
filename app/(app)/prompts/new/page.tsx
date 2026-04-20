'use client'
import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { PromptMetaForm } from '@/components/feature/prompt-meta-form'
import { VersionEditor } from '@/components/feature/version-editor'
import { createPromptWithFirstVersion } from '../actions'

export default function NewPromptPage() {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div className="max-w-3xl space-y-10">
      <div className="space-y-2">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">02 / new prompt</p>
        <h1 className="text-h1">Create a prompt</h1>
      </div>
      <form
        className="space-y-10"
        action={(fd) => {
          setError(null)
          startTransition(async () => {
            const res = await createPromptWithFirstVersion(fd)
            if (res && !res.ok) setError(res.message)
          })
        }}
      >
        <section className="space-y-4">
          <h2 className="text-h3">Meta</h2>
          <PromptMetaForm />
        </section>
        <section className="space-y-4">
          <h2 className="text-h3">Initial version</h2>
          <VersionEditor />
        </section>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={pending}>{pending ? 'Creating...' : 'Create →'}</Button>
      </form>
    </div>
  )
}
