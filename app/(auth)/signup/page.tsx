'use client'
import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signUpWithPassword } from '../actions'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">create account</p>
        <h1 className="text-h1">Start testing prompts.</h1>
      </div>
      <form
        className="space-y-4"
        action={(fd) => {
          setError(null)
          startTransition(async () => {
            const res = await signUpWithPassword(fd)
            if (res && !res.ok) setError(res.message)
          })
        }}
      >
        <div className="space-y-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="password">Password (min 6)</Label>
          <Input id="password" name="password" type="password" required minLength={6} autoComplete="new-password" />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? '가입 중...' : 'Create account →'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        이미 가입했나요?{' '}
        <Link href="/login" className="text-foreground underline">Sign in</Link>
      </p>
    </div>
  )
}
