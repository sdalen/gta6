import data from './glitches.json'
import type { MapLocation } from './mapLocations'
import type { MapPoint } from '../components/MapCrop'

/**
 * Pengeglitcher og utnyttelser. Satt sammen fra flere guider og Reddit 24. nov. 2026, rett etter første oppdatering
 * (01.002.002). Status sjekket mot 1.003.001 (8. des. 2026). Rockstar kan fjerne glitcher i nye oppdateringer, så status kan endre seg.
 */
export interface Glitch {
  id: string
  name: string
  status: 'virker' | 'patchet' | 'usikkert'
  patchNote?: string
  platforms?: string
  unlock?: string
  payout?: string
  perHour?: string
  requirements?: string[]
  location: { place: string; area: string; detail: string }
  /** Flere kart under «Hvor», f.eks. hvor du går ut av glitchen eller alle stedene den virker. */
  maps?: { title: string; text: string; loc: MapLocation; points?: MapPoint[] }[]
  steps: string[]
  risks?: string[]
  tips?: string[]
  sources?: string[]
  /** Ikke en ekte glitch, men noe som ofte kalles det. */
  myth?: boolean
}

export const glitches = data as unknown as Glitch[]

export const statusText: Record<Glitch['status'], string> = {
  virker: 'Virker',
  patchet: 'Fjernet',
  usikkert: 'Usikker',
}

/** Regler som gjelder alle pengetriks. */
export const glitchRules = [
  'Når kapittel 2 starter, forsvinner kontantene du bærer, saldoen på BuckMe-brukskontoen og gjemmestedet under gulvet. Bare Family Savings (inntil $5 000) blir med, så vent til kapittel 2 med å farme.',
  'Før kapittel 4 har BuckMe en grense for saldo. Hold hvert salg under $100 000, ellers kan betalingen låse seg.',
  'Brian og Donnie betaler senere, i postkassen ved huset til Jason. Donnie slutter å kjøpe etter oppdraget Swamped.',
  'Lag en ekstra lagring før du prøver en glitch. Ingen kilder melder om ødelagte lagringer, men det er billig forsikring.',
]
