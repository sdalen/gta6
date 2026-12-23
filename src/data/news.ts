import { href } from '../hooks/useRoute'
import { chapters } from './chapters'
import { optionalMissions, optionalSlug } from './extras'
import { collectibles } from './collectibles'
import { cars } from './cars'
import { glitches } from './glitches'

/**
 * Hva som er nytt eller endret i appen. Merkene «Nytt» og «Oppdatert» vises i listene i NEW_DAYS dager etter datoen.
 * Ny oppdatering: legg til en ny blokk øverst i `updates`. Samleobjekter angis som indeksområder ([fra, til], begge med),
 * fordi nye ting alltid legges bakerst.
 */
export type NewsKind = 'ny' | 'oppdatert'

interface Update {
  date: string
  title: string
  summary: string
  missions?: { ny?: string[]; oppdatert?: string[] }
  optional?: { ny?: string[]; oppdatert?: string[] }
  cars?: { ny?: string[]; oppdatert?: string[] }
  glitches?: { ny?: string[]; oppdatert?: string[] }
  /** Kategorier som er helt nye. */
  newCategories?: string[]
  /** Nye samleobjekter per kategori: [første indeks, siste indeks]. */
  newItems?: Record<string, [number, number]>
  /** Endrede samleobjekter per kategori. */
  updatedItems?: Record<string, number[]>
  /** Andre endringer som ikke hører til én ting. */
  other?: { text: string; to?: string }[]
}

export const NEW_DAYS = 21

export const updates: Update[] = [
  {
    date: '2026-12-23',
    title: 'Kart over alt',
    summary: 'Alle samleobjekter, ran, biler og glitcher med kjent posisjon ligger nå på ett kart. Du kan også slå på butikker, mat, bensin, verksteder, transport og andre faste steder. Slå kategorier av og på, søk etter navn eller sted, skjul det du har funnet, og huk av rett på kartet.',
    other: [{ text: 'Åpne kartet.', to: href('kart') }],
  },
  {
    date: '2026-12-21',
    title: 'Nancy-mysteriet og WAiNK-kart',
    summary: "Nancys garasje har fått hele mysteriet steg for steg: telefonen fra det ukjente nummeret ved mobilmasten i Manifest Canyon, fire døgns venting, koden 6156 på datamaskinen, Nancys Crawler i garasjen, liket og opptaket i huset, og den uløste koden 7522. WAiNK-skanningene har fått et oversiktskart med alle 101 punktene med kjent posisjon. Huker du av en, får den grønn hake på kartet.",
    updatedItems: { paaskeegg: [13] },
    other: [{ text: 'Oversiktskart over alle WAiNK-skanningene.', to: href('samle', 'waink') }],
  },
  {
    date: '2026-12-19',
    title: 'Beste slutt og finalen steg for steg',
    summary: 'Unfinished Business forklarer steg for steg hva du må gjøre for den beste slutten: forholdet, profilene, $2 000 000 i Family Savings, Abes honorar og når du skal velge Postpone. Protective Custody og The End of the Road har fått alle stegene fram til valget på broen.',
    missions: { oppdatert: ['unfinished-business', 'protective-custody', 'the-end-of-the-road'] },
  },
  {
    date: '2026-12-16',
    title: 'Giorgios Zorrusso',
    summary: "Ny bil: Giorgios Granforma Zorrusso står i Sky Garage i penthouse-leiligheten i Pegassi Residences, Tequesta Retreat. Kapittel 5. Hopp i fallskjerm fra helikopter ned på racerbanen og gå inn utenfra. Med kartpunkt.",
    cars: { ny: ['giorgio-granforma-zorrusso'] },
  },
  {
    date: '2026-12-16',
    title: 'Bankhvelv og Squalo før Sunset',
    summary: 'To nye påminnelser før Sunset: lås opp de 8 bankhvelvene (opptil ca. $205 000 hver) og sjekk Squalo-båten ved Y Hotel (Ultimate Edition).',
    missions: { oppdatert: ['sunset'] },
  },
  {
    date: '2026-12-16',
    title: 'Suite 701 og sykkelen til KD før Sunset',
    summary: "Ny påminnelse før Sunset: suite 701 på Y Hotel og concierge-tjenesten er borte når du henter beskjeden i resepsjonen. Dre'Quan's Gift: registrer SFB 1000 hos Pay 'n' Spray (ca. $3 150) så du beholder den.",
    missions: { oppdatert: ['sunset'] },
    optional: { oppdatert: ["Dre'Quan's Gift"] },
  },
  {
    date: '2026-12-15',
    title: 'Kartpunkt for flamingoene på Belpoint',
    summary: 'De seks kokainflamingoene på Belpoint har fått kartpunkt ved festscenen sørøst på øya. Nytt tips: kom dit med helikopter. Ifølge et spillertips kan både Jason og Lucia hente kokain fra de samme flamingoene, men det er ikke bekreftet.',
    updatedItems: { flamingoer: [12, 13, 14, 15, 16, 17] },
  },
  {
    date: '2026-12-15',
    title: 'Pool Day og Eddie Acosta forklart',
    summary: "Pool Day har ingen markør. Tipset forklarer nå steg for steg hvordan oppdraget starter (balkongen etter Another Life) og at du treffer Eddie Acosta i bassengbaren. Attend Eddie Acosta's Party har fått kartpunkt i Heathcliff Heights og råd om hva du gjør hvis SMS-en ikke kommer. Ny påminnelse før Sunset.",
    missions: { oppdatert: ['pool-day', 'sunset'] },
    optional: { oppdatert: ["Attend Eddie Acosta's Party"] },
  },
  {
    date: '2026-12-13',
    title: 'Ny pengeglitch: kokain i bilvraket i sumpen',
    summary: 'Ny glitch som virker: kokainen i et bilvrak i sumpen kommer tilbake når du løper et kort stykke unna. Ca. $3 600 per runde på 30–40 sekunder, altså rundt $320 000–430 000 i timen før salgsturene. Med kartpunkt i sumpen mellom Hamlet og Key Lento, nordøst for Cottonmouth Lake.',
    glitches: { ny: ['swamp-wreck-cocaine-respawn'] },
  },
  {
    date: '2026-12-11',
    title: 'Fire nye Vice City-referanser',
    summary: 'Nye påskeegg: Domestobot fra Vice City Stories i Salton (gi ham fingeren, så får du ca. $3 000 og Crowex-klokka), Ocean View Hotel, det første safehouset til Tommy, Love Fist-klistremerket på Starlet Motel og radiokanalen Flash FM.',
    newItems: { paaskeegg: [65, 68] },
  },
  {
    date: '2026-12-11',
    title: 'Vice City-portalen steg for steg og Big Cat Furia',
    summary: "Vice City-portalen har fått hele oppskriften: spaken og TV-en i Badger-tårnet, alle 12 transformatorstasjoner med knapp og sted, meldingen «U-235 REACTOR2 19-06», Malibu Club og Kent Paul, og hva som nullstiller kjeden. Belønningen er skjorta og motorsykkelen til Tommy. Ny bil: Big Cat Furia i innkjørselen til Vercetti Estate på Starfish Island.",
    cars: { ny: ['big-cat-furia'] },
    updatedItems: { paaskeegg: [15, 64] },
  },
  {
    date: '2026-12-11',
    title: 'Villaen til Tommy Vercetti',
    summary: 'Nytt påskeegg: Vercetti Estate, villaen til Tommy Vercetti fra Vice City, står i nordøstenden av Starfish Island. Du kan gå rundt på eiendommen, men dørene er låst, så interiøret kan bare ses gjennom vinduene. Med kartpunkt.',
    newItems: { paaskeegg: [64, 64] },
  },
  {
    date: '2026-12-11',
    title: 'Nye glitch-statuser, bilduplisering, privatfly og sju nye påskeegg',
    summary: "Stash Bag-glitchen er bekreftet fjernet også på PS5, og Apollo Aggregates-glitchene regnes som fjernet siden 30. november. Bag-glitch 2.0 og drone-god mode virker fortsatt etter 1.003.001. Drone-glitchen har fått oppdaterte steg og tips om å rane banker uten politi. Ny glitch: bilduplisering med to garasjer og Scooter Bros (usikker). Nye kjøretøy: Cellerica Shamal-privatflyet, gull-Toros, Akane med anime-lakk og Marthas Vamos fra Bonnie og Clyde. Sju nye påskeegg, blant dem Liberty City-postkortet, lasteskipet Platypus IV og Gliding Man.",
    glitches: { ny: ['car-duplication-scooter-bros'], oppdatert: ['stash-bag-duplication', 'stash-bag-handover', 'apollo-aggregates-save-and-reload-glitch', 'apollo-aggregates-character-swap-glitch', 'drone-god-mode'] },
    cars: { ny: ['cellerica-shamal', 'pegassi-lustrous-toros', 'declasse-akane', 'marthas-vamos'] },
    newItems: { paaskeegg: [57, 63] },
  },
  {
    date: '2026-12-11',
    title: 'Cotton Candy Devanity og stash bags hos NPC-er',
    summary: "Ny bil: den rosa '59 Devanity i flamingohuset nord for Flamingo Island. Nytt tips: stash bags kan også finnes hos NPC-er, for eksempel i krasjede biler. Vice Vinyl Coquette har fått et ubekreftet tips om bager i bagasjerommet.",
    cars: { ny: ['albany-cotton-candy-devanity'], oppdatert: ['invetero-vice-vinyl-coquette'] },
    other: [{ text: 'Nytt tips: stash bags hos andre.', to: href('tips') }],
  },
  {
    date: '2026-12-11',
    title: 'Ny bag-glitch etter 1.003.001',
    summary: 'Stash Bag Duplication 2.0: gi bagen til partneren, ta dekning mot en bil og gi den igjen før den er av skulderen. Steg for steg, også for klassisk kontroll. Virker ikke for alle, så den står som usikker.',
    glitches: { ny: ['stash-bag-handover'], oppdatert: ['stash-bag-duplication'] },
  },
  {
    date: '2026-12-10',
    title: 'Ni nye biler, blant dem Jasons gamle Ganado',
    summary: "Jasons '70 Vapid Ganado står i McClane Garage bak Big Shots i East Hamlet, men porten åpnes først etter historien. Nye unike biler: Class Act Comet, Valiant Tempesta, Teniente Mañana, Truth & Justice Caracara, Pink Gin Tulip, Vice Vinyl Coquette, Gold Rush Tempesta og Enforcer Coquette. Ny garasje: McClane Garage.",
    cars: { ny: ['jasons-ganado', 'pfister-class-act-comet', 'pegassi-valiant-tempesta', 'albany-teniente-manana', 'vapid-truth-justice-caracara', 'declasse-pink-gin-tulip', 'invetero-vice-vinyl-coquette', 'pegassi-gold-rush-tempesta', 'invetero-enforcer-coquette'] },
  },
  {
    date: '2026-12-10',
    title: 'Ny bil: Granforma Tsunami Zorrusso',
    summary: 'Skuddsikker superbil i en villagarasje sørligst i Peacock Estates. Krever Key Cloner (kapittel 3) og koster $87 400 å registrere. Guidene er uenige om nøyaktig villa.',
    cars: { ny: ['granforma-tsunami-zorrusso'] },
  },
  {
    date: '2026-12-10',
    title: 'Ny side: Forhold og profil',
    summary: 'Treet Old Goliath i Ambrosia der Jason og Lucia skjærer initialene sine, steg for steg og med kart. Pluss de raskeste måtene å få forholdet opp til Hot Together og profilen ned til Professional. Vanessas Growler har fått riktig sted (La Perle, ved Auntie\'s Place) og frist: hent den i kapittel 3.',
    cars: { oppdatert: ['vanessas-growler'] },
    other: [{ text: 'Forhold og profil: treet, Hot Together og Professional.', to: href('forhold') }],
  },
  {
    date: '2026-12-10',
    title: 'Hva du beholder etter rulleteksten',
    summary: 'Etter rulleteksten står du ved døren til Abe, rett før Protective Custody. Biler, garasjer, eiendom og våpen beholder du. Brukskontoen tømmes først i Protective Custody, så den skal trolig være som den var ved døren (ikke bekreftet). De $150 000 til Abe kommer ikke tilbake. Ny påminnelse: lagre manuelt ved døren.',
    missions: { oppdatert: ['unfinished-business', 'protective-custody', 'the-end-of-the-road'] },
  },
  {
    date: '2026-12-09',
    title: 'Kart for drone-glitchen',
    summary: 'God mode med drone har fått kart: varebilen i Washington Beach, bensinstasjonen der du går ut, og alle de 14 Top Fun Drones-varebilene.',
    glitches: { oppdatert: ['drone-god-mode'] },
  },
  {
    date: '2026-12-09',
    title: 'God mode med drone',
    summary: 'Ny glitch: med drone-trikset ved Top Fun Drones tåler du alt. Steg for steg både for å starte og avslutte den via en bensinstasjon. Ubekreftet etter 1.003.001.',
    glitches: { ny: ['drone-god-mode'] },
  },
  {
    date: '2026-12-09',
    title: 'Headliners flyttet til rett før VCIA Takedown',
    summary: "Headliners kommer etter Fully Catered, ikke etter Child's Play. Det åpnes når Watch It og Fresh Evidence og alle forberedelsene til ranet er gjort. Nytt steg: Heist Plans in Place, ventemarkøren «Heist Planning» på kartet.",
    missions: { ny: ['heist-plans-in-place'], oppdatert: ['headliners'] },
  },
  {
    date: '2026-12-08',
    title: 'Bedre steder for Jugular og Cypher',
    summary: 'Randy\'s Wish List: garasjen i Belville har den unike Bloodless Jugular, som ikke alltid står der. Kartet viser nå en vanlig Jugular i en oppkjørsel i Belville, med flere steder i teksten. Cypher-punktet er flyttet fra varianten med banelakk til en vanlig Cypher hos Übermacht-forhandleren i Southside.',
    optional: { oppdatert: ["Randy's Wish List"] },
  },
  {
    date: '2026-12-08',
    title: 'Stash Bag-glitchen er fjernet',
    summary: 'Etter 1.003.001 virker ikke Stash Bag Duplication lenger. Insider Gaming testet selv på Xbox Series X, og flere spillere melder det samme: bagen kan slippes og plukkes opp, men innholdet dobles ikke. Patch-notatene nevner det ikke, og PS5 er ikke bekreftet ennå. Stash Bag Overfill og Trunk Bag Counter kan også være borte.',
    glitches: { oppdatert: ['stash-bag-duplication', 'stash-bag-overfill', 'trunk-bag-counter-glitch'] },
  },
  {
    date: '2026-12-08',
    title: 'Oppdatering 1.003.001 er ute',
    summary: 'Rockstar slapp 1.003.001 (PS5) / 1.0.3.1 (Xbox) 8. desember. Den retter feil i Fully Catered, Power Play og The Cartel Heist og gjør autolagringen mer stabil. Patch-notatene nevner ingen pengeglitcher, og Stash Bag-glitchen virket etter forrige oppdatering. Ingen har testet glitchene etter denne ennå.',
    missions: { oppdatert: ['fully-catered', 'power-play', 'the-cartel-heist'] },
    other: [
      { text: 'Glitch-siden viser nå status etter 1.003.001.', to: href('glitcher') },
    ],
  },
  {
    date: '2026-12-08',
    title: 'Garasjene på Y Hotel og Domestic Timbers er avklart',
    summary: 'Y Hotel (rom 701) har ingen egen garasje. De gamle bilene dine flyttes til Thompson Court Garage. Domestic Timbers ligger i Balsero og har plass til én bil.',
    other: [
      { text: 'Garasjelisten på bilsiden er rettet for Y Hotel og Domestic Timbers.', to: href('biler') },
    ],
  },
  {
    date: '2026-12-08',
    title: 'Hovedoppdragene er gjennomgått, og de fleste har fått kart',
    summary: 'Alle hovedoppdragene er sjekket mot oppdaterte guider. 96 oppdrag har fått nye eller rettede steg, tips, valg eller figurer, og 63 viser nå på kartet hvor de starter. Viktigst: etter Tourist Trap mister du saldoen på BuckMe-brukskontoen, ikke bare kontantene. Bare Family Savings (inntil $5 000) blir med. Sunset er point of no return i kapittel 4. Flere frister under «Husk før du starter» er nye eller rettet, blant annet Ring the Bell!, Vanessa\'s Growler og Race Against Yago.',
    missions: { ny: [
        'pay-abes-fee', 'call-nate',
      ], oppdatert: [
        'gone-fishing', 'gear-up', 'lab-fees', 'just-a-scratch', 'unwanted-attention', 'pipework', 'hey-arnold', 'island-dreams', 'coming-home', 'clean-up-after-donnie', 'buck-me', 'down-to-earth', 'day-release', 'clear-skies', 'building-a-life', 'swamped', 'don-gone', 'recalibration', 'tourist-trap', 'home-sweet-home', 'discharge-time', 'whats-in-the-bag', 'play-nurse', 'ambulance-chaser', 'overnight-charges', 'just-moved-in', 'girls-trip', 'moses', 'how-do-i-look', 'got-pills', 'daily-driver', 'behind-on-payments', 'slam-dunk', 'breakfast-run', 'coffee-break', 'prepare-for-vice-city', 'afternoon-delight', 'checking-out', 'welcome-to-vice-city', 'dealers-choice', 'meet-the-heders', 'dubious-provenance', 'mami-knows-best', 'here-kitty-kitty', 'send-money-to-lorena', 'car-service', 'send-more-money-to-lorena', 'top-billing', 'first-impressions', 'caught-slipping', 'crosstown-traffic', 'credit-check', 'clonin-keys', 'sinfrontera-national-bank', 'security-expert', 'ride-or-die', 'heist-planning', 'company-property', 'the-missing-link', 'safe-word', 'hidden-charges', 'bricked-up', 'south-leonida-real-estate', 'the-cartel-heist', 'ocean-beach', 'another-life', 'pool-day', 'company-cars', 'lawyer-up', 'party-hard', 'photo-shoot', 'making-gainz', 'blood-sweat-and-gear', 'too-much-baggage', 'watch-it', 'cash-injections', 'amateur-hour', 'dirty-work', 'fresh-evidence', 'power-play', 'childs-play', 'headliners', 'delivery-method', 'team-building', 'fully-catered', 'vcia-takedown', 'sunset', 'starting-from-zero', 'bird-in-the-hand', 'taking-liberties', 'doggie-bag', 'vc-baby', 'operation-savage-glory', 'honest-abe', 'unfinished-business', 'protective-custody',
      ] },
    optional: { ny: [
        'Ring the Bell!', 'Find the Lost Drugs', 'Collect the Dominator Buggy', 'Collect Felipe\'s Gift', 'Dre\'Quan\'s Gift',
      ], oppdatert: [
        'Get Shirley\'s Rum', 'Steal the Scooter', 'Catch a Bigger Fish', 'Search the Dive Sites', 'Thrillbillies', 'Impounded Vehicle', 'Dunk\'s Robbery Tips', 'Pick Up a Gun', 'Check Out McKittrick Farm', 'Find Cars for Wyman', 'Race Against Yago', 'Yasmani\'s Jewelry Jobs', 'Attend Eddie Acosta\'s Party', 'Bad Driver!', 'That\'s Where the Money Is...', 'Yasmani\'s Bank Jobs',
      ] },
    other: [
      { text: 'Oppdragslisten i kapittel 4 og 5 viser nå når Jason og Lucia kan være sammen ute, og når de ikke kan. Forholdet mellom dem avgjør hvilke slutter du kan få.', to: href('kapittel', '4') },
      { text: 'South Leonida Real Estate er flyttet rett etter Mami Knows Best. Meldingen fra Mia kan ta mange spilldager, og ranet åpner seg ikke før oppdraget er gjort.' },
      { text: 'Reglene for pengetriks er rettet: BuckMe-brukskontoen blir tømt når kapittel 2 starter.', to: href('glitcher') },
    ],
  },
  {
    date: '2026-12-08',
    title: 'Nøyaktige kartpunkter for over 1 100 ting',
    summary: '43 påskeegg har fått kartpunkt. Alle 130 stunt jumps, nesten alle samlekort og WAiNK-punkter, alle våpen, ran, treningssentre og skytebaner har fått nøyaktige punkter fra GTABase. Før var de anslått ut fra stedsnavn. Der teksten vår og GTABase beskriver ulike steder, har vi beholdt det gamle punktet.',
    updatedItems: {
      stunts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129],
      kort: [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 174, 175, 176, 179, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 266, 267, 268, 269, 270, 271, 272, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 436, 437, 438, 439, 440, 441, 442, 443, 444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 455, 456, 457, 458, 459, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482],
      meteoritter: [0, 2, 11, 14, 18, 28, 30, 36],
      vrak: [0, 1, 2, 3, 4, 5, 6, 7],
      blader: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 22, 23, 24, 25],
      stiler: [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 24, 25, 28, 29, 30, 33, 35, 37, 38, 39, 40],
      meditasjon: [1, 2, 4, 5, 6, 7, 8, 9, 10],
      waink: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
      flamingoer: [0, 4, 18, 19],
      skytebane: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      vapen: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
      safer: [4, 5, 7, 10, 11, 12, 13, 14, 15, 17, 19, 21, 22, 24, 28, 35, 36, 37, 38, 40, 41, 42, 43, 44, 47, 54],
      'ran-butikk': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79],
      'ran-smykker': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
      'ran-payday': [0, 1, 2, 3, 4, 5, 6],
      'ran-bank': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
      'ran-gjeng': [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 33, 34, 35, 36, 37, 39],
      'ran-minibank': [2, 3, 5, 7, 9, 10, 12, 14, 17, 18, 20, 24],
      paaskeegg: [0, 1, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 40, 41, 43, 46, 47, 48, 49, 50, 51, 52, 53, 55, 56],
      trening: [1, 2, 3, 4, 5, 6, 7, 8],
      'ran-safer': [0, 2, 4, 7, 9, 10, 12, 14, 15, 18, 19, 21, 27, 29, 33, 35, 42, 44, 45, 46, 48, 49, 50, 51, 52, 55, 56, 57, 59, 60, 61, 66, 67, 71, 72, 73, 74, 75],
    },
    other: [
      { text: 'Basketkurvene har ikke fått nye punkter, fordi GTABase bare nummererer dem uten beskrivelse.' },
    ],
  },
  {
    date: '2026-12-08',
    title: 'Kjente feil, 30 nye påskeegg og ny glitchstatus',
    summary: 'Det har ikke kommet noen ny oppdatering etter 01.003.000 (30. nov.). VCIA Takedown forklarer nå hva du gjør hvis Raul aldri ringer Lucia. Seriemorderoppdraget forklarer hva du gjør hvis Jason blir grå i byttemenyen. Stash Bag-glitchen virker fortsatt. GTABase viser nå 328 meteorittpunkter. Påskeegg og hemmeligheter har fått 30 nye funn, blant annet La Llorona, Pennywise-heisen, menneskejakten på Hyde Island og spøkelsene i St. Lucia-fyret. Flere av de gamle er rettet, og Christine-bilen og Kraken er ikke lenger rykter.',
    missions: { oppdatert: ['vcia-takedown'] },
    optional: { oppdatert: ['Savnede personer (seriemorderen)'] },
    glitches: { oppdatert: ['stash-bag-duplication'] },
    newItems: { paaskeegg: [27, 56] },
    updatedItems: { paaskeegg: [1, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26] },
    other: [
      { text: 'Butikkran: etter 01.003.000 kan du true kassereren flere ganger på rad uten ventetid. Det står ikke i patch-notatene.' },
      { text: 'Meteorittbiter: antallet varierer mye mellom kartene (77–328). Det finnes ingen offisiell total.' },
    ],
  },
  {
    date: '2026-12-06',
    title: 'Kart for Mamba GT, Thrax og alle bilene du skal finne',
    summary: '¡Dale Mamba!, Mansion Thrax, Delivery Day og Collect the Tempesta har fått kart. Bilene Moses vil ha har fått markørene hans fra GTABase i stedet for anslåtte punkter. Mansion Thrax viser også Bayside Drive Garage i Salton, der Thrax-en skal leveres. Over 20 bilsider har fått nøyaktige kartpunkter, og Randys liste bruker hans egne markører for Itali RSX og Growler.',
    optional: { oppdatert: ['¡Dale Mamba!', 'Mansion Thrax', 'Delivery Day', 'Collect the Tempesta', 'Bilene Moses vil ha', "Randy's Wish List"] },
    cars: {
      oppdatert: [
        'pegassi-infernus', 'pegassi-vitello', 'bravado-gauntlet-hellfire', 'pegassi-tempesta', 'declasse-mamba-gt', 'truffade-thrax-boone',
        'progen-purple-drank-emerus', 'progen-royal-ruby-emerus', 'bravado-devil-s-rope-gauntlet', 'canis-black-moth-kamacho',
        'declasse-ghosts-exposed-parkland', 'vapid-32-hustler', '95-grotti-cheetah', 'wyman-s-classic-car-collection', '55-vapid-stanier',
        'progen-black-widow-emerus', 'progen-seaspray-emerus', 'piccia-dragon-gate-furia', 'cuban-hermes', 'driveshaft-gauntlet',
        'drifter-elegy', 'love-fist-youga', 'bourbon-windsor', 'vapid-brimstone-golfer',
      ],
    },
  },
  {
    date: '2026-12-04',
    title: 'Egen side for Wyman',
    summary: 'Ny side med alle oppdragene Wyman er med i og alle stedene for Ultimate Edition-bilene hans på ett kart: motellet, Mud Club, Paradise Garage, de 15 vrakdelene og skraphandelen. Avhukingen deles med Spesielle kjøretøy.',
    other: [{ text: 'Åpne Wyman-siden.', to: href('wyman') }],
  },
  {
    date: '2026-12-04',
    title: 'Riktige kartpunkter for Wyman-bilene',
    summary: 'Alle delene til Wyman sine klassiske biler (Transgressor, Riata, Mamba GT, Reynolds Kit Car) og Deviant-en har fått nøyaktige kartpunkter fra GTABase. Før hadde for eksempel alle Transgressor-delene samme punkt midt i Port Gellhorn.',
    updatedItems: { kjoretoy: [0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
  },
  {
    date: '2026-12-01',
    title: 'Ultimate Edition på forsiden',
    summary: 'Forsiden har fått en avkrysningsliste over alt ekstrainnholdet i Ultimate Edition: biler, båt, våpen, garasje, butikker og klær. Den viser hva som er klart i kapitlet du er i, og hva som trolig er tapt.',
    other: [{ text: 'Se «Ultimate Edition» på forsiden.', to: href('') }],
  },
  {
    date: '2026-12-01',
    title: 'Kart over Randys biler',
    summary: 'Alle 20 bilene på Randy\'s Wish List har fått kartpunkt fra GTABase. Randys egne markører er brukt der de finnes. Bilsidene for Thrax og bilene på Randys liste lenker nå til oppdraget.',
    optional: { oppdatert: ["Randy's Wish List"] },
    cars: { oppdatert: ['truffade-thrax', 'pegassi-infernus', 'pegassi-vitello', 'bravado-gauntlet-hellfire', 'pegassi-tempesta', 'grotti-itali-rsx', 'declasse-mamba-gt'] },
  },
  {
    date: '2026-12-01',
    title: 'Kart over alle No Flusher-taggene',
    summary: 'No Flusher (Andrew Node\'s Thrax) viser nå alle 15 taggene på kartet med nøyaktige punkter fra GTABase, i tillegg til NF HQ og villaen på Starfish Island.',
    optional: { oppdatert: ["No Flusher (Andrew Node's Thrax)"] },
  },
  {
    date: '2026-12-01',
    title: 'Raske biler tidlig i kapittel 3',
    summary: 'Ny oppføring for Grotti Itali RSX og et tips om hvilken rask bil du bør ta tidlig i kapittel 3. Tretten biler har fått nøyaktige kartpunkter fra GTABase, og Penumbra FF-punktet er flyttet fra Vice Beach til Vespucci Island.',
    cars: {
      ny: ['grotti-itali-rsx'],
      oppdatert: ['truffade-thrax', 'maibatsu-97-penumbra-ff', 'grotti-status-rsx', 'grotti-dolce-vita-rsx', 'progen-honeycomb-emerus'],
    },
    other: [{ text: 'Eksklusive biler har fått en egen seksjon: «Rask bil tidlig i kapittel 3».', to: href('biler') }],
  },
  {
    date: '2026-11-30',
    title: 'Ubekreftet fence-glitch',
    summary: 'Ny glitch fra én video: bagene du legger utenfor fencen ligger der fortsatt etter at du har solgt. Ikke bekreftet.',
    glitches: { ny: ['fence-bag-glitch'] },
  },
  {
    date: '2026-11-30',
    title: 'La Polilla Negra i Watson Bay',
    summary: 'Safehuset, safen med kode 1819 og Canis Black Moth Kamacho henviser nå til hverandre. Lagt inn ubekreftet sum: over $30 000 i kontanter og over $100 000 totalt.',
    cars: { oppdatert: ['canis-black-moth-kamacho'] },
    updatedItems: { 'ran-gjeng': [6], safer: [44] },
  },
  {
    date: '2026-11-30',
    title: 'Shayna-oppdraget',
    summary: 'Valgene i This Is a Free Call From... er rettet, og det er lagt inn et tips om å ikke gå fra Shayna mens hun krangler med Raph. Oppdraget er flyttet til kapittel 3, der det kan dukke opp.',
    optional: { oppdatert: ['This Is a Free Call From...'] },
  },
  {
    date: '2026-11-30',
    title: 'Alle samlekortene',
    summary: 'De siste 135 samlekortene er lagt inn, så alle 480 står i appen. 48 kort har fått rettet navn, farge eller sted.',
    newItems: { kort: [348, 482] },
    updatedItems: {
      kort: [0, 1, 2, 4, 6, 65, 114, 115, 155, 157, 164, 165, 215, 216, 218, 297, 299, 300, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 320, 321, 322, 323, 324, 326, 328, 330, 331, 333, 334, 335, 336, 337, 340, 341, 343, 345, 347],
    },
    other: [
      { text: 'Tre kort var dobbelt opp og er merket «Duplikat»: Tusi Taufua (Pink), Alexander Avain (Blue) og Officer XXX. Du kan hoppe over dem.', to: href('samle', 'kort') },
      { text: 'Mange kort fra gule bokser og telefonbokser på Key Lento var trolig tilfeldige. De har fått faste steder fra Fextralife.' },
      { text: '«Dominant» finnes ikke. Kortet er trolig Beverly (Gold), men koblingen er usikker.' },
    ],
  },
  {
    date: '2026-11-30',
    title: 'Basketkurver og samlekort',
    summary: 'Alle 100 basketkurver og 162 nye samlekort, pluss rettelser av navn og safekoder på kort som allerede fantes.',
    newItems: { basket: [7, 78], kort: [186, 347] },
    updatedItems: { kort: [85, 86, 114, 143, 151], safer: [4] },
    other: [
      { text: 'Samlekort: totalen er bekreftet som 18 sett og 480 kort. 15 sett kreves for 100 %.', to: href('samle', 'kort') },
      { text: 'Safen med Maleek Rivers-kortet i Vice Beach har kode 02605, så du trenger ikke sprenge den.', to: href('samle', 'safer', '4') },
      { text: 'De fleste basketkurvene og 40 av kortene kommer bare fra én kilde og er merket som usikre.' },
    ],
  },
  {
    date: '2026-11-30',
    title: 'Oppdatering 26.–30. november',
    summary: 'Ny pengeglitch, oppdrag som manglet, rettet rekkefølge, treningssentre, påskeegg, mange nye samleobjekter og biler.',
    missions: {
      ny: [
        'deposit-cash-into-buckme', 'save-for-the-future', 'building-a-life', 'play-nurse', 'new-look', 'how-do-i-look', 'got-pills',
        'prepare-for-vice-city', 'send-money-to-lorena', 'send-more-money-to-lorena', 'yasmanis-jewelry-jobs', 'heist-planning',
        'blood-sweat-and-gear',
      ],
    },
    optional: {
      ny: [
        'Check in with Kenton', 'Maritime Dispute', '¡Dale Mamba!', 'Mansion Thrax', 'Delivery Day', 'Collect the Tempesta',
        'Steal the Gold Blammer', "Yasmani's Bank Jobs", 'Find Cars for Wyman', 'Scarlet Sun (Return to Scarlet)',
        "No Flusher (Andrew Node's Thrax)",
      ],
      oppdatert: ['The Final Flush', 'Search the Dive Sites', "Bret's Hunting Decks", "Randy's Wish List", "That's Where the Money Is..."],
    },
    cars: {
      ny: [
        'progen-honeycomb-emerus', 'progen-black-widow-emerus', 'progen-seaspray-emerus', 'grotti-status-rsx', 'grotti-dolce-vita-rsx',
        'piccia-dragon-gate-furia', 'pegassi-gold-rope-infernus', 'bravado-copperheads-gauntlet', '1010-cheetah', 'cuban-hermes',
        'driveshaft-gauntlet', 'firebug-dominator', 'drifter-elegy', 'love-fist-youga', 'bourbon-windsor', 'charred-toros',
        'doms-chevelle', 'vanessas-growler', 'vapid-brimstone-golfer',
      ],
      oppdatert: ['truffade-thrax', 'truffade-thrax-boone', 'pegassi-infernus', 'bravado-gauntlet-hellfire', 'pegassi-tempesta', 'declasse-mamba-gt'],
    },
    glitches: {
      ny: ['stash-bag-duplication'],
      oppdatert: ['apollo-aggregates-save-and-reload-glitch', 'apollo-aggregates-character-swap-glitch', 'stash-bag-overfill'],
    },
    newCategories: ['paaskeegg', 'trening'],
    newItems: {
      stiler: [22, 40],
      waink: [28, 100],
      flamingoer: [12, 19],
      meteoritter: [28, 44],
      paaskeegg: [0, 26],
      trening: [0, 8],
    },
    updatedItems: { stiler: [25], waink: [2, 15], annet: [1] },
    other: [
      { text: 'Rekkefølgen på hovedoppdragene er rettet i alle fem kapitler.', to: href('oppdrag') },
      { text: 'Strangers & Freaks: nøyaktig 8 teller for troféet. Bret, Randy og Dunk teller ikke.', to: href('valgfritt') },
      { text: 'WAiNK: totalen er rettet til 108, og 100 trengs.', to: href('samle', 'waink') },
      { text: 'Alle biler viser nå om de respawner eller om det bare finnes én.', to: href('biler') },
      { text: 'Bilsiden viser hvor mange biler du kan ha (ca. 20), og har to nye garasjer.', to: href('biler') },
    ],
  },
]

const daysSince = (date: string) => (Date.now() - new Date(`${date}T00:00:00`).getTime()) / 86_400_000

/** Nøkler: oppdrag:<id>, valgfritt:<navn>, bil:<id>, glitch:<id>, samlekat:<kat>, samle:<kat>:<idx>. */
const marks = new Map<string, NewsKind>()
for (const u of [...updates].reverse()) {
  if (daysSince(u.date) > NEW_DAYS) continue
  const add = (prefix: string, g?: { ny?: string[]; oppdatert?: string[] }) => {
    g?.oppdatert?.forEach((k) => marks.set(`${prefix}:${k}`, 'oppdatert'))
    g?.ny?.forEach((k) => marks.set(`${prefix}:${k}`, 'ny'))
  }
  add('oppdrag', u.missions)
  add('valgfritt', u.optional)
  add('bil', u.cars)
  add('glitch', u.glitches)
  u.newCategories?.forEach((c) => marks.set(`samlekat:${c}`, 'ny'))
  Object.entries(u.updatedItems ?? {}).forEach(([c, idxs]) => idxs.forEach((i) => marks.set(`samle:${c}:${i}`, 'oppdatert')))
  Object.entries(u.newItems ?? {}).forEach(([c, [a, b]]) => {
    for (let i = a; i <= b; i++) marks.set(`samle:${c}:${i}`, 'ny')
  })
}

export const newsMark = (key: string): NewsKind | undefined => marks.get(key)

/** Antall nye ting i en samlekategori (for listen over kategorier). */
export const newInCategory = (catId: string, count: number) => {
  let n = 0
  for (let i = 0; i < count; i++) if (marks.get(`samle:${catId}:${i}`) === 'ny') n++
  return n
}

export const hasRecentNews = updates.some((u) => daysSince(u.date) <= NEW_DAYS)

export interface NewsLink {
  label: string
  sub?: string
  to: string
  kind: NewsKind
}

/** Alt i én oppdatering, gruppert og med lenker, til «Nytt»-siden. */
export function newsGroups(u: Update): { title: string; links: NewsLink[] }[] {
  const groups: { title: string; links: NewsLink[] }[] = []
  const both = <T,>(g: { ny?: T[]; oppdatert?: T[] } | undefined, f: (k: T, kind: NewsKind) => NewsLink | undefined) =>
    [...(g?.ny ?? []).map((k) => f(k, 'ny')), ...(g?.oppdatert ?? []).map((k) => f(k, 'oppdatert'))].filter((x): x is NewsLink => !!x)

  const missionLinks = both(u.missions, (id, kind) => {
    const ch = chapters.find((c) => c.missions.some((m) => m.id === id))
    const m = ch?.missions.find((x) => x.id === id)
    return ch && m ? { label: m.name, sub: `Kapittel ${ch.number}`, to: href('kapittel', ch.number, id), kind } : undefined
  })
  if (missionLinks.length) groups.push({ title: 'Hovedoppdrag', links: missionLinks })

  const optLinks = both(u.optional, (name, kind) => {
    const o = optionalMissions.find((x) => x.name === name)
    return o ? { label: o.name, sub: `Kapittel ${o.chapter}`, to: href('valgfritt', optionalSlug(o.name)), kind } : undefined
  })
  if (optLinks.length) groups.push({ title: 'Valgfrie oppdrag', links: optLinks })

  const glitchLinks = both(u.glitches, (id, kind) => {
    const g = glitches.find((x) => x.id === id)
    return g ? { label: g.name, to: href('glitcher', id), kind } : undefined
  })
  if (glitchLinks.length) groups.push({ title: 'Pengeglitcher', links: glitchLinks })

  const carLinks = both(u.cars, (id, kind) => {
    const c = cars.find((x) => x.id === id)
    return c ? { label: c.name, sub: c.location.place, to: href('biler', id), kind } : undefined
  })
  if (carLinks.length) groups.push({ title: 'Biler', links: carLinks })

  const catLinks: NewsLink[] = []
  for (const c of collectibles) {
    const range = u.newItems?.[c.id]
    const upd = u.updatedItems?.[c.id] ?? []
    const isNewCat = u.newCategories?.includes(c.id)
    if (!range && !upd.length && !isNewCat) continue
    const n = range ? range[1] - range[0] + 1 : 0
    const parts = [isNewCat ? 'Ny kategori' : n ? `${n} nye` : '', upd.length ? `${upd.length} oppdatert` : ''].filter(Boolean)
    catLinks.push({ label: c.name, sub: parts.join(' · '), to: href('samle', c.id), kind: isNewCat || n ? 'ny' : 'oppdatert' })
  }
  if (catLinks.length) groups.push({ title: 'Samleobjekter', links: catLinks })

  return groups
}

/** Antall nye ting (ikke oppdaterte) i en oppdatering. */
export const countNew = (u: Update) =>
  (u.missions?.ny?.length ?? 0) +
  (u.optional?.ny?.length ?? 0) +
  (u.cars?.ny?.length ?? 0) +
  (u.glitches?.ny?.length ?? 0) +
  Object.values(u.newItems ?? {}).reduce((n, [a, b]) => n + b - a + 1, 0)

export const latestUpdate = updates[0]
