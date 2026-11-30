import { chapters } from './chapters'
import { collectibles, itemId } from './collectibles'
import { optionalMissions, optionalSlug } from './extras'
import type { Mission, OptionalMission } from './types'
import { href } from '../hooks/useRoute'
import { missionChains } from './chains'

/** Ting som blir utilgjengelige når et bestemt hovedoppdrag starter. */
export interface Reminder {
  key: string
  label: string
  kind: string
  /** Forklaring eller sted, vist under navnet. */
  detail?: string
  to?: string
  /** Nøkkel i fremdriften, så tingen kan hukes av. */
  doneKey: string
  /** Gjelder et senere oppdrag i samme kjede (navn), men må gjøres før kjeden starter. */
  forMission?: string
}

const missionInfo = new Map<string, { mission: Mission; chapter: string; order: number }>()
const storyOrder: string[] = []
for (const c of chapters)
  for (const m of c.missions) {
    missionInfo.set(m.id, { mission: m, chapter: c.number, order: storyOrder.length })
    storyOrder.push(m.id)
  }

const byMission = new Map<string, Reminder[]>()
const add = (missionId: string, r: Reminder) => byMission.set(missionId, [...(byMission.get(missionId) ?? []), r])

// Forberedelser som ikke er samleobjekter: kort tittel og forklaring på hva og hvorfor.
// Nøkkelen er posisjonen i listen. Fjernede punkter blir stående som null, så lagret fremdrift ikke forskyves.
const prep: Record<string, ({ label: string; detail: string } | null)[]> = {
  'tourist-trap': [
    {
      label: 'Spar $5 000 i Family Savings',
      detail:
        'Anbefalt. Sparemålet på $5 000 hever grensen på brukskontoen til $15 000. Etter Tourist Trap starter Lucia på $0, mens Jason beholder BuckMe-saldoen opp til $10 000, så sett pengene inn på Jason.',
    },
    {
      label: 'Kjør rundt på Key Lento',
      detail:
        'Kapittel 1 foregår på Key Lento. Ta de tilfeldige hendelsene du kommer over der (personer som trenger hjelp, småjobber). Noen kan være borte etter Tourist Trap.',
    },
    {
      label: 'Lag en ekstra lagring i spillet',
      detail:
        'Lagre manuelt i en ny lagringsplass, ikke over autolagringen. Da kan du laste den senere og ta noe du gikk glipp av før Tourist Trap.',
    },
    {
      label: 'Key Lento blir stengt en stund',
      detail:
        'Etter Tourist Trap er Key Lento låst i flere timer av kapittel 2. Bare én kilde (VGC). Gjør ferdig det du vil der først.',
    },
  ],
  'checking-out': [
    // Var «Selg stjålne ting til Dunk». Ikke nødvendig: Yasmani og Tyrone i kapittel 3 betaler mer.
    null,
    {
      label: 'Ha minst $15 000 i banken og lagre',
      detail: 'Motellet slutter å være hjemmet ditt etter Checking Out. Sett inn pengene og lagre manuelt i en ny lagringsplass.',
    },
  ],
  'the-cartel-heist': [
    { label: 'Selg stjålne ting', detail: 'Noen av kjøperne av tyvegods forsvinner for godt etter dette oppdraget.' },
    { label: 'Sett inn alle kontanter og lagre', detail: 'Kontanter du har på deg kan du miste. Sett alt i banken og lagre manuelt i en ny lagringsplass.' },
  ],
  'vcia-takedown': [
    { label: 'Fullfør sidejobber med timeglass', detail: 'Jobber med timeglass-ikon på kartet forsvinner hvis du venter. Ta dem før VCIA Takedown.' },
    { label: 'Lag en ekstra lagring i spillet', detail: 'Lagre manuelt i en ny lagringsplass, så du kan gå tilbake hvis noe går galt.' },
    {
      label: 'Vent med That\'s Where the Money Is…',
      detail:
        'Det oppdraget fra Yasmani kommer etter VCIA Takedown. Tar du det tidlig, hopper spillet over Steal the Gold Blammer og Yasmani\'s Bank Jobs. Det påvirker ikke 100 %, men du går glipp av pengene.',
    },
  ],
  'the-end-of-the-road': [
    {
      label: 'Lagre før siste oppdrag',
      detail: 'Spillet har flere slutter og ingen omspilling av oppdrag. Lagre i en ny lagringsplass, så kan du se de andre sluttene.',
    },
  ],
}
for (const [mission, lines] of Object.entries(prep))
  lines.forEach((line, i) => {
    if (line) add(mission, { key: `husk:${mission}:${i}`, label: line.label, detail: line.detail, kind: 'Forberedelse', doneKey: `husk:${mission}:${i}` })
  })

// Ting du får inne i selve oppdraget. Vises for seg, ikke som noe du må gjøre før du starter.
const duringByMission = new Map<string, Reminder[]>()

for (const cat of collectibles) {
  cat.items.forEach((item, idx) => {
    const key = itemId(cat.id, idx)
    const r = { key, label: item.name, detail: item.where, kind: cat.name, to: href('samle', cat.id, String(idx)), doneKey: key }
    if (item.before) add(item.before, r)
    if (item.during) duringByMission.set(item.during, [...(duringByMission.get(item.during) ?? []), r])
  })
}

export function duringFor(missionId: string): Reminder[] {
  return duringByMission.get(missionId) ?? []
}
for (const o of optionalMissions) {
  if (!o.before) continue
  const key = `valgfritt:${o.name}`
  add(o.before, { key, label: o.name, detail: o.note, kind: 'Valgfritt oppdrag', to: href('valgfritt', optionalSlug(o.name)), doneKey: key })
}

// Oppdrag som går rett over i hverandre: frister for de senere oppdragene gjelder fra første oppdrag i kjeden.
for (const chain of missionChains) {
  const [head, ...rest] = chain.missions
  if (!missionInfo.has(head)) continue
  for (const id of rest) {
    const info = missionInfo.get(id)
    for (const r of byMission.get(id) ?? []) add(head, { ...r, key: `${r.key}@${head}`, forMission: info?.mission.name ?? id })
  }
}

export function remindersFor(missionId: string): Reminder[] {
  return byMission.get(missionId) ?? []
}

/** Valgfrie oppdrag som dukker opp etter dette hovedoppdraget. */
export function unlockedBy(missionId: string): OptionalMission[] {
  return optionalMissions.filter((o) => o.appearsAfter === missionId)
}

/** Neste hovedoppdrag (ikke fullført) som låser noe du ikke har gjort, med det som gjenstår. */
export function nextDeadline(done: Set<string>) {
  const candidates = [...byMission.keys()]
    .map((id) => ({ id, info: missionInfo.get(id)! }))
    .filter(({ id, info }) => info && !done.has(id))
    .sort((a, b) => a.info.order - b.info.order)
  for (const { id, info } of candidates) {
    const all = remindersFor(id)
    const open = all.filter((r) => !done.has(r.doneKey))
    if (!open.length) continue
    // Hovedoppdrag du ikke har fullført før fristoppdraget.
    const missionsBefore = storyOrder.slice(0, info.order).filter((m) => !done.has(m)).length
    return { mission: info.mission, chapter: info.chapter, all, open, total: all.length, missionsBefore }
  }
  return null
}
