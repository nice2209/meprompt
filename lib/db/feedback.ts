import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { FeedbackInput } from '@/lib/validation'

export async function upsertFeedback(input: FeedbackInput, userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('feedback')
    .insert({
      execution_id: input.execution_id,
      user_id: userId,
      comment: input.comment ?? null,
      score_accuracy: input.score_accuracy ?? null,
      score_format: input.score_format ?? null,
      score_usefulness: input.score_usefulness ?? null,
      overall_score: input.overall_score ?? null,
    })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function listFeedbackByExecution(executionId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('feedback')
    .select('*')
    .eq('execution_id', executionId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}
