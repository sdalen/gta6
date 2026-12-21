import { useEffect, useRef, useState } from 'react'

/** Felles for kartutsnittet og oversiktskartet: koordinater og dra/zoom. */

export const MAP_W = 32768
export const ZERO = 16384
export const TILE = 256
export const HEIGHT = 340
export const MIN_Z = 0
export const MAX_Z = 6
export const FULL_Z = 4

/** Spillkoordinat -> piksel på nivå z (flytende). */
export const toPx = (gx: number, gy: number, z: number) => {
  const s = (1024 * 2 ** z) / MAP_W
  return { x: (gx + ZERO) * s, y: (ZERO - gy) * s }
}

export interface MapView {
  z: number
  cx: number
  cy: number
}

/** Dra og klyp for å flytte og zoome kartet. Brukes av både utsnittet og oversiktskartet. */
export function usePanZoom(initial: MapView) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  const [view, setView] = useState(initial)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; z: number } | null>(null)
  /** Hvor langt pekeren har flyttet seg siden den ble trykket ned, så et klikk kan skilles fra et drag. */
  const dragged = useRef(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const unitsPerPx = (z: number) => MAP_W / (1024 * 2 ** z)
  const zoomTo = (z: number) => setView((v) => ({ ...v, z: Math.max(MIN_Z, Math.min(MAX_Z, z)) }))

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) dragged.current = 0
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), z: view.z }
    }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    const cur = { x: e.clientX, y: e.clientY }
    pointers.current.set(e.pointerId, cur)
    dragged.current += Math.hypot(cur.x - prev.x, cur.y - prev.y)
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const ratio = Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.dist
      zoomTo(Math.round((pinch.current.z + Math.log2(ratio)) * 4) / 4)
      return
    }
    if (pointers.current.size === 1) {
      setView((v) => {
        const u = unitsPerPx(v.z)
        return { ...v, cx: v.cx - (cur.x - prev.x) * u, cy: v.cy + (cur.y - prev.y) * u }
      })
    }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) {
      pinch.current = null
      setView((v) => ({ ...v, z: Math.round(v.z) }))
    }
  }

  return {
    ref,
    w,
    view,
    setView,
    zoomTo,
    dragged,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onDoubleClick: () => zoomTo(Math.round(view.z) + 1) },
  }
}
