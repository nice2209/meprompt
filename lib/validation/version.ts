import { z } from 'zod'

export const MODELS = ['mock-small', 'mock-large'] as const
export type Model = (typeof MODELS)[number]

export const versionCreateSchema = z.object({
  system_prompt: z.string().max(20_000).optional().nullable(),
  user_prompt: z.string().min(1, '유저 프롬프트를 입력하세요').max(50_000),
  model: z.enum(MODELS),
  temperature: z.number().min(0).max(2).default(0.7),
  max_tokens: z.number().int().min(1).max(4096).default(1024),
  changelog: z.string().max(500).optional().nullable(),
})
export type VersionCreateInput = z.infer<typeof versionCreateSchema>
