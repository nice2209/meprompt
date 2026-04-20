import type { LLMProvider, RunParams, RunResult } from './provider'

export class OpenAIProvider implements LLMProvider {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async run(_params: RunParams): Promise<RunResult> {
    throw new Error('OpenAIProvider: not implemented in MVP. Set LLM_PROVIDER=mock.')
  }
}
