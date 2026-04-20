import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur border-b border-border">
      <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-mono text-eyebrow uppercase">
          meprompt<span className="text-accent">®</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="font-mono text-caption uppercase hover:text-foreground text-muted-foreground">Sign in</Link>
          <Button asChild><Link href="/signup">Get started →</Link></Button>
        </nav>
      </div>
    </header>
  )
}
