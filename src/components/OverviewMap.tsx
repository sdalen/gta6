import { useEffect, useMemo, useRef, useState } from 'react'
import { TileLayer } from './MapCrop'
import { FULL_Z, MAX_Z, MIN_Z, toPx, usePanZoom } from './mapView'
import { Checkbox } from './ui'
import { Icon } from './Icon'

/** Ett punkt på oversiktskartet. */
export interface OverviewPoint {
  key: string
  x: number
  y: number
  name: string
  href: string
}

const HEIGHT = 520

/** Nivået og midtpunktet som får plass til alle punktene i en boks på w × h piksler. */
function fit(points: OverviewPoint[], w: number) {
  if (points.length === 0) return { z: 1, cx: 0, cy: 0 }
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  // På nivå 0 er hele kartet 1024 piksler. Finn nivået (gjerne med desimaler) der alt får plass med litt marg.
  const a = toPx(minX, maxY, 0)
  const b = toPx(maxX, minY, 0)
  const fitW = Math.log2((w - 60) / Math.max(b.x - a.x, 1))
  const fitH = Math.log2((HEIGHT - 60) / Math.max(b.y - a.y, 1))
  const z = Math.max(MIN_Z, Math.min(MAX_Z - 1, Math.floor(Math.min(fitW, fitH) * 4) / 4))
  return { z, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 }
}

/**
 * Hele kartet med alle tingene i en kategori. Funnede ting får grønn hake.
 * Trykk på et punkt for å se navnet, huke av eller åpne siden til tingen.
 */
export function OverviewMap({ points, done, onToggle }: { points: OverviewPoint[]; done: Set<string>; onToggle: (key: string) => void }) {
  const start = useMemo(() => fit(points, 640), [points])
  const { ref, w, view, setView, zoomTo, dragged, handlers } = usePanZoom(start)
  const [selected, setSelected] = useState<string | null>(null)

  // Tilpass utsnittet når vi vet hvor bredt kartet faktisk er.
  const fitted = useRef(false)
  useEffect(() => {
    if (w > 0 && !fitted.current) {
      fitted.current = true
      setView(fit(points, w))
    }
  }, [w, points, setView])
  const sel = points.find((p) => p.key === selected)

  const width = Math.max(w, 1)
  const baseLevel = Math.min(Math.floor(view.z), FULL_Z)
  const center = toPx(view.cx, view.cy, view.z)
  const stop = (e: React.PointerEvent) => e.stopPropagation()
  const zoomBtn = 'grid size-9 place-items-center text-lg text-white hover:bg-white/10 disabled:opacity-30'
  const found = points.filter((p) => done.has(p.key)).length

  // Funnede tegnes først, så punktene som gjenstår ligger øverst.
  const ordered = [...points].sort((a, b) => Number(done.has(b.key)) - Number(done.has(a.key)))

  return (
    <figure>
      <div
        ref={ref}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-lg bg-[#3d8fb8] ring-1 ring-line active:cursor-grabbing"
        style={{ height: HEIGHT }}
        {...handlers}
        onClick={() => dragged.current < 6 && setSelected(null)}
      >
        {w > 0 && (
          <>
            <TileLayer level={baseLevel} z={view.z} cx={view.cx} cy={view.cy} w={width} h={HEIGHT} />
            {view.z > FULL_Z && <TileLayer level={FULL_Z + 1} z={view.z} cx={view.cx} cy={view.cy} w={width} h={HEIGHT} />}
            {view.z > FULL_Z + 1 && <TileLayer level={MAX_Z} z={view.z} cx={view.cx} cy={view.cy} w={width} h={HEIGHT} />}
            {ordered.map((p) => {
              const pp = toPx(p.x, p.y, view.z)
              const px = pp.x - center.x + width / 2
              const py = pp.y - center.y + HEIGHT / 2
              if (px < -20 || py < -20 || px > width + 20 || py > HEIGHT + 20) return null
              const isDone = done.has(p.key)
              const isSel = p.key === selected
              return (
                <button
                  key={p.key}
                  type="button"
                  aria-label={`${p.name}${isDone ? ', funnet' : ''}`}
                  onPointerDown={stop}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelected(p.key)
                  }}
                  className={`absolute grid size-6 place-items-center rounded-full border-2 shadow-md transition ${
                    isDone ? 'border-white bg-ok text-on-ok' : 'border-white bg-accent'
                  } ${isSel ? 'z-10 scale-125 ring-2 ring-zinc-950' : ''}`}
                  style={{ left: px - 12, top: py - 12 }}
                >
                  {isDone && <Icon name="check" className="size-3.5 [stroke-width:3]" />}
                </button>
              )
            })}
          </>
        )}

        <div className="absolute left-2 top-2 rounded-lg bg-zinc-950/85 px-2.5 py-1.5 text-xs font-medium tabular-nums text-white ring-1 ring-white/10 backdrop-blur">
          <span className="text-ok">{found}</span> av {points.length} funnet
        </div>

        <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded-lg bg-zinc-950/85 ring-1 ring-white/10 backdrop-blur">
          <button type="button" aria-label="Zoom inn" onPointerDown={stop} onDoubleClick={(e) => e.stopPropagation()} onClick={(e) => (e.stopPropagation(), zoomTo(Math.round(view.z) + 1))} className={zoomBtn} disabled={view.z >= MAX_Z}>
            +
          </button>
          <button type="button" aria-label="Zoom ut" onPointerDown={stop} onDoubleClick={(e) => e.stopPropagation()} onClick={(e) => (e.stopPropagation(), zoomTo(Math.round(view.z) - 1))} className={`${zoomBtn} border-t border-white/10`} disabled={view.z <= MIN_Z}>
            −
          </button>
          <button type="button" aria-label="Vis alle" onPointerDown={stop} onDoubleClick={(e) => e.stopPropagation()} onClick={(e) => (e.stopPropagation(), setView(fit(points, width)))} className={`${zoomBtn} border-t border-white/10`}>
            <Icon name="pin" className="size-4" />
          </button>
        </div>

        {sel && (
          <div
            className="absolute inset-x-2 bottom-2 flex items-center gap-3 rounded-lg bg-zinc-950/90 p-2 pr-3 text-white ring-1 ring-white/10 backdrop-blur"
            onPointerDown={stop}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onToggle(sel.key)}
              aria-pressed={done.has(sel.key)}
              aria-label={done.has(sel.key) ? `Merk ${sel.name} som ikke funnet` : `Merk ${sel.name} som funnet`}
              className="group p-1"
            >
              <Checkbox checked={done.has(sel.key)} />
            </button>
            <a href={sel.href} className="min-w-0 flex-1 truncate text-sm font-medium hover:underline">
              {sel.name}
            </a>
            <a href={sel.href} aria-label={`Åpne ${sel.name}`} className="text-white/70 hover:text-white">
              <Icon name="right" className="size-4" />
            </a>
          </div>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>Trykk på et punkt for å huke det av. Grønn hake betyr funnet.</span>
        <span className="text-faint">Kart: GTA VI Map Tiles (CC BY 4.0), map.gtadb.org</span>
      </figcaption>
    </figure>
  )
}
