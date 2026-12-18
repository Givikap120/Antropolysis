export type Measurements = Record<string, number>

export function getScoreCategory(score: number) {
  if (score < 0.05) return 0
  if (score < 0.25) return 1
  if (score < 0.4) return 2
  if (score <= 0.6) return 3
  if (score <= 0.75) return 4
  if (score <= 0.95) return 5
  return 6
}

export function analyze(measurements: Measurements) {
  const keys = Object.keys(measurements)
  if (!keys.length) return null

  // Allocate 1000 tenths of a percent, distributing leftovers by largest remainder.
  const weights = keys.map(() => Math.random() + 0.01)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const shares = keys.map((id, index) => {
    const exact = weights[index] / total * 1000
    return { id, units: Math.floor(exact), remainder: exact % 1 }
  })

  const remaining = 1000 - shares.reduce((sum, share) => sum + share.units, 0)
  shares.sort((a, b) => b.remainder - a.remainder)
  for (const share of shares.slice(0, remaining)) share.units++

  return {
    score: Math.floor(Math.random() * 1001) / 1000,
    contributions: shares.sort((a, b) => b.units - a.units)
  }
}
