'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 pt-20 pb-32">
      <motion.p
        className="font-mono text-eyebrow uppercase text-muted-foreground"
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      >
        Prompt workbench · v0.1
      </motion.p>
      <motion.h1
        className="text-display-xl font-semibold mt-6 max-w-5xl"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
      >
        Test prompts,<br /><span className="text-accent">not guesses.</span>
      </motion.h1>
      <motion.p
        className="mt-8 max-w-xl text-muted-foreground text-lg"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
      >
        작성, 실행, 비교, 개선. 프롬프트를 실험 가능한 자산으로.
      </motion.p>
      <motion.div
        className="mt-10 flex gap-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Button asChild size="lg"><Link href="/signup">Start for free →</Link></Button>
        <Button asChild variant="outline" size="lg"><Link href="/login">Sign in</Link></Button>
      </motion.div>
    </section>
  )
}
