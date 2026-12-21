import { useEffect } from 'react'
import { FULL_Z, HEIGHT, MAP_W, MAX_Z, MIN_Z, TILE, toPx, usePanZoom } from './mapView'
import type { MapLocation } from '../data/mapLocations'
import { Icon } from './Icon'

/**
 * Interaktivt kart fra GTADB sitt fellesskapskart (CC BY 4.0), med fliser fra public/kart/.
 * Hele kartet finnes på nivå 0–4. Nivå 5–6 finnes bare rundt samleobjektene, ellers vises nivået under forstørret.
 * Posisjonen er omtrentlig: et landemerke, et område eller et fylke.
 */

const precisionText: Record<MapLocation['precision'], string> = {
  landemerke: 'Nær',
  område: 'Omtrent i området',
  region: 'Et sted i',
}

export function TileLayer({ level, z, cx, cy, w, h = HEIGHT }: { level: number; z: number; cx: number; cy: number; w: number; h?: number }) {
  const scale = 2 ** (z - level)
  const size = TILE * scale
  const c = toPx(cx, cy, z)
  const left = c.x - w / 2
  const top = c.y - h / 2
  const imgs = []
  for (let ty = Math.floor(top / size); ty <= Math.floor((top + h) / size); ty++)
    for (let tx = Math.floor(left / size); tx <= Math.floor((left + w) / size); tx++) {
      if (tx < 0 || ty < 0) continue
      imgs.push(
        <img
          key={`${level}:${tx},${ty}`}
          src={`${import.meta.env.BASE_URL}kart/${level}/${level},${ty},${tx}.jpg`}
          alt=""
          draggable={false}
          onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
          className="absolute max-w-none select-none"
          style={{ left: tx * size - left, top: ty * size - top, width: size, height: size }}
        />,
      )
    }
  return <>{imgs}</>
}

/** Andre punkter som vises nummerert på samme kart (f.eks. alle stoppene i et oppdrag). */
export interface MapPoint {
  x: number
  y: number
  n: number
}

export function MapCrop({ loc, points }: { loc: MapLocation; points?: MapPoint[] }) {
  const { ref, w, view, setView, zoomTo, handlers } = usePanZoom({ z: loc.z, cx: loc.x, cy: loc.y })

  useEffect(() => setView({ z: loc.z, cx: loc.x, cy: loc.y }), [loc, setView])

  const unitsPerPx = (z: number) => MAP_W / (1024 * 2 ** z)
  const stop = (e: React.PointerEvent) => e.stopPropagation()

  const width = Math.max(w, 1)
  const baseLevel = Math.min(Math.floor(view.z), FULL_Z)
  const marker = toPx(loc.x, loc.y, view.z)
  const center = toPx(view.cx, view.cy, view.z)
  const mx = marker.x - center.x + width / 2
  const my = marker.y - center.y + HEIGHT / 2
  const ring = Math.max(10, Math.min({ landemerke: 120, område: 600, region: 1800 }[loc.precision] / unitsPerPx(view.z), 400))
  const moved = view.z !== loc.z || view.cx !== loc.x || view.cy !== loc.y
  const zoomBtn = 'grid size-9 place-items-center text-lg text-white hover:bg-white/10 disabled:opacity-30'

  return (
    <figure>
      <div
        ref={ref}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-lg bg-[#3d8fb8] ring-1 ring-line active:cursor-grabbing"
        style={{ height: HEIGHT }}
        {...handlers}
      >
        {w > 0 && (
          <>
            <TileLayer level={baseLevel} z={view.z} cx={view.cx} cy={view.cy} w={width} />
            {view.z > FULL_Z && <TileLayer level={FULL_Z + 1} z={view.z} cx={view.cx} cy={view.cy} w={width} />}
            {view.z > FULL_Z + 1 && <TileLayer level={MAX_Z} z={view.z} cx={view.cx} cy={view.cy} w={width} />}
            {points?.map((p) => {
              const pp = toPx(p.x, p.y, view.z)
              const px = pp.x - center.x + width / 2
              const py = pp.y - center.y + HEIGHT / 2
              return (
                <span
                  key={p.n}
                  className="pointer-events-none absolute grid size-5 place-items-center rounded-full border-2 border-white bg-zinc-950/85 text-[10px] font-bold text-white shadow-md"
                  style={{ left: px - 10, top: py - 10 }}
                >
                  {p.n}
                </span>
              )
            })}
            <span
              className="pointer-events-none absolute rounded-full border-2 border-accent bg-accent/15"
              style={{ width: ring * 2, height: ring * 2, left: mx - ring, top: my - ring }}
            />
            <span
              className="pointer-events-none absolute size-3.5 rounded-full border-2 border-white bg-accent shadow-md"
              style={{ left: mx - 7, top: my - 7 }}
            />
            <span
              className="pointer-events-none absolute whitespace-nowrap rounded bg-zinc-950/80 px-1.5 py-0.5 text-[11px] font-medium text-white"
              style={{ left: mx + 12, top: my - 10 }}
            >
              {loc.place}
            </span>
          </>
        )}

        {/* Kartet har alltid nord opp. */}
        <div
          className="pointer-events-none absolute left-2 top-2 size-[4.25rem] rounded-full bg-zinc-950/80 text-[10px] font-semibold text-white ring-1 ring-white/10 backdrop-blur"
          role="img"
          aria-label="Kompass: nord er opp"
        >
          <svg viewBox="0 0 68 68" className="absolute inset-0 size-full">
            <path d="M34 14 39 34H29Z" className="fill-red-400" />
            <path d="M34 54 39 34H29Z" className="fill-white/70" />
          </svg>
          <span className="absolute left-1/2 top-[3px] -translate-x-1/2 text-red-400">N</span>
          <span className="absolute bottom-[3px] left-1/2 -translate-x-1/2">S</span>
          <span className="absolute right-[5px] top-1/2 -translate-y-1/2">Ø</span>
          <span className="absolute left-[5px] top-1/2 -translate-y-1/2">V</span>
        </div>

        <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded-lg bg-zinc-950/85 ring-1 ring-white/10 backdrop-blur">
          <button type="button" aria-label="Zoom inn" onPointerDown={stop} onDoubleClick={(e) => e.stopPropagation()} onClick={() => zoomTo(Math.round(view.z) + 1)} className={zoomBtn} disabled={view.z >= MAX_Z}>
            +
          </button>
          <button type="button" aria-label="Zoom ut" onPointerDown={stop} onDoubleClick={(e) => e.stopPropagation()} onClick={() => zoomTo(Math.round(view.z) - 1)} className={`${zoomBtn} border-t border-white/10`} disabled={view.z <= MIN_Z}>
            −
          </button>
        </div>
        {moved && (
          <button
            type="button"
            onPointerDown={stop}
            onDoubleClick={(e) => e.stopPropagation()}
            onClick={() => setView({ z: loc.z, cx: loc.x, cy: loc.y })}
            className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/85 px-2.5 py-1.5 text-xs text-white ring-1 ring-white/10 backdrop-blur hover:bg-zinc-900"
          >
            <Icon name="pin" className="size-3.5 text-accent" /> Sentrer
          </button>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>
          {precisionText[loc.precision]} <span className="text-ink-soft">{loc.place}</span>
          {loc.note ? ` · ${loc.note}` : loc.precision !== 'landemerke' && ' · nøyaktig sted er ikke kartlagt'}
        </span>
        <span className="text-faint">Dra og zoom · Kart: GTA VI Map Tiles (CC BY 4.0), map.gtadb.org</span>
      </figcaption>
    </figure>
  )
}
