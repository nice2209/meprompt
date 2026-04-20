import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { PromptCreateInput, PromptUpdateInput } from '@/lib/validation'

export async function listMyPrompts() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('prompt_summary')
    .select('*')
    .order('updated_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getPrompt(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase.from('prompts').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createPrompt(input: PromptCreateInput, ownerId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('prompts')
    .insert({
      owner_id: ownerId,
      title: input.title,
      description: input.description ?? null,
      category: input.category ?? null,
      tags: input.tags ?? [],
    })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updatePrompt(id: string, input: PromptUpdateInput) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('prompts')
    .update({
      title: input.title,
      description: input.description ?? null,
      category: input.category ?? null,
      tags: input.tags,
    })
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deletePrompt(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from('prompts').delete().eq('id', id)
  if (error) throw error
}
