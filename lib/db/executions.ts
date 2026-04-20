import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { Json } from '@/lib/supabase/database.types'

export type ExecutionStatus = 'pending' | 'running' | 'succeeded' | 'failed'

export async function createExecution(params: {
  promptVersionId: string
  testCaseId: string
  model: string
  runtimeConfig: Record<string, unknown>
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('executions')
    .insert({
      prompt_version_id: params.promptVersionId,
      test_case_id: params.testCaseId,
      model: params.model,
      runtime_config: params.runtimeConfig as Json,
      status: 'pending' as const,
    })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateExecutionResult(id: string, patch: {
  status: ExecutionStatus
  output_text?: string | null
  latency_ms?: number | null
  token_usage?: Record<string, number> | null
  cost_usd?: number
  error?: string | null
}) {
  const supabase = createClient()
  const { error } = await supabase.from('executions').update(patch).eq('id', id)
  if (error) throw error
}

export async function listExecutionsByVersion(promptVersionId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('executions')
    .select('*')
    .eq('prompt_version_id', promptVersionId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getExecution(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase.from('executions').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function latestSucceededExecution(versionId: string, testCaseId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('executions')
    .select('*')
    .eq('prompt_version_id', versionId)
    .eq('test_case_id', testCaseId)
    .eq('status', 'succeeded')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data
}
