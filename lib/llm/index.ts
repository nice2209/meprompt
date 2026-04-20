import { MockProvider } from './mock'
import { OpenAIProvider } from './openai'
import { AnthropicProvider } from './anthropic'
import type { LLMProvider } from './provider'

export function getProvider(): LLMProvider {
  const p = (process.env.LLM_PROVIDER ?? 'mock').toLowerCase()
  if (p === 'openai') return new OpenAIProvider()
  if (p === 'anthropic') return new AnthropicProvider()
  return new MockProvider()
}

export type { RunParams, RunResult, LLMProvider } from './provider'
