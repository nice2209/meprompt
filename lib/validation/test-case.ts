import { z } from 'zod'

export const testCaseSchema = z.object({
  label: z.string().trim().max(80).optional().nullable(),
  input_text: z.string().min(1).max(10_000),
  expected_format: z.string().max(500).optional().nullable(),
  expected_constraints: z.record(z.string(), z.unknown()).optional().nullable(),
  sort_order: z.number().int().default(0),
})
export type TestCaseInput = z.infer<typeof testCaseSchema>
