import { href } from '../hooks/useRoute'

/**
 * Ekstrainnhold i Ultimate Edition. Det finnes ingen knapp for å hente det: alt låses opp underveis i historien.
 * Hovedkilde: GTABase (22. nov. 2026), supplert med GameSpot, Red Bull og GamesRadar. Pausemenyen → Store viser
 * hva du eier og når hver ting låses opp.
 */
export interface UltimateBonus {
  id: string
  name: string
  /** Kapitlet da det låses opp. */
  chapter: number
  what: string
  where: string
  /** Går tapt hvis du ikke henter det i tide. */
  missable?: string
  to?: string
}

export const ultimateBonuses: UltimateBonus[] = [
  {
    id: 'enduro-kayak',
    name: 'Dinka Enduro og Crest Kayak',
    chapter: 1,
    what: 'Motorsykkel og kajakk ved huset til Jason.',
    where: 'Key Lento. Enduroen står i oppkjørselen under huset, kajakken bak huset ved båtrampen.',
    missable: 'Bare i kapittel 1. Borte etter Tourist Trap.',
  },
  {
    id: 'ganado-retro',
    name: 'Ganado Retro Build',
    chapter: 1,
    what: 'Ferdig retro-ombygging av Vapid Ganado-en til Jason.',
    where: 'Velges under Just a Scratch, eller hos Coastal Auto Care i Key Lento: Pro Builds / Full Kits.',
    missable: 'Bare i kapittel 1. Jason mister bilen etter Tourist Trap.',
    to: href('kapittel', '1', 'just-a-scratch'),
  },
  {
    id: 'personlige-vapen',
    name: 'Personlige våpen: Girardi ES9 (Jason) og Klose K17 (Lucia)',
    chapter: 1,
    what: 'Egne varianter av pistolene.',
    where: 'Gratis i våpenskapet hos alle Ammu-Nation, under Variants. Lucia må være med for K17.',
  },
  {
    id: 'revolvere',
    name: 'Hawk & Little Morgan-revolvere',
    chapter: 2,
    what: 'To revolvere i Vice City-stil, «his and hers», med palmegrep og kikkertsikte.',
    where: 'Våpenskapet hos alle Ammu-Nation, under Morgan Revolver.',
  },
  {
    id: 'dominator-buggy',
    name: "'67 Vapid Dominator Buggy og Paradise Garage",
    chapter: 2,
    what: 'Buggy og en garasje i Watson Bay med våpenskap og plass til tyvegods.',
    where: 'Etter at Wyman inviterer Lucia til Thrillbilly Mud Club og du har kjørt et Dirt Track Race. Kartindeks → Exploration.',
    to: href('biler', '67-vapid-dominator-buggy'),
  },
  {
    id: 'classic-cars',
    name: "Wyman's Classic Car Collection",
    chapter: 2,
    what: "Fire klassiske biler: '72 Deviant, '64 Mamba GT, '70 Riata og '67 Transgressor.",
    where: 'Wyman sender WhatUp-melding etter buggyen. Skann skrapdeler rundt i Leonida.',
    to: href('biler', 'wyman-s-classic-car-collection'),
  },
  {
    id: 'butikker',
    name: 'Ekstra butikker og verksteder',
    chapter: 1,
    what: "Rideout Customs (Crosstown) og One-Eyed Willie's (nord for Lake Leonida), Sara's Unisex Salon (Hamlet), Stock 305 og Electric Fang Tattoo (Stockyard), Goodtime Gear (The Wonder Whale, Key Lento).",
    where: 'Åpne fra kapittel 1. Noen frisyrer hos Sara krever mer av historien.',
  },
  {
    id: 'ptt-youngins',
    name: 'PTT Youngin$ (ekstra gjengoperasjon)',
    chapter: 1,
    what: 'En ekstra butikk for ulovlige varer som du kan rane. Teller ikke for 100 %.',
    where: 'Southside, Vice City. Vises ikke på kartet før du er nær, da dukker den opp under Robberies.',
    to: href('samle', 'ran-gjeng'),
  },
  {
    id: 'squalo',
    name: 'Shitzu Squalo (speedbåt)',
    chapter: 4,
    what: 'Egen speedbåt.',
    where: 'Brygge ved Washington Beach-kanalen i Vice City. Kartindeks → Personal.',
  },
  {
    id: 'vice-city-style',
    name: 'Vice City Style',
    chapter: 4,
    what: 'Antrekk, frisyrer, skjegg, sminke, negler og tatoveringer.',
    where: 'Antrekk i garderoben. Frisyrer hos Sara. Tatoveringer under Special hos tatovørene.',
  },
  {
    id: 'cheetah',
    name: "'95 Grotti Cheetah",
    chapter: 5,
    what: 'Retro sportsbil.',
    where: 'Kartindeks → Exploration. Parkeringskjelleren under Pegassi Residences.',
    to: href('biler', '95-grotti-cheetah'),
  },
]
