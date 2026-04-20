import type { LLMProvider, RunParams, RunResult } from './provider'

export class OpenAIProvider implements LLMProvider {
  async run(_: RunParams): Promise<RunResult> {
    throw new Error('OpenAIProvider: not implemented in MVP. Set LLM_PROVIDER=mock.')
  }
}
