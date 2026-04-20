import type { LLMProvider, RunParams, RunResult } from './provider'

export class AnthropicProvider implements LLMProvider {
  async run(_: RunParams): Promise<RunResult> {
    throw new Error('AnthropicProvider: not implemented in MVP. Set LLM_PROVIDER=mock.')
  }
}
