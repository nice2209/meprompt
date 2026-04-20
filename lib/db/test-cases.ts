import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { TestCaseInput } from '@/lib/validation'
import type { Json } from '@/lib/supabase/database.types'

export async function listTestCases(promptId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('test_cases')
    .select('*')
    .eq('prompt_id', promptId)
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createTestCase(promptId: string, input: TestCaseInput) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('test_cases')
    .insert({
      prompt_id: promptId,
      label: input.label ?? null,
      input_text: input.input_text,
      expected_format: input.expected_format ?? null,
      expected_constraints: (input.expected_constraints ?? null) as Json | null,
      sort_order: input.sort_order ?? 0,
    })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateTestCase(id: string, input: Partial<TestCaseInput>) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('test_cases')
    .update({
      label: input.label ?? null,
      input_text: input.input_text,
      expected_format: input.expected_format ?? null,
      expected_constraints: (input.expected_constraints ?? null) as Json | null,
      sort_order: input.sort_order,
    })
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteTestCase(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from('test_cases').delete().eq('id', id)
  if (error) throw error
}
