'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createPrompt, updatePrompt, deletePrompt } from '@/lib/db/prompts'
import { createVersion } from '@/lib/db/versions'
import { promptCreateSchema, promptUpdateSchema, versionCreateSchema } from '@/lib/validation'

export async function createPromptWithFirstVersion(formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false as const, message: '로그인 필요' }

  const promptParsed = promptCreateSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || null,
    category: formData.get('category') || null,
    tags: String(formData.get('tags') ?? '').split(',').map(s => s.trim()).filter(Boolean),
  })
  if (!promptParsed.success) return { ok: false as const, message: promptParsed.error.issues[0]?.message ?? '입력 오류' }

  const versionParsed = versionCreateSchema.safeParse({
    system_prompt: formData.get('system_prompt') || null,
    user_prompt: formData.get('user_prompt'),
    model: formData.get('model'),
    temperature: Number(formData.get('temperature') ?? 0.7),
    max_tokens: Number(formData.get('max_tokens') ?? 1024),
    changelog: 'Initial version',
  })
  if (!versionParsed.success) return { ok: false as const, message: versionParsed.error.issues[0]?.message ?? '버전 오류' }

  const prompt = await createPrompt(promptParsed.data, user.id)
  await createVersion(prompt.id, versionParsed.data)
  revalidatePath('/dashboard')
  redirect(`/prompts/${prompt.id}`)
}

export async function savePromptMeta(id: string, formData: FormData) {
  const parsed = promptUpdateSchema.safeParse({
    title: formData.get('title') || undefined,
    description: formData.get('description') || undefined,
    category: formData.get('category') || undefined,
    tags: String(formData.get('tags') ?? '').split(',').map(s => s.trim()).filter(Boolean),
  })
  if (!parsed.success) return { ok: false as const, message: parsed.error.issues[0]?.message ?? '입력 오류' }
  await updatePrompt(id, parsed.data)
  revalidatePath(`/prompts/${id}`)
  return { ok: true as const }
}

export async function saveNewVersion(promptId: string, formData: FormData) {
  const parsed = versionCreateSchema.safeParse({
    system_prompt: formData.get('system_prompt') || null,
    user_prompt: formData.get('user_prompt'),
    model: formData.get('model'),
    temperature: Number(formData.get('temperature') ?? 0.7),
    max_tokens: Number(formData.get('max_tokens') ?? 1024),
    changelog: formData.get('changelog') || null,
  })
  if (!parsed.success) return { ok: false as const, message: parsed.error.issues[0]?.message ?? '입력 오류' }
  const v = await createVersion(promptId, parsed.data)
  revalidatePath(`/prompts/${promptId}`)
  return { ok: true as const, version: v }
}

export async function deletePromptAction(id: string) {
  await deletePrompt(id)
  revalidatePath('/dashboard')
  redirect('/dashboard')
}
