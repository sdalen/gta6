import type { IconName } from '../components/Icon'
import { href } from '../hooks/useRoute'
import { cars } from './cars'
import { collectibles, itemId } from './collectibles'
import { getDetail } from './collectibleDetails'
import { glitches } from './glitches'
import places from './places.json'
import { getLocation, type MapLocation } from './mapLocations'

/** Ett punkt på det store kartet. */
export interface LayerPoint {
  key: string
  layer: string
  x: number
  y: number
  name: string
  where: string
  /** Siden til tingen. Faste steder har ingen egen side. */
  href?: string
  precision: MapLocation['precision']
  /** Biler, glitcher og faste steder kan ikke hukes av. */
  checkable: boolean
  /** Små bokstaver, til søk. */
  text: string
}

/** Et kartlag: én kategori som kan slås av og på. */
export interface MapLayer {
  id: string
  group: 'Samleobjekter' | 'Ran' | 'Annet' | 'Steder'
  name: string
  icon: IconName
  color: string
  points: LayerPoint[]
  /** Ting i kategorien uten kjent posisjon. */
  missing: number
  href?: string
}

/** Faste steder fra GTA VI Landmarks Data (CC BY 4.0), laget av scripts/build-places.mts. */
const placeLayers: { id: keyof typeof places; name: string; icon: IconName }[] = [
  { id: 'trygghus', name: 'Trygghus', icon: 'home' },
  { id: 'vaapenbutikk', name: 'Våpenbutikker', icon: 'crosshair' },
  { id: 'verksted', name: 'Bilverksteder og Pay \'n\' Spray', icon: 'wrench' },
  { id: 'bensin', name: 'Bensin og bilvask', icon: 'fuel' },
  { id: 'dagligvare', name: 'Dagligvarer og brennevin', icon: 'cart' },
  { id: 'mat', name: 'Mat og kafeer', icon: 'food' },
  { id: 'bar', name: 'Barer og nattklubber', icon: 'glass' },
  { id: 'klaer', name: 'Klær, sko og suvenirer', icon: 'shirt' },
  { id: 'frisor', name: 'Frisører og tatovering', icon: 'scissors' },
  { id: 'elektronikk', name: 'Elektronikk', icon: 'phone' },
  { id: 'kollektiv', name: 'Tog, metro og ferge', icon: 'train' },
  { id: 'fly-havn', name: 'Flyplasser og marinaer', icon: 'plane' },
  { id: 'parkering', name: 'Parkeringshus', icon: 'parking' },
  { id: 'noedetat', name: 'Politi, brann og sykehus', icon: 'shield' },
  { id: 'sport', name: 'Golf, tennis og racerbaner', icon: 'flag' },
]

/** Bare samleobjekter og ran kan hukes av. */
export const isCheckable = (group: MapLayer['group']) => group === 'Samleobjekter' || group === 'Ran'

const layerColor = (n: number) => `hsl(${Math.round(175 + ((n * 0.618) % 1) * 270) % 360} 65% 38%)`

type Source = Omit<MapLayer, 'color' | 'points' | 'missing'> & {
  items: { key: string; name: string; where: string; href: string; code?: string }[]
}

const sources: Source[] = [
  ...collectibles.map((c): Source => ({
    id: c.id,
    group: c.kind === 'ran' ? 'Ran' : 'Samleobjekter',
    name: c.name,
    icon: c.icon,
    href: href('samle', c.id),
    items: c.items.map((item, i) => {
      const key = itemId(c.id, i)
      return { key, name: item.name, where: item.where, href: href('samle', c.id, String(i)), code: getDetail(key)?.code }
    }),
  })),
  {
    id: 'biler',
    group: 'Annet',
    name: 'Eksklusive biler',
    icon: 'car',
    href: href('biler'),
    items: cars.map((c) => ({ key: `bil:${c.id}`, name: c.name, where: `${c.location.place}, ${c.location.area}`, href: href('biler', c.id) })),
  },
  {
    id: 'glitcher',
    group: 'Annet',
    name: 'Pengeglitcher',
    icon: 'bug',
    href: href('glitcher'),
    items: glitches.map((g) => ({ key: `glitch:${g.id}`, name: g.name, where: `${g.location.place}, ${g.location.area}`, href: href('glitcher', g.id) })),
  },
]

const itemLayers = sources
  .map(({ items, ...layer }, n): MapLayer => {
    const points = items.flatMap((it): LayerPoint[] => {
      const loc = getLocation(it.key)
      if (!loc) return []
      return [
        {
          key: it.key,
          layer: layer.id,
          x: loc.x,
          y: loc.y,
          name: it.name,
          where: it.where,
          href: it.href,
          precision: loc.precision,
          checkable: isCheckable(layer.group),
          text: `${it.name} ${it.where} ${loc.place} ${it.code ?? ''} ${layer.name}`.toLowerCase(),
        },
      ]
    })
    // Det gylne snitt sprer fargetonene godt. Grønt (85–175) er utelatt, for det betyr «funnet».
    return { ...layer, points, missing: items.length - points.length, color: layerColor(n) }
  })
  .filter((l) => l.points.length > 0)

const fixedLayers = placeLayers.map(({ id, name, icon }, n): MapLayer => ({
  id,
  group: 'Steder',
  name,
  icon,
  color: layerColor(sources.length + n),
  missing: 0,
  points: (places[id] as [string, string, number, number][]).map(([title, where, x, y], i) => ({
    key: `sted:${id}:${i}`,
    layer: id,
    x,
    y,
    name: title || 'Navn ikke kjent',
    where,
    precision: 'landemerke',
    checkable: false,
    text: `${title} ${where} ${name}`.toLowerCase(),
  })),
}))

export const mapLayers: MapLayer[] = [...itemLayers, ...fixedLayers]

export const layerById = new Map(mapLayers.map((l) => [l.id, l]))
export const totalMapPoints = mapLayers.reduce((n, l) => n + l.points.length, 0)
