import { useEffect, useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { LayerMap } from '../components/LayerMap'
import { PageHeader, SearchInput } from '../components/ui'
import { isCheckable, layerById, mapLayers, totalMapPoints } from '../data/mapLayers'
import { NotFound } from './NotFound'

const KEY = 'gta6-kart-skjulte-lag-v2'
const groups = ['Samleobjekter', 'Ran', 'Annet', 'Steder'] as const
/** Butikker og andre faste steder er av til man slår dem på, så samleobjektene ikke drukner. */
const defaultHidden = mapLayers.filter((l) => l.group === 'Steder').map((l) => l.id)

function loadHidden(): Set<string> {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : defaultHidden)
  } catch {
    return new Set(defaultHidden)
  }
}

/** Alt som har kjent posisjon på ett kart. `only` åpner kartet med bare ett lag, uten å endre de lagrede valgene. */
export function MapPage({ only, done, onToggle }: { only?: string; done: Set<string>; onToggle: (id: string) => void }) {
  const [hidden, setHidden] = useState<Set<string>>(() => (only ? new Set(mapLayers.filter((l) => l.id !== only).map((l) => l.id)) : loadHidden()))
  const [query, setQuery] = useState('')
  const [hideFound, setHideFound] = useState(false)

  useEffect(() => {
    if (only) return
    try {
      localStorage.setItem(KEY, JSON.stringify([...hidden]))
    } catch {
      /* lagring er valgfritt */
    }
  }, [hidden, only])

  const points = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return mapLayers
      .filter((l) => !hidden.has(l.id))
      .flatMap((l) => l.points)
      .filter((p) => !(hideFound && done.has(p.key)) && words.every((w) => p.text.includes(w)))
  }, [hidden, query, hideFound, done])

  if (only && !layerById.has(only)) return <NotFound />

  const setLayers = (ids: string[], show: boolean) =>
    setHidden((prev) => {
      const next = new Set(prev)
      for (const id of ids) if (show) next.delete(id)
      else next.add(id)
      return next
    })
  const missing = mapLayers.filter((l) => !hidden.has(l.id) && l.missing > 0)
  const small = 'rounded px-2 py-1 text-xs font-medium text-accent hover:underline'

  return (
    <div>
      <PageHeader eyebrow={`${totalMapPoints} steder`} title="Kart over alt">
        Samleobjekter, ran, biler, glitcher, butikker og andre steder på ett kart. Velg hva du vil se, og huk av det du har funnet.
      </PageHeader>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput value={query} onChange={setQuery} placeholder="Søk på kartet etter navn eller sted" />
        <button
          type="button"
          aria-pressed={hideFound}
          onClick={() => setHideFound((v) => !v)}
          className={`rounded-lg px-4 py-2.5 text-sm font-medium ring-1 transition ${hideFound ? 'bg-ok text-on-ok ring-ok' : 'text-ink ring-line hover:ring-frame'}`}
        >
          Skjul funnet
        </button>
        <span className="text-sm tabular-nums text-muted" aria-live="polite">
          {points.length} vises
        </span>
      </div>

      <LayerMap points={points} done={done} onToggle={onToggle} />

      <div className="mt-8 space-y-6">
        {groups.map((g) => {
          const layers = mapLayers.filter((l) => l.group === g)
          const ids = layers.map((l) => l.id)
          return (
            <section key={g}>
              <div className="mb-2 flex items-center gap-2">
                <h2 className="mr-auto font-serif text-xl font-medium text-ink">{g}</h2>
                <button type="button" className={small} aria-label={`Vis alle: ${g}`} onClick={() => setLayers(ids, true)}>
                  Vis alle
                </button>
                <button type="button" className={small} aria-label={`Skjul alle: ${g}`} onClick={() => setLayers(ids, false)}>
                  Skjul alle
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {layers.map((l) => {
                  const on = !hidden.has(l.id)
                  const found = l.points.filter((p) => done.has(p.key)).length
                  return (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setLayers([l.id], !on)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ring-1 transition ${
                        on ? 'bg-surface text-ink ring-frame' : 'text-muted ring-line hover:ring-frame'
                      }`}
                    >
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full ${on ? 'text-white' : 'bg-surface text-faint'}`}
                        style={on ? { background: l.color } : undefined}
                      >
                        <Icon name={l.icon} className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">{l.name}</span>
                      <span className="text-xs tabular-nums text-muted">{!isCheckable(l.group) ? l.points.length : `${found}/${l.points.length}`}</span>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {missing.length > 0 && (
        <p className="mt-8 text-sm leading-relaxed text-muted">
          Mangler kjent posisjon og står bare i listene:{' '}
          {missing.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ', '}
              <a href={l.href} className="text-accent hover:underline">
                {l.name}
              </a>{' '}
              ({l.missing})
            </span>
          ))}
          .
        </p>
      )}
    </div>
  )
}
