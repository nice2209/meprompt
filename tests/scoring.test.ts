import { describe, it, expect } from 'vitest'
import { computeOverall, toPercent } from '@/lib/scoring'

describe('computeOverall', () => {
  it('returns null when all scores absent', () => {
    expect(computeOverall({})).toBeNull()
  })
  it('averages provided scores and rounds to 2 decimals', () => {
    expect(computeOverall({ score_accuracy: 5, score_format: 4, score_usefulness: 3 })).toBe(4)
    expect(computeOverall({ score_accuracy: 4, score_format: 5 })).toBe(4.5)
  })
})

describe('toPercent', () => {
  it('maps score to percent', () => {
    expect(toPercent(4)).toBe(80)
    expect(toPercent(null)).toBeNull()
  })
})
