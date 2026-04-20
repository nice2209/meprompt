'use client'
import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signInWithPassword } from '../actions'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">sign in</p>
        <h1 className="text-h1">Welcome back.</h1>
      </div>
      <form
        className="space-y-4"
        action={(fd) => {
          setError(null)
          startTransition(async () => {
            const res = await signInWithPassword(fd)
            if (res && !res.ok) setError(res.message)
          })
        }}
      >
        <div className="space-y-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? '로그인 중...' : 'Sign in →'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        계정이 없나요?{' '}
        <Link href="/signup" className="text-foreground underline">Sign up</Link>
      </p>
    </div>
  )
}
