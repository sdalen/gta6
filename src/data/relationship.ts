import type { MapLocation } from './mapLocations'

/**
 * Forholdet mellom Jason og Lucia og den kriminelle profilen. Begge avgjør hvilke slutter du kan få.
 * Satt sammen fra VICE, gta.guide, Rare Thief, AllThingsHow, gta6.house og gta6zoom (23. nov.–8. des. 2026).
 * Ingen kilde oppgir poengverdier, så rekkefølgen under er etter hva guidene anbefaler, ikke målt.
 */
export interface GuideBlock {
  title: string
  text?: string
  points: string[]
}

export const tree = {
  name: 'Old Goliath: skjær initialene i treet',
  intro:
    'Et stort banyantre med tau rundt i nordvestre del av Ambrosia. Jason og Lucia kan skjære et hjerte med «J + L» i stammen. Guidene kaller det en av de største enkeltboostene for forholdet. Det kan bare gjøres én gang.',
  loc: {
    x: -3359,
    y: 4243,
    z: 5,
    precision: 'landemerke',
    place: "Old Goliath, ved Magnolia Rd og Sycamore Ave, rett vest for Biff's Gun Supply, Ambrosia",
    note: 'punktet er hentet fra GTABase-kartet (WAiNK-landemerket Old Goliath)',
  } satisfies MapLocation,
  requirements: [
    'Jason og Lucia sammen, begge til fots. Se oppdragslisten for når de kan være sammen i fri roaming. Én guide sier at det åpnes etter Coffee Break i kapittel 2.',
    'En kniv i inventaret. Hvilken som helst kniv, og du trenger ikke holde den.',
  ],
  steps: [
    "Kjøp en kniv hos Biff's Gun Supply, rett øst for treet: Ammo & Equipment → Melee Weapons.",
    'Ta med partneren, så dere går sammen bort til treet. Rare Thief spilte som Lucia med Jason etter seg.',
    'Gå til siden av stammen der det allerede er skåret inn hjerter.',
    'Hold L2/LT for å se på de gamle initialene.',
    'Trykk Trekant/Y på «Carve». Kommer valget ikke, gå rundt til andre siden av stammen. Der skal det dukke opp etter at du har sett på initialene.',
    'Et rosa hjerte med pluss til høyre på skjermen betyr at forholdet gikk opp.',
  ],
  tips: [
    'Er «Carve» grå, mangler du kniv, eller du har ikke sett på initialene med L2/LT ennå.',
    'Alene får du ikke valget, eller det gir ingenting. Begge må være der.',
    'Skann treet med WAiNK mens du er der. Old Goliath er et av landemerkene.',
    'Ingen kilde oppgir hvor mye forholdet øker. gta6zoom regner det som ubekreftet.',
  ],
  sources: [
    'https://rarethief.com/how-to-carve-your-initials-in-the-ambrosia-tree-in-gta-vi/',
    'https://gta6.house/guides/gta-6-carve-initials-tree-old-goliath',
    'https://www.gta6zoom.com/en/easter-eggs/gta-6-jason-lucia-jl-tree-location/',
    'https://gta6playertracker.com/en/encyclopedia/secrets/jason-lucia-tree-initials',
  ],
}

export const relationship = {
  intro:
    'Fire nivåer: Running On Empty (1), Not So Hot (2), Crazy In Love (3) og Hot Together (4). Den beste slutten krever Hot Together. Hold høyre på D-paden for å se nivået, eller åpne Jason & Lucia i pausemenyen.',
  blocks: [
    {
      title: 'Raskest: ran og jobber sammen',
      points: [
        'Gjør Illegal Operations og ran av butikker og banker med begge to. VICE kaller det raskeste vei, og du tjener penger samtidig.',
        'Vis hengivenhet mellom stoppene: hold L2 for å sikte på partneren og trykk Firkant når «Affection» dukker opp. Gjør det med noen minutters mellomrom.',
        'Hold hender: hold R2 når valget kommer, og gå sammen i ca. 15 sekunder.',
      ],
    },
    {
      title: 'Engangsboost du ikke bør gå glipp av',
      points: [
        'Old Goliath: skjær initialene i treet (se over).',
        'Kapittel 1, før Coming Home: reparer huset til Jason, ta en frisørtime, kjøp halskjedet til Lucia og hent klærne hennes hos Andy. Forsvinner når Jason henter Lucia (bare gta.guide).',
        'Coming Home på The Rusty Anchor: dans med Lucia, stå opp for henne, og ikke glem drinken hun ber om.',
      ],
    },
    {
      title: 'Ting å gjøre sammen',
      points: [
        'Kajakk, dykking, svømming, sykling, fallskjerm, tur og strandtur.',
        'Minigolf, biljard, basket, treningssenter og Thrillbilly Mud Club.',
        'Dyreparken, dans på nattklubb, mat og drikke, klær, tilbehør og frisør.',
        'Hjemme: si hei, sitt i sofaen sammen og legg dere samtidig.',
      ],
    },
    {
      title: 'Ikke gjør dette',
      points: [
        'Ignorere samtaler og meldinger når dere er hver for dere.',
        'Gå fra partneren midt i en tur eller en kjøretur.',
        'Være lenge fra hverandre. Forbes advarer om at splittelsen i kapittel 3 kan koste deg.',
      ],
    },
  ] as GuideBlock[],
  rules: [
    'Begge må gjøre en innsats. Gjør bare den ene jobben, stopper det på Crazy In Love (VICE og gta.guide).',
    'Det finnes ingen egen date-meny. Alt dere gjør sammen teller.',
    'Troféet Hot Together krever at dere rister av dere fire stjerner sammen (VICE).',
  ],
  sources: [
    'https://www.vice.com/en/article/how-to-get-hot-together-in-gta-6/',
    'https://gta.guide/gta-6/guides/romance-relationships',
    'https://games.gg/grand-theft-auto-vi/guides/gta-6-jason-and-lucia-relationship/',
    'https://www.forbes.com/sites/paultassi/2026/11/25/how-to-keep-jason-and-lucias-relationship-level-from-dropping-in-gta-6/',
  ],
}

export const profile = {
  intro:
    'Fem nivåer: Professional, Hardened, Violent, Psycho og Irredeemable. Jason og Lucia har hver sin profil. Den beste slutten krever Professional på begge (Rare Thief mener Hardened holder). Violent eller verre gir en dårlig slutt.',
  blocks: [
    {
      title: 'Raskest ned til Professional',
      points: [
        'Spill Illegal Operations på nytt i et gjemmested du har ryddet før, og få både «Non-Lethal» og «Clean Getaway» i samme runde (VICE).',
        'Bruk lyddemper og Focus, og skyt på de gule målene som slår folk ut uten å drepe dem.',
        'Gule bonuser trekker mot Professional: Clean Getaway, Non-Lethal, Undetected, Restrained, Low Casualties og Fully Interrogated.',
        'Mat løshunder og -katter: kjøp Pet Snacks på bensinstasjon eller dagligvare, hold L2, velg «Praise» og så «Feed». Gir mer enn å klappe (VICE).',
        'Hjelp folk i tilfeldige hendelser.',
        'Én guide sier at fem rene ran på 20 minutter tok profilen fra Hardened til Professional.',
      ],
    },
    {
      title: 'Dette drar profilen opp',
      points: [
        'Drepe politi.',
        'Angripe sivile som flykter, eller drepe forsvarsløse sivile.',
        'Drepe kjæledyr eller sårbare dyr.',
        'Gjøre ferdig fiender som allerede er slått ut.',
        'Selvforsvar og trusler teller ikke.',
      ],
    },
  ] as GuideBlock[],
  rules: [
    'Irredeemable er permanent. Eneste vei tilbake er en lagring fra før.',
    'Når ansiktet på Psycho-bildet sprekker og spillet sier at du er nær Irredeemable: stopp med en gang. Fra Psycho kan du fortsatt komme ned.',
    'Hold høyre på D-paden for en rask titt, eller se Pause → Jason & Lucia → Criminal Profile.',
    'Spillet sier at profilen endrer seg over tid, men ingen kilde har bekreftet at det hjelper å bare vente.',
  ],
  sources: [
    'https://www.vice.com/en/article/gta-6-how-to-lower-criminal-profile/',
    'https://rarethief.com/gta-vi-criminal-profile-how-to-get-back-to-professional/',
    'https://allthings.how/gta-6-criminal-profile-explained/',
  ],
}
