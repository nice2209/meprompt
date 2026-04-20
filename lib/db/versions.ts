import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { VersionCreateInput } from '@/lib/validation'

export async function listVersions(promptId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('prompt_versions')
    .select('*')
    .eq('prompt_id', promptId)
    .order('version_number', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getVersion(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase.from('prompt_versions').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createVersion(promptId: string, input: VersionCreateInput) {
  const supabase = createClient()
  // next version number
  const { data: existing, error: existingErr } = await supabase
    .from('prompt_versions')
    .select('version_number')
    .eq('prompt_id', promptId)
    .order('version_number', { ascending: false })
    .limit(1)
  if (existingErr) throw existingErr
  const next = (existing?.[0]?.version_number ?? 0) + 1

  const { data, error } = await supabase
    .from('prompt_versions')
    .insert({
      prompt_id: promptId,
      version_number: next,
      system_prompt: input.system_prompt ?? null,
      user_prompt: input.user_prompt,
      model: input.model,
      temperature: input.temperature,
      max_tokens: input.max_tokens,
      changelog: input.changelog ?? null,
    })
    .select('*')
    .single()
  if (error) throw error
  return data
}
