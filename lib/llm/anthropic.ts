import type { LLMProvider, RunParams, RunResult } from './provider'

export class AnthropicProvider implements LLMProvider {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async run(_params: RunParams): Promise<RunResult> {
    throw new Error('AnthropicProvider: not implemented in MVP. Set LLM_PROVIDER=mock.')
  }
}
