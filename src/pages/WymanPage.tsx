import { href } from '../hooks/useRoute'
import { collectibles, itemId } from '../data/collectibles'
import { optionalSlug } from '../data/extras'
import { getLocation, type MapLocation } from '../data/mapLocations'
import type { Stop } from '../data/types'
import { StopsGuide } from '../components/StopsGuide'
import { Callout, H2, PageHeader } from '../components/ui'
import { Icon } from '../components/Icon'

/**
 * Alt om Wyman på ett sted: oppdragene han er med i, og alle stedene for Ultimate Edition-bilene.
 * Delene er samleobjekter i «Spesielle kjøretøy», så avhukingen deles med samleobjektsiden.
 */
const CAT = 'kjoretoy'
const cat = collectibles.find((c) => c.id === CAT)!

const starlet: MapLocation = { x: -5355, y: 3462, z: 5, precision: 'landemerke', place: 'Starlet Motel', photo: 'L304', photoOf: 'Starlet Motel' }
const mudClub: MapLocation = { x: -4007, y: 4756, z: 5, precision: 'landemerke', place: 'Thrillbilly Mud Club, Kelly County', photo: 'L512', photoOf: 'Thrillbilly Mud Club, Kelly County' }

const part = (idx: number, title: string): { stop: Stop; key: string } => ({
  stop: { title, text: cat.items[idx].where, loc: getLocation(itemId(CAT, idx)) },
  key: itemId(CAT, idx),
})

const route: { stop: Stop; key: string }[] = [
  { stop: { title: 'Starlet Motel: møt Wyman', text: 'Wyman bor på motellet i kapittel 2. Under Coffee Break tipser han deg om jobben til Billy (Thrillbillies).', loc: starlet }, key: 'wyman:starlet' },
  { stop: { title: 'Thrillbilly Mud Club: Dirt Track Race', text: 'Wyman inviterer Lucia hit. Kjør et Dirt Track Race, så låses Dominator-buggyen opp.', loc: mudClub }, key: 'wyman:mudclub' },
  part(7, "'67 Dominator Buggy (Paradise Garage)"),
  part(8, "'67 Transgressor, del 1"),
  part(1, "'67 Transgressor, del 2"),
  part(2, "'67 Transgressor, del 3"),
  part(9, "'70 Riata, del 1"),
  part(0, "'70 Riata, del 2"),
  part(4, "'70 Riata, del 3"),
  part(10, "'64 Mamba GT, del 1"),
  part(11, "'64 Mamba GT, del 2"),
  part(12, "'64 Mamba GT, del 3"),
  part(13, "'64 Mamba GT, del 4"),
  part(14, 'Reynolds Kit Car, del 1'),
  part(15, 'Reynolds Kit Car, del 2'),
  part(16, 'Reynolds Kit Car, del 3'),
  part(17, 'Reynolds Kit Car, del 4'),
  part(3, 'Reynolds Kit Car, del 5'),
  part(18, "'72 Deviant (Wyman's World Auto Salvage)"),
]

const missions: { name: string; chapter: string; what: string; to?: string }[] = [
  { name: 'Coffee Break', chapter: '2', what: 'Hovedoppdrag. Wyman tipser deg om Billy i kafeteriaen på Starlet Motel.', to: href('kapittel', '2', 'coffee-break') },
  { name: 'Thrillbillies', chapter: '2', what: 'Første jobb for Billy, etter tipset fra Wyman.', to: href('valgfritt', optionalSlug('Thrillbillies')) },
  { name: 'The Impaler', chapter: '3', what: 'Wyman sender SMS. Svar ham, så dukker bilbeslaget i Ambrosia opp på kartet.', to: href('valgfritt', optionalSlug('The Impaler')) },
  { name: 'Collect the Dominator Buggy', chapter: '2', what: 'Ultimate Edition. Hent buggyen i Paradise Garage etter Dirt Track Race på Mud Club.', to: href('biler', '67-vapid-dominator-buggy') },
  { name: 'Find Cars for Wyman', chapter: '2', what: 'Ultimate Edition. Skann vrakdelene til fem klassiske biler. Wyman bygger dem på skraphandelen.', to: href('valgfritt', optionalSlug('Find Cars for Wyman')) },
  { name: 'Toilet Talk', chapter: '2', what: 'Tilfeldig hendelse ved Starlet Motel: Wyman snakker med rørleggeren om toalettene. Ingen belønning.' },
]

const rewards: { name: string; how: string }[] = [
  { name: "'67 Vapid Dominator Buggy", how: 'Gratis, sammen med Paradise Garage i Watson Bay.' },
  { name: "Sirius Axanthic Transgressor ('67)", how: 'Tre deler i Port Gellhorn. Koster $1 500 å bygge.' },
  { name: "Vapid Survivor Riata ('70)", how: 'Tre deler i Mariana County.' },
  { name: "Declasse Endurance Mamba GT ('64)", how: 'Fire deler i Kelly County og Lummox County.' },
  { name: 'Reynolds Revival Kit Car', how: 'Fem deler, spredt over hele kartet.' },
  { name: "Schyster Born Free Deviant ('72)", how: 'Ingen deler. Wyman ringer når de fire andre er ferdige. Betal $1 000.' },
]

export function WymanPage({ done, onToggle }: { done: Set<string>; onToggle: (id: string) => void }) {
  const stops = route.map((r) => r.stop)
  const keys = route.map((r) => r.key)

  return (
    <div>
      <PageHeader back={{ href: href('biler'), label: 'Biler' }} eyebrow="Ultimate Edition · Kapittel 2 og utover" title="Wyman">
        Mekanikeren fra Starlet Motel som har en skraphandel ved Capri. Han setter deg i kontakt med Billy og bygger klassiske biler av
        vrakdeler du finner rundt i Leonida.
      </PageHeader>

      <div className="space-y-14">
        <Callout tone="accent" title="Bare i Ultimate Edition.">
          Oppdragene for Billy (Thrillbillies, The Impaler) har alle. Buggyen og bilsamlingen krever Ultimate Edition. Ingenting forsvinner, så du kan ta
          bilene når som helst, også etter hovedhistorien.
        </Callout>

        <section>
          <H2>Oppdrag</H2>
          <ul className="divide-y divide-line border-y border-line">
            {missions.map((m) => {
              const body = (
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[15px] font-medium text-ink">{m.name}</span>
                    <span className="rounded-full px-2 py-0.5 text-xs text-muted ring-1 ring-line">Kap. {m.chapter}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">{m.what}</span>
                </span>
              )
              return (
                <li key={m.name}>
                  {m.to ? (
                    <a href={m.to} className="group flex items-center gap-3 py-4">
                      {body}
                      <Icon name="right" className="size-4 shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-ink-soft" />
                    </a>
                  ) : (
                    <div className="py-4">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        <section>
          <H2>Alle stedene</H2>
          <p className="text-[17px] leading-relaxed text-ink-soft">
            Skann hver del med WAiNK. Når alle delene til en bil er skannet, betaler du Wyman i BuckMe og henter bilen på skraphandelen. Delene er de samme
            som under Samleobjekter → Spesielle kjøretøy, så avhukingen gjelder begge steder.
          </p>
          <StopsGuide stops={stops} keys={keys} done={done} onToggle={onToggle} />
        </section>

        <section>
          <H2>Bilene du får</H2>
          <ul className="divide-y divide-line border-y border-line">
            {rewards.map((r) => (
              <li key={r.name} className="py-4">
                <span className="block text-[15px] font-medium text-ink">{r.name}</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted">{r.how}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Navnene på de ferdige bilene er fra GTABase. Se også{' '}
            <a href={href('biler', 'wyman-s-classic-car-collection')} className="text-accent hover:underline">
              Wyman's Classic Car Collection
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
