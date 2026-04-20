import { z } from 'zod'

export const feedbackSchema = z.object({
  execution_id: z.string().uuid(),
  comment: z.string().max(2000).optional().nullable(),
  score_accuracy: z.number().int().min(1).max(5).optional().nullable(),
  score_format: z.number().int().min(1).max(5).optional().nullable(),
  score_usefulness: z.number().int().min(1).max(5).optional().nullable(),
  overall_score: z.number().min(0).max(5).optional().nullable(),
})
export type FeedbackInput = z.infer<typeof feedbackSchema>
