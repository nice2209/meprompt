'use server'
import { revalidatePath } from 'next/cache'
import { createTestCase, updateTestCase, deleteTestCase } from '@/lib/db/test-cases'
import { testCaseSchema } from '@/lib/validation'

export async function addTestCase(promptId: string, formData: FormData) {
  const parsed = testCaseSchema.safeParse({
    label: formData.get('label') || null,
    input_text: formData.get('input_text'),
    expected_format: null,
    expected_constraints: null,
    sort_order: Number(formData.get('sort_order') ?? 0),
  })
  if (!parsed.success) return { ok: false as const, message: parsed.error.issues[0]?.message ?? '입력 오류' }
  const tc = await createTestCase(promptId, parsed.data)
  revalidatePath(`/prompts/${promptId}`)
  return { ok: true as const, testCase: tc }
}

export async function removeTestCase(promptId: string, id: string) {
  await deleteTestCase(id)
  revalidatePath(`/prompts/${promptId}`)
}

export async function editTestCase(promptId: string, id: string, formData: FormData) {
  const parsed = testCaseSchema.partial().safeParse({
    label: formData.get('label') || null,
    input_text: formData.get('input_text'),
  })
  if (!parsed.success) return { ok: false as const, message: parsed.error.issues[0]?.message ?? '입력 오류' }
  await updateTestCase(id, parsed.data)
  revalidatePath(`/prompts/${promptId}`)
  return { ok: true as const }
}
