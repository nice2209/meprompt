import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const fontSans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const fontMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'meprompt — Test prompts, not guesses.',
  description: '프롬프트를 작성, 테스트, 비교, 개선하는 실험 기반 워크벤치',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${fontSans.variable} ${fontMono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
