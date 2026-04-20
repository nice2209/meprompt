import { describe, it, expect } from 'vitest'
import { MockProvider } from '@/lib/llm/mock'

describe('MockProvider', () => {
  it('returns deterministic output for same inputs', async () => {
    const p = new MockProvider()
    const args = {
      systemPrompt: 'you are helpful',
      userPrompt: 'summarize: {{input}}',
      input: 'hello world',
      model: 'mock-small',
      temperature: 0.7,
      maxTokens: 512,
    }
    const a = await p.run(args)
    const b = await p.run(args)
    // latency varies only by sleep precision; output text must match
    expect(a.output).toBe(b.output)
    expect(a.tokenUsage.total).toBe(b.tokenUsage.total)
  })

  it('returns different output when input changes', async () => {
    const p = new MockProvider()
    const base = {
      systemPrompt: null,
      userPrompt: 'x',
      input: 'A',
      model: 'mock-small',
      temperature: 0.7,
      maxTokens: 256,
    }
    const a = await p.run(base)
    const b = await p.run({ ...base, input: 'B' })
    expect(a.output).not.toBe(b.output)
  })
})
