import registry from '../../data/measurements.json'
import en from '../../data/locales/en.json'
import uk from '../../data/locales/uk.json'
import pl from '../../data/locales/pl.json'
import type { Language } from './translations'

type Label = { name: string, aliases?: string[] }
const locales: Record<Language, Record<string, Label>> = { en, uk, pl }

const imperialUnits: Record<string, [string, number]> = {
  cm: ['in', 2.54],
  mm: ['in', 25.4],
  kg: ['lb', 0.45359237]
}

function normalize(text: string) {
  return text.toLowerCase().replace(/['’ʼ]/g, '').replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, '')
}

const units = new Map(Object.entries(registry).map(([id, entry]) => [id, entry.unit]))

export const example = Object.fromEntries(
  Object.entries({ height: 172, weight: 68, shoulders: 39, waist: 76, hips: 96 })
    .filter(([id]) => units.has(id))
)

const catalog = Array.from(units.keys(), id => {
  const terms = [id]
  for (const locale of Object.values(locales)) {
    const label = locale[id]
    if (label) terms.push(label.name, ...(label.aliases ?? []))
  }
  return { id, terms: terms.map(normalize) }
})

export function measurementName(id: string, language: Language) {
  return locales[language][id]?.name || locales.en[id]?.name || id
}

export function searchMeasurements(query: string, fields: string[]) {
  const term = normalize(query.trim())
  const selected = new Set(fields)
  const rank = (item: typeof catalog[number]) =>
    (item.terms.includes(term) ? 0 : 2) + Number(selected.has(item.id))

  return catalog.filter(item => item.terms.some(value => value.includes(term)))
    .sort((a, b) => rank(a) - rank(b))
    .map(item => item.id)
}

export function displayUnit(id: string, imperial: boolean): [string, number] {
  const unit = units.get(id) ?? ''
  if (imperial && imperialUnits[unit]) return imperialUnits[unit]
  return [unit === 'degrees' ? '°' : unit, 1]
}
