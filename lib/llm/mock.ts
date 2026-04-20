import type { LLMProvider, RunParams, RunResult } from './provider'

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function approxTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4))
}

export class MockProvider implements LLMProvider {
  async run(params: RunParams): Promise<RunResult> {
    const seed = hash(`${params.systemPrompt ?? ''}|${params.userPrompt}|${params.input}|${params.model}`)
    const latencyMs = 500 + (seed % 1000)
    await new Promise((r) => setTimeout(r, latencyMs))

    const outputLen = 200 + (seed % 400)
    const output = [
      `[${params.model}] MOCK RESPONSE`,
      `system: ${(params.systemPrompt ?? '(none)').slice(0, 60)}`,
      `prompt+input hash: ${seed.toString(16).padStart(8, '0')}`,
      '',
      buildLorem(seed, outputLen),
    ].join('\n')

    const inputTokens = approxTokens(`${params.systemPrompt ?? ''}${params.userPrompt}${params.input}`)
    const outputTokens = approxTokens(output)

    return {
      output,
      latencyMs,
      tokenUsage: { input: inputTokens, output: outputTokens, total: inputTokens + outputTokens },
      costUsd: 0,
    }
  }
}

function buildLorem(seed: number, targetLen: number): string {
  const words = [
    'prompt', 'signal', 'test', 'bench', 'workflow', 'measure', 'iterate',
    'quality', 'rigor', 'delta', 'latency', 'token', 'bias', 'variance',
    'context', 'output', 'format', 'score', 'review', 'improve',
  ]
  let s = ''
  let x = seed
  while (s.length < targetLen) {
    x = (x * 1103515245 + 12345) >>> 0
    s += ' ' + words[x % words.length]
  }
  return s.trim()
}
