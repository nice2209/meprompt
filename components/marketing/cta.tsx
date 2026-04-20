import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-24 border-t border-border text-center">
      <h2 className="text-display">Start testing prompts today.</h2>
      <div className="mt-8">
        <Button asChild size="lg"><Link href="/signup">Create your workspace →</Link></Button>
      </div>
    </section>
  )
}
