import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { layerById, type LayerPoint } from '../data/mapLayers'
import { Icon } from './Icon'
import { TileLayer } from './MapCrop'
import { FULL_Z, MAX_Z, MIN_Z, toPx, usePanZoom } from './mapView'
import { Checkbox } from './ui'

/** Punkter nærmere hverandre enn dette (i piksler) slås sammen til en gruppe. */
const CELL = 46

const precisionText = { landemerke: '', område: 'Omtrentlig område', region: 'Bare fylket er kjent' }

const mapHeight = () => Math.round(Math.max(420, Math.min(760, window.innerHeight * 0.7)))

function bounds(points: LayerPoint[]) {
  let [minX, maxX, minY, maxY] = [Infinity, -Infinity, Infinity, -Infinity]
  for (const p of points) {
    minX = Math.min(minX, p.x)
    maxX = Math.max(maxX, p.x)
    minY = Math.min(minY, p.y)
    maxY = Math.max(maxY, p.y)
  }
  return { minX, maxX, minY, maxY }
}

/** Utsnittet som får plass til alle punktene i en boks på w × h piksler. */
function fit(points: LayerPoint[], w: number, h: number) {
  if (!points.length) return { z: MIN_Z, cx: 0, cy: 0 }
  const { minX, maxX, minY, maxY } = bounds(points)
  const a = toPx(minX, maxY, 0)
  const b = toPx(maxX, minY, 0)
  const z = Math.min(Math.log2(Math.max(w - 80, 1) / Math.max(b.x - a.x, 1)), Math.log2((h - 80) / Math.max(b.y - a.y, 1)))
  return { z: Math.max(MIN_Z, Math.min(MAX_Z - 1, Math.floor(z * 4) / 4)), cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 }
}

function PointLink({ href, children }: { href?: string; children: ReactNode }) {
  const cls = 'group flex min-w-0 flex-1 items-center gap-2'
  return href ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <div className={cls}>{children}</div>
  )
}

/** Kart med mange lag. Tette punkter samles i grupper som deler seg når man zoomer inn. */
export function LayerMap({ points, done, onToggle }: { points: LayerPoint[]; done: Set<string>; onToggle: (key: string) => void }) {
  const [h, setH] = useState(mapHeight)
  const { ref, w, view, setView, zoomTo, dragged, handlers } = usePanZoom({ z: 0, cx: 0, cy: 0 })
  /** Nøklene som vises i panelet: ett punkt, eller alle i en gruppe på samme sted. */
  const [selected, setSelected] = useState<string[]>([])
  const width = Math.max(w, 1)
  const ready = w > 0

  useEffect(() => {
    const onResize = () => setH(mapHeight())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Vis alle punktene når bredden på kartet er kjent. Senere filtrering flytter ikke kartet.
  useEffect(() => {
    if (ready) setView(fit(points, width, h))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready])

  // Klyp på styreflate (og Ctrl + hjul) zoomer. Vanlig rulling flytter siden.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const d = Math.max(-0.5, Math.min(0.5, -e.deltaY * 0.01))
      setView((v) => ({ ...v, z: Math.max(MIN_Z, Math.min(MAX_Z, v.z + d)) }))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [ref, setView])

  const groups = useMemo(() => {
    const cells = new Map<string, LayerPoint[]>()
    for (const p of points) {
      const { x, y } = toPx(p.x, p.y, view.z)
      const k = `${Math.floor(x / CELL)},${Math.floor(y / CELL)}`
      const cell = cells.get(k)
      if (cell) cell.push(p)
      else cells.set(k, [p])
    }
    return [...cells.values()].map((list) => ({
      list,
      x: list.reduce((n, p) => n + p.x, 0) / list.length,
      y: list.reduce((n, p) => n + p.y, 0) / list.length,
    }))
  }, [points, view.z])

  const open = (list: LayerPoint[]) => {
    const { minX, maxX, minY, maxY } = bounds(list)
    const a = toPx(minX, maxY, MAX_Z)
    const b = toPx(maxX, minY, MAX_Z)
    // Ligger de oppå hverandre selv på nærmeste nivå, hjelper det ikke å zoome: vis en liste.
    if (list.length === 1 || view.z >= MAX_Z || Math.max(b.x - a.x, b.y - a.y) < CELL) return setSelected(list.map((p) => p.key))
    setSelected([])
    setView({ z: Math.min(MAX_Z, Math.max(Math.floor(view.z) + 1, Math.floor(fit(list, width, h).z))), cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 })
  }

  const sel = points.filter((p) => selected.includes(p.key))
  const center = toPx(view.cx, view.cy, view.z)
  const baseLevel = Math.min(Math.floor(view.z), FULL_Z)
  const stop = (e: React.SyntheticEvent) => e.stopPropagation()
  const zoomBtn = 'grid size-10 place-items-center text-lg text-white hover:bg-white/10 disabled:opacity-30'

  return (
    <figure>
      <div
        ref={ref}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-lg bg-[#3d8fb8] ring-1 ring-line active:cursor-grabbing"
        style={{ height: h }}
        {...handlers}
        onClick={() => dragged.current < 6 && setSelected([])}
      >
        {ready && (
          <>
            <TileLayer level={baseLevel} z={view.z} cx={view.cx} cy={view.cy} w={width} h={h} />
            {view.z > FULL_Z && <TileLayer level={FULL_Z + 1} z={view.z} cx={view.cx} cy={view.cy} w={width} h={h} />}
            {view.z > FULL_Z + 1 && <TileLayer level={MAX_Z} z={view.z} cx={view.cx} cy={view.cy} w={width} h={h} />}
            {groups.map(({ list, x, y }) => {
              const pp = toPx(x, y, view.z)
              const px = pp.x - center.x + width / 2
              const py = pp.y - center.y + h / 2
              if (px < -30 || py < -30 || px > width + 30 || py > h + 30) return null
              const first = list[0]
              const found = list.filter((p) => done.has(p.key)).length
              const allDone = found === list.length
              const isSel = list.some((p) => selected.includes(p.key))
              const single = list.length === 1
              const layer = layerById.get(first.layer)!
              const size = single ? 28 : list.length < 10 ? 32 : list.length < 50 ? 38 : 44
              return (
                <button
                  key={first.key}
                  type="button"
                  aria-label={single ? `${first.name}, ${layer.name}${allDone ? ', funnet' : ''}` : `${list.length} steder, ${found} funnet`}
                  title={single ? first.name : undefined}
                  onPointerDown={stop}
                  onDoubleClick={stop}
                  onClick={(e) => {
                    e.stopPropagation()
                    open(list)
                  }}
                  className={`absolute grid place-items-center rounded-full border-2 border-white text-xs font-bold tabular-nums shadow-md ${
                    allDone ? 'bg-ok text-on-ok' : single ? 'text-white' : 'bg-zinc-950/85 text-white'
                  } ${isSel ? 'z-10 ring-4 ring-zinc-950/70' : ''}`}
                  style={{ left: px - size / 2, top: py - size / 2, width: size, height: size, background: single && !allDone ? layer.color : undefined }}
                >
                  {single ? <Icon name={allDone ? 'check' : layer.icon} className="size-4" /> : list.length}
                </button>
              )
            })}
          </>
        )}

        <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded-lg bg-zinc-950/85 ring-1 ring-white/10" onPointerDown={stop} onDoubleClick={stop} onClick={stop}>
          <button type="button" aria-label="Zoom inn" onClick={() => zoomTo(Math.floor(view.z) + 1)} className={zoomBtn} disabled={view.z >= MAX_Z}>
            +
          </button>
          <button type="button" aria-label="Zoom ut" onClick={() => zoomTo(Math.ceil(view.z) - 1)} className={`${zoomBtn} border-t border-white/10`} disabled={view.z <= MIN_Z}>
            −
          </button>
          <button type="button" aria-label="Vis alle punktene" title="Vis alle punktene" onClick={() => setView(fit(points, width, h))} className={`${zoomBtn} border-t border-white/10`}>
            <Icon name="map" className="size-4" />
          </button>
        </div>

        {points.length === 0 && (
          <p className="pointer-events-none absolute inset-x-4 top-1/2 mx-auto w-fit -translate-y-1/2 rounded-lg bg-zinc-950/85 px-4 py-2 text-sm text-white">
            Ingen punkter passer med filtrene.
          </p>
        )}

        {sel.length > 0 && (
          <ul
            className="absolute inset-x-2 bottom-2 z-20 max-h-56 cursor-auto touch-pan-y divide-y divide-white/10 overflow-y-auto rounded-lg bg-zinc-950/95 px-3 text-white ring-1 ring-white/10 sm:right-auto sm:w-96"
            onPointerDown={stop}
            onDoubleClick={stop}
            onClick={stop}
          >
            {sel.map((p) => (
              <li key={p.key} className="flex items-center gap-3 py-2.5">
                {p.checkable && (
                  <button
                    type="button"
                    onClick={() => onToggle(p.key)}
                    aria-pressed={done.has(p.key)}
                    aria-label={done.has(p.key) ? `Merk ${p.name} som ikke funnet` : `Merk ${p.name} som funnet`}
                    className="group p-1"
                  >
                    <Checkbox checked={done.has(p.key)} />
                  </button>
                )}
                <PointLink href={p.href}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-white/60">
                      {[layerById.get(p.layer)!.name, precisionText[p.precision]].filter(Boolean).join(' · ')}
                    </span>
                    <span className="block text-sm font-medium [a:hover_&]:underline">{p.name}</span>
                    <span className="line-clamp-2 text-xs leading-snug text-white/75">{p.where}</span>
                  </span>
                  {p.href && <Icon name="right" className="size-4 shrink-0 text-white/70" />}
                </PointLink>
              </li>
            ))}
          </ul>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>Trykk på et tall for å zoome inn, og på et punkt for å huke det av.</span>
        <span className="text-faint">Kart og steder: GTA VI Map Tiles og GTA VI Landmarks Data (CC BY 4.0), map.gtadb.org</span>
      </figcaption>
    </figure>
  )
}
