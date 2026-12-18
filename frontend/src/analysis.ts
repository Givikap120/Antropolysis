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

export type Analysis = {
  score: number
  contributions: { id: string, units: number }[]
}

const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export async function analyze(measurements: Measurements, signal: AbortSignal): Promise<Analysis> {
  const response = await fetch(apiUrl + '/api/analysis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ measurements }),
    signal
  })

  if (!response.ok) throw new Error('Analysis failed')

  return response.json()
}
