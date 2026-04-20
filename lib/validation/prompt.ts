import { z } from 'zod'

export const CATEGORIES = [
  'summary', 'blog', 'ad_copy', 'email', 'translation',
  'extraction', 'coding', 'cs', 'other',
] as const
export type Category = (typeof CATEGORIES)[number]

export const promptCreateSchema = z.object({
  title: z.string().trim().min(1, '제목을 입력하세요').max(120),
  description: z.string().trim().max(500).optional().nullable(),
  category: z.enum(CATEGORIES).optional().nullable(),
  tags: z.array(z.string().trim().min(1).max(30)).max(10).default([]),
})
export type PromptCreateInput = z.infer<typeof promptCreateSchema>

export const promptUpdateSchema = promptCreateSchema.partial()
export type PromptUpdateInput = z.infer<typeof promptUpdateSchema>
