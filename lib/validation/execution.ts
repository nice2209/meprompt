import { z } from 'zod'

export const runRequestSchema = z.object({
  promptVersionId: z.string().uuid(),
  testCaseIds: z.array(z.string().uuid()).min(1).max(10),
})
export type RunRequest = z.infer<typeof runRequestSchema>
