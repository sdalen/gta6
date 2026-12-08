/**
 * Når Jason og Lucia kan være sammen ute i fri roaming, fra kapittel 4. Vises som skillelinjer i oppdragslisten,
 * foran oppdraget som er nøkkelen. Forholdet mellom dem avgjør hvilke slutter du kan få.
 */
export interface TogetherMark {
  state: 'sammen' | 'adskilt'
  title: string
  text: string
}

export const togetherBefore: Record<string, TogetherMark> = {
  'ocean-beach': {
    state: 'sammen',
    title: 'Jason og Lucia kan være sammen',
    text: 'Bruk tiden på forholdet. Fra Making Gainz kan de ikke være sammen ute før VCIA Takedown er ferdig.',
  },
  'blood-sweat-and-gear': {
    state: 'adskilt',
    title: 'Ikke mulig å være sammen ute',
    text: 'Etter Making Gainz kan Jason og Lucia bare møtes på hotellrommet. Det varer til VCIA Takedown er ferdig.',
  },
  'tie-up-loose-ends': {
    state: 'sammen',
    title: 'Jason og Lucia kan være sammen igjen',
    text: 'Vinduet varer bare til du henter beskjeden i resepsjonen på Y Hotel (Sunset). Gjør det dere skal sammen nå.',
  },
  sunset: {
    state: 'adskilt',
    title: 'Ingen fri roaming fra Sunset',
    text: 'Oppdragene kommer rett etter hverandre til Operation Savage Glory i kapittel 5 er ferdig. Du kan ikke gjøre noe sammen utenom oppdragene.',
  },
  'bird-in-the-hand': {
    state: 'adskilt',
    title: 'Fortsatt ingen fri roaming',
    text: 'Gjelder til Operation Savage Glory er ferdig.',
  },
  'honest-abe': {
    state: 'sammen',
    title: 'Jason og Lucia kan være sammen igjen',
    text: 'Fri roaming er tilbake. Dette er siste sjanse til å jobbe med forholdet før finalen.',
  },
  'protective-custody': {
    state: 'adskilt',
    title: 'Finalen: ingen fri roaming',
    text: 'Forholdet avgjør hvilke slutter du kan få. Den beste krever nivå 4 av 4 (Hot Together).',
  },
}
