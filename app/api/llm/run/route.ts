import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { runRequestSchema } from '@/lib/validation'
import { getVersion } from '@/lib/db/versions'
import { listTestCases } from '@/lib/db/test-cases'
import { createExecution, updateExecutionResult } from '@/lib/db/executions'
import { getProvider } from '@/lib/llm'

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => null)
  const parsed = runRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 })
  }
  const { promptVersionId, testCaseIds } = parsed.data

  const version = await getVersion(promptVersionId)
  const allTestCases = await listTestCases(version.prompt_id)
  const selected = allTestCases.filter(tc => testCaseIds.includes(tc.id))
  if (selected.length === 0) return NextResponse.json({ ok: false, error: 'no test cases' }, { status: 400 })

  const provider = getProvider()
  const runtimeConfig = { temperature: version.temperature, max_tokens: version.max_tokens, provider: process.env.LLM_PROVIDER ?? 'mock' }

  const createdIds: string[] = []
  for (const tc of selected) {
    const exec = await createExecution({
      promptVersionId,
      testCaseId: tc.id,
      model: version.model,
      runtimeConfig,
    })
    createdIds.push(exec.id)

    // fire-and-forget (sequential to keep it simple for MVP)
    await updateExecutionResult(exec.id, { status: 'running' })
    try {
      const result = await provider.run({
        systemPrompt: version.system_prompt,
        userPrompt: version.user_prompt,
        input: tc.input_text,
        model: version.model,
        temperature: Number(version.temperature),
        maxTokens: version.max_tokens,
      })
      await updateExecutionResult(exec.id, {
        status: 'succeeded',
        output_text: result.output,
        latency_ms: result.latencyMs,
        token_usage: result.tokenUsage,
        cost_usd: result.costUsd,
      })
    } catch (err: unknown) {
      await updateExecutionResult(exec.id, {
        status: 'failed',
        error: err instanceof Error ? err.message : String(err),
      })
    }
  }

  return NextResponse.json({ ok: true, executionIds: createdIds })
}
