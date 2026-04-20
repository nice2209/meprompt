export function computeOverall(scores: {
  score_accuracy?: number | null
  score_format?: number | null
  score_usefulness?: number | null
}): number | null {
  const vals = [scores.score_accuracy, scores.score_format, scores.score_usefulness]
    .filter((v): v is number => typeof v === 'number')
  if (vals.length === 0) return null
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length
  return Math.round(avg * 100) / 100
}

export function toPercent(score: number | null, max = 5): number | null {
  if (score == null) return null
  return Math.round((score / max) * 100)
}
