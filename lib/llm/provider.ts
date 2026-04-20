export type RunParams = {
  systemPrompt?: string | null
  userPrompt: string
  input: string
  model: string
  temperature: number
  maxTokens: number
}

export type RunResult = {
  output: string
  latencyMs: number
  tokenUsage: { input: number; output: number; total: number }
  costUsd: number
}

export interface LLMProvider {
  run(params: RunParams): Promise<RunResult>
}
