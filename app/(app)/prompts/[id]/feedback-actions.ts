'use server'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { upsertFeedback } from '@/lib/db/feedback'
import { feedbackSchema } from '@/lib/validation'
import { computeOverall } from '@/lib/scoring'

export async function submitFeedback(promptId: string, formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false as const, message: '로그인 필요' }

  const input = {
    execution_id: String(formData.get('execution_id') ?? ''),
    comment: formData.get('comment')?.toString() || null,
    score_accuracy: numOrNull(formData.get('score_accuracy')),
    score_format: numOrNull(formData.get('score_format')),
    score_usefulness: numOrNull(formData.get('score_usefulness')),
    overall_score: numOrNull(formData.get('overall_score')),
  }
  const parsed = feedbackSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, message: parsed.error.issues[0]?.message ?? '입력 오류' }

  const withOverall = {
    ...parsed.data,
    overall_score: parsed.data.overall_score ?? computeOverall(parsed.data),
  }
  await upsertFeedback(withOverall, user.id)
  revalidatePath(`/prompts/${promptId}`)
  return { ok: true as const }
}

function numOrNull(v: FormDataEntryValue | null) {
  if (v == null || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
