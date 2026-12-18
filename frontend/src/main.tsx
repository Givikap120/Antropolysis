import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ChevronDown, Plus, Search, X, RefreshCw, Check } from 'lucide-react'
import { analyze, getScoreCategory, type Analysis, type Measurements } from './analysis'
import { languages, texts, type Language } from './translations'
import './style.css'

const ids = ['height', 'weight', 'shoulders', 'waist', 'hips', 'wrist', 'neck', 'chest', 'foot', 'arm', 'thigh', 'calf']
const example: Measurements = { height: 172, weight: 68, shoulders: 39, waist: 76, hips: 96 }

function normalize(text: string) {
  return text.toLowerCase().replace(/['’ʼ]/g, '').replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, '')
}

function getInitialLanguage(): Language {
  const savedLanguage = localStorage.getItem('language')

  if (savedLanguage && Object.hasOwn(languages, savedLanguage))
    return savedLanguage as Language

  for (const locale of navigator.languages) {
    const lang = locale.split('-')[0].toLowerCase()

    if (lang in languages)
      return lang as Language
  }

  return 'en'
}

const initialLanguage = getInitialLanguage()
document.documentElement.lang = initialLanguage

function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [imperial, setImperial] = useState(false)
  const [fields, setFields] = useState(Object.keys(example))
  const [values, setValues] = useState(example)
  const activeRequest = useRef<AbortController | null>(null)
  const [result, setResult] = useState<Analysis | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const hasValues = Object.keys(values).length > 0
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState({ id: '', text: '' })
  const t = texts[language]
  const name = (id: string) => t.names[ids.indexOf(id)]
  const matches = ids.filter(id => {
    const aliases = id === 'weight' ? 'вага waga' : id === 'shoulders' ? 'shoulder width' : ''
    const labels = Object.values(texts).map(text => text.names[ids.indexOf(id)])
    return normalize([...labels, aliases].join(' ')).includes(normalize(query.trim()))
  }).sort((a, b) => Number(fields.includes(a)) - Number(fields.includes(b)))

  useEffect(() => {
    const controller = new AbortController()
    activeRequest.current = controller
    const { signal } = controller
    let loadingTimer: number | undefined

    const requestTimer = window.setTimeout(async () => {
      if (signal.aborted) return
      if (!hasValues) {
        setResult(null)
        return
      }

      loadingTimer = window.setTimeout(() => {
        if (!signal.aborted) setStatus('loading')
      }, 250)

      try {
        const data = await analyze(values, signal)
        if (signal.aborted) return
        setResult(data)
        setStatus('idle')
      } catch {
        if (!signal.aborted) setStatus('error')
      } finally {
        clearTimeout(loadingTimer)
      }
    }, 250)

    return () => {
      clearTimeout(requestTimer)
      clearTimeout(loadingTimer)
      controller.abort()
    }
  }, [values, hasValues])

  function update(next: Measurements) {
    // Invalidate the previous response immediately, before the next effect runs.
    activeRequest.current?.abort()
    setStatus('idle')
    setValues(next)
  }

  function selectField(id: string) {
    if (!fields.includes(id)) setFields([...fields, id])
    setOpen(false)
    setQuery('')
    requestAnimationFrame(() => document.getElementById(id)?.focus())
  }

  function remove(id: string) {
    setFields(fields.filter(field => field !== id))
    const next = { ...values }
    delete next[id]
    update(next)
  }

  // Keep the original metric values through repeated unit switches.
  function factor(id: string) {
    if (!imperial) return 1
    return id === 'weight' ? 0.45359237 : 2.54
  }

  function display(id: string) {
    if (draft.id === id) return draft.text
    if (!(id in values)) return ''
    return (values[id] / factor(id)).toLocaleString(language, { maximumFractionDigits: 2, useGrouping: false })
  }

  function edit(id: string, text: string) {
    if (!/^\d{0,5}([.,]\d{0,2})?$/.test(text)) return
    setDraft({ id, text })
    const next = { ...values }
    const number = Number(text.replace(',', '.'))
    if (number > 0) next[id] = number * factor(id)
    else delete next[id]
    update(next)
  }

  return <>
    <header>
      <strong>Antropolysis</strong>
      <label className="language">
        {languages[language]} <ChevronDown size={16}/>
        <select aria-label={t.language} value={language} onChange={event => {
          const lang = event.target.value as Language
          localStorage.setItem('language', lang)
          document.documentElement.lang = lang
          setLanguage(lang)
        }}>
          {Object.entries(languages).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
    </header>
    <main>
      <section>
        <div className="heading">
          <h1><span>{t.title}</span></h1>
          <div className="units" role="group" aria-label={t.units}>
            <button aria-pressed={!imperial} onClick={() => setImperial(false)}>{t.metric}</button>
            <button aria-pressed={imperial} onClick={() => setImperial(true)}>in / lb</button>
          </div>
        </div>
        <div className="search" onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }} onKeyDown={event => {
          if (event.key === 'Escape') setOpen(false)
        }}>
          <Search size={20}/>
          <input type="search" placeholder={t.search} aria-label={t.search} value={query}
            onChange={event => { setQuery(event.target.value); setOpen(true) }}
            onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
            onKeyDown={event => {
              if (event.key === 'Enter' && matches.length) selectField(matches[0])
            }}/>
          {open && <div className="options">
            {!matches.length && <p>{t.missing}</p>}
            {matches.map(id => <button key={id} onClick={() => selectField(id)}>
              {name(id)} {fields.includes(id) ? <Check size={17}/> : <Plus size={17}/>}
            </button>)}
          </div>}
        </div>
        {fields.map(id => <div key={id} className="row">
          <label htmlFor={id}>{name(id)}</label>
          <div className="input">
            <input id={id} inputMode="decimal" value={display(id)} placeholder="–"
              onBlur={() => setDraft({ id: '', text: '' })}
              onChange={event => edit(id, event.target.value)}/>
            <span>{id === 'weight' ? (imperial ? 'lb' : t.kg) : (imperial ? 'in' : t.cm)}</span>
          </div>
          <button aria-label={t.remove + ' ' + name(id)} onClick={() => remove(id)}><X size={18}/></button>
          {draft.id === id && draft.text && !(id in values) && <small>{t.invalid}</small>}
        </div>)}
        <button className="clear" onClick={() => {
          const next = fields.length ? {} : example
          if (fields.length) setResult(null)
          setFields(Object.keys(next))
          setQuery('')
          update(next)
        }}>{fields.length ? t.clear : t.example}</button>
      </section>
      <aside>
        <div className="prediction">
          <div className="heading">
            <h2 role="status">{status === 'loading' ? t.loading : t.score}</h2>
            <button disabled={!hasValues || status === 'loading'} aria-label={t.refresh} title={t.refresh} onClick={() => update({ ...values })}>
              <RefreshCw size={17}/>
            </button>
          </div>
          {result ? <>
            <div className="score">
              <output>{result.score.toFixed(2)}</output>
              <span>{t.categories[getScoreCategory(Number(result.score.toFixed(2)))]}</span>
            </div>
            <div className="scale"><i style={{left: result.score * 100 + '%'}}/></div>
            <div className="labels"><span>0 · {t.female}</span><span>0.5</span><span>{t.male} · 1</span></div>
          </> : <p>{hasValues ? '\u00a0' : t.empty}</p>}
          {status === 'error' && <p role="alert">{t.error}</p>}
        </div>
        {result && <div className="shares">
          <div className="heading"><h2>{t.impact}</h2><b>100%</b></div>
          {result.contributions.map(({id, units}) => <div className="share" key={id}>
            <div className="heading"><span>{name(id)}</span><b>{(units / 10).toFixed(1)}%</b></div>
            <div className="track"><div style={{width: units / 10 + '%'}}/></div>
          </div>)}
        </div>}
      </aside>
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
