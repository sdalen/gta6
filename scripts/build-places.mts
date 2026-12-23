/**
 * Lager src/data/places.json: butikker, mat, transport og andre faste steder til det store kartet.
 * Kilde: GTA VI Landmarks Data (CC BY 4.0), https://map.gtadb.org. Vi har valgt ut, gruppert og avrundet dataene.
 *
 * Bruk: node scripts/build-places.mts <sti til map/data/6/landmarks.json fra github.com/rolux/gtadb.org>
 */
import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]
if (!file) throw new Error('Mangler sti til landmarks.json')

type Landmark = [label: string, xy: number[], unknown, unknown, unknown, unknown, tags: string[], ...unknown[]]
const landmarks = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Landmark>

/** Kartlag og merkene som hører til. Et sted havner bare i det første laget som passer. */
const layers: [id: string, tags: string[], name?: RegExp][] = [
  ['trygghus', ['#safehouse']],
  ['vaapenbutikk', ['#guns']],
  ['verksted', ['#modshop', '#paynspray', "#pay'n'spray"]],
  ['bensin', ['#gas', '#carwash']],
  ['noedetat', ['#police', '#jail', 'hospital'], /\bfire station\b/i],
  ['klaer', ['#casual', '#formal', '#sportswear', '#shoes', '#souvenirs', '#thrift', '#bargain']],
  ['frisor', ['#hair', '#tattoos']],
  ['elektronikk', ['#electronics']],
  ['bar', ['#bar', '#beer', '#nightclub', '#stripclub']],
  ['mat', ['#food', '#fastfood', '#streetfood', '#deli', '#ice']],
  ['dagligvare', ['#convenience', '#liquor']],
  ['kollektiv', ['#train', '#metro', '#metromover', 'ferry']],
  ['fly-havn', ['#airport', 'marina']],
  ['parkering', ['#garage']],
  ['sport', ['#golf', '#tennis', '#racetrack']],
]
const skip = ['demolished', 'closed', 'unconfirmed', 'uncomfirmed', '//not-on-the-map', '//may-not-exist']

const out: Record<string, [name: string, where: string, x: number, y: number][]> = Object.fromEntries(layers.map(([id]) => [id, []]))
for (const [label, xy, , , , , tags] of Object.values(landmarks)) {
  if (xy?.length !== 2 || !xy.every(Number.isFinite) || tags.some((t) => skip.includes(t))) continue
  const [first, ...rest] = label.split(',').map((p) => p.trim())
  const layer = layers.find(([, want, re]) => want.some((t) => tags.includes(t)) || re?.test(first))
  if (!layer) continue
  const [x, y] = xy.map(Math.round)
  const name = first.replace(/^"|"$/g, '')
  const list = out[layer[0]]
  // Samme sted kan være registrert flere ganger (flere bilder av samme bygning).
  if (name !== '?' && list.some((p) => p[0] === name && Math.hypot(p[2] - x, p[3] - y) < 15)) continue
  list.push([name === '?' ? '' : name, rest.filter((r) => !/[?_]/.test(r)).join(', '), x, y])
}
writeFileSync('src/data/places.json', JSON.stringify(out))
let n = 0
for (const [id, l] of Object.entries(out)) {
  n += l.length
  console.log(id, l.length, 'uten navn:', l.filter((p) => !p[0]).length)
}
console.log('totalt', n)
