import type { Chapter } from './types'

export const chapters: Chapter[] = [
  {
    id: 'kapittel-1',
    number: '1',
    title: 'Just Like Paradise',
    titleNo: 'Akkurat som paradis',
    intro:
      'Historien starter med Lucia i fengsel og Jason som gjør småjobber i Leonida Keys. Kapittelet lærer deg det grunnleggende: kjøring, skyting, bank og hvordan du bytter mellom Jason og Lucia. Flere aktiviteter forsvinner når kapittelet er over, så ta deg tid her.',
    missions: [
      {
        id: 'prologue',
        name: 'Prologue',
        character: 'Lucia',
        summary: 'Du blir kjent med Lucia mens hun sitter inne.',
        steps: [
          'Følg fengselsbetjenten til samtaletimen.',
          'Spill gjennom tilbakeblikket med ranet.',
        ],
        tip: 'Bruk prologen til å teste kontrollene, for eksempel sikting og dekning, før det blir alvor.',
      },
      {
        id: 'gone-fishing',
        name: 'Gone Fishing',
        character: 'Jason',
        summary: 'Donnie har sluppet en last fra flyet sitt, og noe har gått galt.',
        steps: [
          'Plukk opp pakkene Donnie slapp fra flyet.',
          'Redd Donnie fra Kingfishers-gjengen.',
          'Fly tilbake til Brian sin marina.',
        ],
        tip: 'Hold avstand til fiendene i vannet, og sikt mot den som kjører båten først.',
      },
      {
        id: 'gear-up',
        name: 'Gear Up',
        task: 'Pick Up Another Gun',
        character: 'Jason',
        summary: 'Utvid våpenarsenalet.',
        steps: ['Kjør til våpenbutikken og kjøp et langvåpen (rifle eller hagle).'],
        tip: 'Et langvåpen gjør de neste skuddvekslingene mye enklere. Kjøp litt ekstra ammunisjon samtidig.',
      },
      {
        id: 'lab-fees',
        name: 'Lab Fees',
        task: "Collect Brian's Rent",
        character: 'Jason',
        summary: 'Brian vil ha husleien sin.',
        steps: ['Oppsøk leietakeren til Brian og krev inn leien.'],
      },
      {
        id: 'just-a-scratch',
        name: 'Just a Scratch',
        task: 'Fix Your Car',
        character: 'Jason',
        summary: 'Bilen din trenger reparasjon.',
        steps: ['Lever Ganado-en hos bilverkstedet.'],
      },
      {
        id: 'unwanted-attention',
        name: 'Unwanted Attention',
        task: 'Go See Cal',
        character: 'Jason',
        summary: 'Cal har noe på hjertet.',
        steps: ['Møt Cal.', 'Dra videre mot Hamlet.'],
      },
      {
        id: 'pipework',
        name: 'Pipework',
        task: "Collect Mandy's Rent",
        character: 'Jason',
        summary: 'En rørleggerjobb som egentlig handler om penger.',
        steps: ['Besøk Mandy.', 'Ordne rørleggerjobben og hent leien.'],
      },
      {
        id: 'hey-arnold',
        choices: [
          {
            "question": "Dreper eller sparer du Arnold?",
            "options": [
              {
                "label": "Spar ham",
                "result": "Kriminalprofilen holder seg ren (Restrained). Ifølge GTABase sender Brian senere en melding og betaler $10 000.",
                "best": true
              },
              {
                "label": "Drep ham",
                "result": "Profilen dras mot Hardened/Violent. Brian betaler det samme for oppdraget."
              }
            ],
            "tip": "Profilen påvirker slutten. Lagre manuelt før du velger."
          }
        ],
        name: 'Hey Arnold!',
        task: 'Meet Brian',
        character: 'Jason',
        summary: 'Brian og Cal trenger hjelp med en mellommann.',
        steps: ['Møt Brian og Cal.', 'Spor opp megleren.'],
      },
      {
        id: 'island-dreams',
        choices: [
          {
            "question": "Haien angriper Dobbs. Redder du ham?",
            "options": [
              {
                "label": "Harpuner haien to ganger",
                "result": "Dobbs overlever. Bare sluttscenen endres, men det teller i din favør.",
                "best": true
              },
              {
                "label": "La være",
                "result": "Dobbs blir spist."
              }
            ]
          }
        ],
        name: 'Island Dreams',
        task: 'Work for Kenton',
        character: 'Jason',
        summary: 'Første dykkejobb for Kenton.',
        steps: ['Møt Kenton og gjennomfør dykkeoppdraget.'],
        tip: 'Følg med på oksygenmåleren under vann.',
      },
      {
        id: 'feng-shui',
        name: 'Feng Shui',
        task: 'Meet Cal',
        character: 'Jason',
        summary: 'Cal skal flytte på møblene.',
        steps: ['Hjelp Cal med å flytte møbler.'],
      },
      {
        id: 'coming-home',
        choices: [
          {
            "question": "Før du henter Lucia: gjør du ærendene (dagligvarer, blomster, halskjede, frisør, klær til Lucia)?",
            "options": [
              {
                "label": "Gjør alle",
                "result": "Hvert ærend hever forholdet. Alle gir start på nivå 3 av 4. Halskjedet brukes som pant i kapittel 2 og kommer tilbake i Behind on Payments.",
                "best": true
              },
              {
                "label": "Hopp over noen",
                "result": "Lavere forhold. Glemmer du klærne, eller mister dem ved arrestasjon, trekker det ned."
              }
            ],
            "tip": "Forholdet avgjør hvilke slutter du kan få, så det lønner seg å ta alt."
          }
        ],
        name: 'Coming Home',
        task: "Lucia's Release",
        character: 'Begge',
        summary: 'Lucia slipper ut, og Jason og Lucia er sammen igjen.',
        steps: ['Hent Lucia når hun blir løslatt.'],
      },
      {
        id: 'clean-up-after-donnie',
        name: 'Clean Up After Donnie',
        task: "Donnie's Drop",
        character: 'Jason',
        summary: 'Donnie har lagt igjen en pakke som må hentes.',
        steps: ['Hent pakken fra Donnie sitt slipp-punkt.'],
      },
      {
        id: 'buck-me',
        name: 'Buck Me',
        task: 'Set Up Bank Account',
        character: 'Begge',
        summary: 'Opprett bankkonto. Her kommer banksystemet inn i spillet.',
        steps: ['Sett opp BuckMe-banken for Jason og Lucia.'],
        tip: 'Gjør det til en vane å sette inn kontanter. Penger du har på deg kan du miste.',
      },
      {
        id: 'down-to-earth',
        name: 'Down to Earth',
        task: 'Meet Brian',
        character: 'Begge',
        summary: 'Smuglerflyging med Lucia.',
        steps: ['Fly sammen med Lucia.', 'Slipp pakkene på de markerte stedene i vannet.'],
        tip: 'Etter dette oppdraget: snakk med Lucia hjemme hos Jason om morgenen og takk ja til meditasjon på balkongen. Det kan trengs for et trofé og er bare mulig i kapittel 1.',
      },
      {
        id: 'deposit-cash-into-buckme',
        name: 'Deposit Cash Into BuckMe',
        character: 'Jason',
        summary: 'Sett inn kontanter på BuckMe-kontoen.',
        steps: ['Gå til en hvilken som helst minibank og sett inn kontanter.'],
      },
      {
        id: 'save-for-the-future',
        name: 'Save for the Future',
        summary: 'Sett penger i Family Savings for å nå neste sparemål.',
        steps: ['Sett inn penger i Family Savings til du når målet. Hvert mål gir fordeler i BuckMe.'],
        tip: 'Det første målet er $5 000 og hever grensen på brukskontoen til $15 000. Pengene blir låst, så ikke sett inn mer enn du trenger.',
      },
      {
        id: 'day-release',
        choices: [
          {
            "question": "Små valg på yachtfesten",
            "options": [
              {
                "label": "La Lucia sitte på jetskien og hold henne i hånden",
                "result": "Begge hever forholdet (Nine1Nine og hoppet fra balkongen ned i bassenget).",
                "best": true
              },
              {
                "label": "Resten",
                "result": "Håndtrykk, champagne, dop, løpsresultat og kjolevalg betyr ingenting."
              }
            ],
            "tip": "Ta også de gratis solbrillene til Lucia fra paret på midtdekket. De kan gå tapt."
          }
        ],
        name: 'Day Release',
        task: 'Meet Mattia & Kat',
        character: 'Begge',
        summary: 'En kveld ute med Mattia og Kat.',
        steps: ['Følg gjengen gjennom kvelden.'],
      },
      {
        id: 'clear-skies',
        name: 'Clear Skies',
        task: 'Join Donnie On A Job',
        character: 'Jason',
        summary: 'En jobb med Donnie der en motorsykkelgjeng er innblandet.',
        steps: ['Bli med Donnie på jobben.', 'Takle bikergjengen.'],
      },
      {
        id: 'building-a-life',
        name: 'Building a Life',
        character: 'Jason',
        summary: 'Jason og Lucia jobber med det nye hjemmet, og Jason lærer Lucia å skyte.',
        steps: ['Starter rett etter Clear Skies.', 'Hent glassplaten til bordet.'],
      },
      {
        id: 'swamped',
        choices: [
          {
            "question": "Forteller du Lucia at Brian skal pensjonere seg?",
            "options": [
              {
                "label": "Fortell henne",
                "result": "Forholdet går opp.",
                "best": true
              },
              {
                "label": "Ti stille",
                "result": "Forholdet går ned når hun finner det ut."
              }
            ]
          }
        ],
        name: 'Swamped',
        task: 'Meet Brian',
        character: 'Jason',
        summary: 'Brian og Lorrie vil snakke om Kingfishers.',
        steps: ['Møt Brian og Lorrie.'],
      },
      {
        id: 'don-gone',
        name: 'Don Gone',
        task: "Head to Donnie's Trailer",
        character: 'Jason',
        summary: 'Donnie er sporløst borte.',
        steps: ['Kjør til traileren til Donnie og undersøk hva som har skjedd.'],
      },
      {
        id: 'recalibration',
        name: 'Recalibration',
        task: 'Talk to Lucia',
        character: 'Begge',
        summary: 'En prat som leder over til jobben for Mattia.',
        steps: ['Snakk med Lucia.', 'Møt Cal.'],
      },
      {
        id: 'tourist-trap',
        name: 'Tourist Trap',
        task: "Take Up Mattia's Offer",
        character: 'Begge',
        summary: 'Mattia sin «enkle» jobb går skikkelig galt.',
        steps: [
          'Hent bagen fra skapet på besøkssenteret.',
          'Kjemp mot de korrupte betjentene.',
          'Flykt med båt.',
        ],
        warning:
          'Lagre manuelt før du starter. Du mister huset til Jason. Lucia starter kapittel 2 på $0, mens Jason beholder BuckMe-saldoen sin opp til $10 000. Kontanter du bærer og gjemmestedet under gulvet forsvinner. Sett inn pengene på Jasons BuckMe (inntil $10 000). Våpen, klær og tatoveringer beholder du, så bruk resten på det.',
      },
      {
        id: 'home-sweet-home',
        name: 'Home Sweet Home',
        character: 'Lucia',
        summary: 'Etterspillet etter Tourist Trap.',
      },
      {
        id: 'discharge-time',
        name: 'Discharge Time',
        character: 'Lucia',
        summary: 'Sjekk hvordan det går med Jason. Kapittel 2 begynner.',
        steps: ['Oppsøk Jason.'],
      },
    ],
  },
  {
    id: 'kapittel-2',
    number: '2',
    title: 'Paradise Lost',
    titleNo: 'Det tapte paradis',
    intro:
      'Jason er skadet, og paret holder seg skjult i Port Gellhorn. Lucia har hovedrollen mens dere skaffer penger og forbereder flytting til Vice City.',
    missions: [
      {
        id: 'whats-in-the-bag',
        name: "What's in the Bag?",
        character: 'Lucia',
        summary: 'De første stegene i Port Gellhorn.',
      },
      {
        id: 'play-nurse',
        name: 'Play Nurse',
        task: 'Take Care of Jason',
        character: 'Lucia',
        summary: 'Jason er skadet. Se til ham på motellet til han er frisk.',
        steps: ['Gå tilbake til rommet på motellet og sjekk Jason flere ganger.'],
      },
      {
        id: 'ambulance-chaser',
        name: 'Ambulance Chaser',
        task: 'Move the Ambulance',
        character: 'Lucia',
        summary: 'Ambulansen må bort.',
        steps: ['Flytt ambulansen.', 'Bli kvitt den.'],
        tip: 'Kjør rolig. Politiet legger fort merke til en ambulanse som kjører vilt.',
      },
      {
        id: 'overnight-charges',
        name: 'Overnight Charges',
        character: 'Lucia',
        summary: 'Linda i resepsjonen på Starlet Motel vil ha betalt for rommet, ca. $900. Lucia har nesten ingenting.',
        steps: ['Gå ut av rommet og inn i resepsjonen.', 'Snakk med Linda. Hun tar halskjedet til Lucia som pant uansett hva du svarer.'],
        tip: 'Snakk med Linda før du handler i Just Moved In. Ellers kommer hun til rommet, og leien kan stige til ca. $1 080.',
      },
      {
        id: 'just-moved-in',
        name: 'Just Moved In',
        character: 'Lucia',
        summary: 'Gjør motellet om til et midlertidig hjem.',
        steps: ['Ordne deg på motellet.', 'Handle det du trenger.'],
      },
      {
        id: 'girls-trip',
        name: "Girl's Trip",
        task: 'Find Painkillers',
        character: 'Lucia',
        summary: 'Tur med et nytt bekjentskap mens du leter etter smertestillende til Jason.',
      },
      {
        id: 'moses',
        name: 'Moses',
        task: 'Take A Vehicle to Moses',
        summary: 'Første bil til Moses.',
        steps: ['Lever et kjøretøy til Moses.'],
        tip: 'Moses har også en egen sidehistorie. Den teller ikke mot Strangers & Freaks-troféet.',
      },
      {
        id: 'new-look',
        name: 'New Look',
        character: 'Lucia',
        summary: 'Ny frisyre til Lucia.',
        steps: ['Gå til Pearl House Hair Salon og velg en ny frisyre.'],
      },
      {
        id: 'how-do-i-look',
        name: 'How Do I Look?',
        character: 'Lucia',
        summary: 'Nye klær til Lucia.',
        steps: ['Kjøp nye klær. Bargain World er billigst.'],
      },
      {
        id: 'got-pills',
        name: 'Got Pills?',
        task: 'Painkiller Supplier',
        character: 'Lucia',
        summary: 'Vent på at Dunk ringer med et tips om smertestillende til Jason.',
        steps: ['Spill videre til Dunk ringer. Det fører til Slam Dunk.'],
      },
      {
        id: 'daily-driver',
        name: 'Daily Driver',
        task: 'Steal the Crawler for Moses',
        summary: 'Moses vil ha en bestemt bil.',
        steps: ['Stjel Crawler-en.', 'Lever den uten for mye skade.'],
      },
      {
        id: 'behind-on-payments',
        name: 'Behind on Payments',
        task: 'Pay Linda',
        character: 'Lucia',
        summary: 'Betal leien til Linda og få halskjedet tilbake.',
        steps: ['Skaff minst $900 i kontanter.', 'Betal Linda i resepsjonen.'],
        tip: 'Linda tar bare kontanter. Én bil levert til Moses dekker nesten hele beløpet. Sjekk det nøyaktige beløpet under Kart → Story, det kan være høyere.',
      },
      {
        id: 'slam-dunk',
        name: 'Slam Dunk',
        task: 'Find Painkillers',
        summary: 'Dunk kan skaffe smertestillende.',
        steps: ['Samarbeid med Dunk for å få tak i pillene.'],
      },
      {
        id: 'breakfast-run',
        name: 'Breakfast Run',
        task: 'Check on Jason',
        character: 'Begge',
        summary: 'Frokost med Jason og Lucia.',
      },
      {
        id: 'coffee-break',
        name: 'Coffee Break',
        character: 'Begge',
        summary: 'Paret snakker om veien videre.',
      },
      {
        id: 'prepare-for-vice-city',
        name: 'Prepare for Vice City',
        character: 'Begge',
        summary: "Dre'Quan finner et sted å bo i Vice City. I mellomtiden må dere tjene penger.",
        steps: ['Tjen minst $15 000.'],
        tip: 'Sett pengene inn i banken. Du trenger dem før Checking Out.',
      },
      {
        id: 'afternoon-delight',
        choices: [
          {
            "question": "Danser du for å hjelpe til?",
            "options": [
              {
                "label": "Dans",
                "result": "Roligere rute. Du må kjøpe nye klær etterpå. $10 000 uansett.",
                "best": true
              },
              {
                "label": "Ikke dans",
                "result": "Jason skyter i taket, og flukten blir vanskeligere. $10 000 uansett."
              }
            ]
          }
        ],
        name: 'Afternoon Delight',
        task: "Rob Vicki's Boss",
        character: 'Begge',
        summary: 'Ran mot sjefen til Vicki på strippeklubben.',
        tip: 'Ha full helse og rustning før du går inn.',
      },
      {
        id: 'checking-out',
        name: 'Checking Out',
        task: 'Move to Vice City',
        character: 'Begge',
        summary: 'Motellet blir angrepet, og paret flykter mot Vice City. Kapittelet avsluttes her.',
        steps: ['Overlev angrepet på motellet.', 'Kom deg unna mot Vice City.'],
        warning:
          'Lagre manuelt og sett inn minst $15 000 i banken først. Motellet er ikke lenger hjemmet ditt etter dette oppdraget.',
      },
    ],
  },
  {
    id: 'kapittel-3',
    number: '3',
    title: 'Tits Ass Drug Money',
    titleNo: 'Pupper, rumpe og narkopenger',
    intro:
      'Velkommen til Vice City. Kapittelet er det lengste så langt, med mange nye kontakter (Dre\'Quan, Raul, Boobie, Mia) og forberedelser til et bankran. Oppdragene kan dukke opp i litt ulik rekkefølge.',
    missions: [
      {
        id: 'welcome-to-vice-city',
        name: 'Welcome to Vice City',
        character: 'Begge',
        summary: "Paret ankommer Vice City og møter Dre'Quan.",
      },
      {
        id: 'dealers-choice',
        choices: [
          {
            "question": "Pure eller Cut?",
            "options": [
              {
                "label": "Pure",
                "result": "Handelen går glatt.",
                "best": true
              },
              {
                "label": "Cut",
                "result": "Kjøperne merker det. «My Bad, Half Price?» gir mindre penger. «Take It or Leave It» gir skuddveksling."
              }
            ]
          }
        ],
        name: "Dealer's Choice",
        task: "Go See Dre'Quan",
        character: 'Jason',
        summary: "En narkohandel som Dre'Quan har satt opp.",
      },
      {
        id: 'meet-the-heders',
        choices: [
          {
            "question": "Hva bestiller du til Lucia?",
            "options": [
              {
                "label": "Surf and Turf",
                "result": "Forholdet går opp.",
                "best": true
              },
              {
                "label": "Noe annet",
                "result": "Ingen bonus."
              }
            ],
            "confidence": "middels"
          }
        ],
        name: 'Meet the Heders',
        task: 'Meet Brian & Lori',
        character: 'Begge',
        summary: 'Paret tilbringer tid med Brian og Lorrie.',
      },
      {
        id: 'dubious-provenance',
        choices: [
          {
            "question": "Gir du statuen til Halifax?",
            "options": [
              {
                "label": "Gi den",
                "result": "Du får klokken Crowex Octane «Bobby Ambrose». Den tilbys bare denne ene gangen.",
                "best": true
              },
              {
                "label": "Nekt",
                "result": "Du må ringe ham senere, og del 2 og 3 forsvinner når kapittel 3 er over."
              }
            ]
          },
          {
            "question": "Stoler du på Halifax på Sweet Bay Inn?",
            "options": [
              {
                "label": "Stol på ham",
                "result": "VGC og PowerPyx sier det trengs for del 3.",
                "best": true
              },
              {
                "label": "Ikke stol på ham",
                "result": "GTABase sier det gir samme jakt. Guidene er uenige."
              }
            ],
            "confidence": "middels"
          },
          {
            "question": "Skyter eller sparer du Halifax til slutt?",
            "options": [
              {
                "label": "Spar ham",
                "result": "Ren profil. VGC sier bare dette gir byttet i lageret: ca. $2 500 og en '32 Hustler.",
                "best": true
              },
              {
                "label": "Skyt ham",
                "result": "Profilen trekkes ned, og politiet varsles."
              }
            ],
            "tip": "Guidene er uenige om byttet avhenger av valget. Spar ham for sikkerhets skyld."
          }
        ],
        name: 'Dubious Provenance',
        task: 'Visit the Antique Store',
        summary: 'En tvilsom jobb i en antikvitetsbutikk.',
      },
      {
        id: 'mami-knows-best',
        name: 'Mami Knows Best',
        task: 'Catch Up With Mia',
        character: 'Lucia',
        summary: 'Lucia møter Mia. Her fortsetter familiehistorien.',
      },
      {
        id: 'tyrone',
        name: 'Tyrone',
        character: 'Jason',
        summary: 'Jason møter Tyrone og leter etter ny jobb.',
      },
      {
        id: 'here-kitty-kitty',
        name: 'Here, Kitty Kitty',
        task: 'Speak with Tyrone',
        character: 'Jason',
        summary: 'Oppdrag fra Tyrone: finn Charles.',
      },
      {
        id: 'send-money-to-lorena',
        name: 'Send Money to Lorena',
        summary: 'Send en betaling til Lorena.',
        steps: ['Send pengene fra BuckMe-appen.'],
        tip: 'Bare én kilde (Gameblog) antyder at penger til tanten til Lucia kan påvirke sluttene. Det er ikke bekreftet at det er disse oppdragene.',
      },
      {
        id: 'car-service',
        name: 'Car Service',
        task: 'Steal The Car for Raul',
        character: 'Lucia',
        summary: 'Raul vil ha en bestemt bil.',
        steps: ['Stjel bilen.', 'Lever den til Raul.'],
      },
      {
        id: 'send-more-money-to-lorena',
        name: 'Send More Money to Lorena',
        summary: 'Send en ny betaling til Lorena.',
        steps: ['Send pengene fra BuckMe-appen.'],
      },
      {
        id: 'top-billing',
        name: 'Top Billing',
        task: 'Watch the Real Dimez',
        summary: 'Se Real Dimez opptre.',
      },
      {
        id: 'boobie-time',
        name: 'Boobie Time',
        task: 'Talk to Boobie',
        character: 'Jason',
        summary: 'Vær sjåfør for Boobie.',
      },
      {
        id: 'yasmanis-jewelry-jobs',
        name: "Yasmani's Jewelry Jobs",
        character: 'Begge',
        summary: 'Ran tre smykkebutikker i Vice City og selg byttet til Yasmani. Teller som et nummerert hovedoppdrag.',
        tip: 'Butikker, safekoder og valg står under «Yasmani\'s Jewelry Jobs» i Valgfrie oppdrag.',
      },
      {
        id: 'first-impressions',
        name: 'First Impressions',
        task: 'Meeting with Raul',
        summary: 'Møt Raul og begynn å jobbe med gjengen hans.',
      },
      {
        id: 'caught-slipping',
        name: 'Caught Slipping',
        summary: 'Hjelp til med å stoppe et innbrudd.',
      },
      {
        id: 'crosstown-traffic',
        name: 'Crosstown Traffic',
        task: 'Meet Raul',
        character: 'Begge',
        summary: 'Overvåking og gjengoppdrag. Lucia jobber for Raul, mens Jason møter Karim.',
      },
      {
        id: 'credit-check',
        name: 'Credit Check',
        task: "Meet Raul's Crew",
        summary: 'Besøk basen til Raul.',
      },
      {
        id: 'clonin-keys',
        name: "Clonin' Keys, Makin' GS",
        task: 'Steal the Zorrusso for Randy',
        summary: 'Stjel en dyr Zorrusso til Randy.',
        tip: 'Randy har egne bilbestillinger («Randy\'s Wish List») med et eget trofé.',
      },
      {
        id: 'sinfrontera-national-bank',
        name: 'Sinfrontera National Bank',
        task: 'Scope Out the Bank',
        summary: 'Rekognosering av banken. Første forberedelse til Cartel-ranet.',
        tip: 'Se nøye etter vakter, kameraer og utganger. Det gjør selve ranet lettere.',
      },
      {
        id: 'security-expert',
        name: 'Security Expert',
        summary: 'Møt Nicole og planlegg sikkerheten.',
      },
      {
        id: 'ride-or-die',
        choices: [
          {
            "question": "Joggesko til utestedet",
            "options": [
              {
                "label": "Pruting og basketball",
                "result": "Prut, følg selgeren ut og treff ham med basketballen. Da får du skoene gratis.",
                "best": true
              },
              {
                "label": "Betal $1 580",
                "result": "Enkelt, men dyrt."
              },
              {
                "label": "Ingen sko",
                "result": "Bestikk dørvakten med $250."
              }
            ]
          }
        ],
        name: 'Ride Or Die',
        task: "Meet Dre'Quan",
        character: 'Jason',
        summary: "Hjelp Dre'Quan med et oppdrag.",
      },
      {
        id: 'heist-planning',
        name: 'Heist Planning',
        summary: 'Raul samler et lag til ranet av Sinfrontera National Bank. Først kommer forberedelsene.',
      },
      {
        id: 'company-property',
        name: 'Company Property',
        task: 'Meet Brian',
        summary: 'En jobb med en våpenforsendelse.',
      },
      {
        id: 'the-missing-link',
        choices: [
          {
            "question": "Avhøret av Monty",
            "options": [
              {
                "label": "Kom gjennom alle spørsmålene uten å drukne ham",
                "result": "Gir poeng til Professional-profil.",
                "best": true
              },
              {
                "label": "Sett ham på land eller slipp ham til alligatoren",
                "result": "Ingen kjent konsekvens."
              }
            ],
            "tip": "Ta Montys 1992-pistol i fotorommet. Den finnes bare her."
          }
        ],
        name: 'The Missing Link',
        task: 'Meet Andrea',
        character: 'Lucia',
        summary: 'Hanekamp og nye kontakter.',
      },
      {
        id: 'safe-word',
        choices: [
          {
            "question": "Blir du med på filminnspillingen?",
            "options": [
              {
                "label": "Nei takk",
                "result": "Ingen konsekvens.",
                "best": true
              },
              {
                "label": "Bli med",
                "result": "Lucia blir sur, og forholdet går ned."
              }
            ]
          }
        ],
        name: 'Safe Word',
        task: 'Steal the Practice Safe',
        summary: 'Stjel en øvingssafe og lær hvordan man åpner den.',
        tip: 'Teknikken du lærer her bruker du under Cartel-ranet.',
      },
      {
        id: 'cooties',
        name: 'Cooties',
        task: 'Shoot the Music Video',
        summary: 'Hjelp til med en musikkvideo.',
      },
      {
        id: 'hidden-charges',
        choices: [
          {
            "question": "Planter dere ladningene sammen?",
            "options": [
              {
                "label": "Sammen",
                "result": "Forholdet går opp, og du får mer tid i The Cartel Heist.",
                "best": true
              },
              {
                "label": "Hver for dere",
                "result": "Ingen bonus."
              }
            ],
            "confidence": "middels"
          }
        ],
        name: 'Hidden Charges',
        task: 'Prepping the Explosives',
        summary: 'Møt gjengen og gjør klar sprengstoffet.',
      },
      {
        id: 'bricked-up',
        choices: [
          {
            "question": "Tar du med deg mursteinene til Boobie?",
            "options": [
              {
                "label": "Ta dem med",
                "result": "Du får $3 500.",
                "best": true
              },
              {
                "label": "Dra uten",
                "result": "Du mister $3 500."
              }
            ],
            "confidence": "middels"
          }
        ],
        name: 'Bricked Up',
        task: 'Return to the Apartment',
        character: 'Begge',
        summary: 'Jason og Lucia jobber for Boobie.',
      },
      {
        id: 'south-leonida-real-estate',
        name: 'South Leonida Real Estate',
        task: 'Meet Mia',
        character: 'Lucia',
        summary: 'Mia og M7-organisasjonen.',
      },
      {
        id: 'the-cartel-heist',
        name: 'The Cartel Heist',
        task: 'Start the Heist',
        character: 'Begge',
        tag: 'Ran',
        summary: 'Bankranet med gjengen til Raul. Kapittel 3 avsluttes her.',
        warning: 'Lagre manuelt før du starter ranet.',
        tip: 'Fyll opp med ammunisjon og rustning, og velg et våpen du treffer godt med på mellomdistanse.',
      },
    ],
  },
  {
    id: 'kapittel-4',
    number: '4',
    title: 'Vice City, Baby',
    titleNo: 'Vice City, baby',
    intro:
      'Paret etablerer seg i Ocean Beach. Store deler av kapittelet handler om forberedelser til VCIA Takedown, et stort ran på flyplassen. Oppdrag merket «VCIA» er forberedelser til det ranet.',
    missions: [
      {
        id: 'ocean-beach',
        name: 'Ocean Beach',
        character: 'Begge',
        summary: 'Jason og Lucia flytter inn i Vice City.',
      },
      {
        id: 'another-life',
        name: 'Another Life',
        character: 'Lucia',
        summary: 'Lucia sitt personlige kapittel begynner.',
      },
      {
        id: 'pool-day',
        name: 'Pool Day',
        character: 'Begge',
        summary: 'En dag ved bassenget med Jason og Lucia.',
      },
      {
        id: 'company-cars',
        name: 'Company Cars',
        task: 'Speak to the Concierge',
        summary: 'Få tak i kjøretøy via concierge-tjenesten.',
      },
      {
        id: 'lawyer-up',
        name: 'Lawyer Up',
        task: 'Meet Abe Gonzalez',
        summary: 'Møt advokaten Abe Gonzalez.',
        tip: 'Abe tar seg godt betalt. Ha penger på bok når honoraret skal betales.',
      },
      {
        id: 'party-hard',
        name: 'Party Hard',
        task: 'Work Personal Security',
        summary: 'Jobb som livvakt på en kjendisfest.',
      },
      {
        id: 'heavy-lifting',
        name: 'Heavy Lifting',
        task: 'Bring Raul the Hard Drive',
        character: 'Begge',
        summary: 'Lever harddisken til Raul.',
      },
      {
        id: 'photo-shoot',
        name: 'Photo/Shoot',
        task: 'Shoot a Promo',
        summary: "Promo-fotografering for Dre'Quan.",
      },
      {
        id: 'making-gainz',
        name: 'Making Gainz',
        task: 'Meet Raul',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Treningsoppdrag knyttet til planen til Raul.',
      },
      {
        id: 'blood-sweat-and-gear',
        name: 'Blood Sweat and Gear',
        task: 'Work Out',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Lucia trener etter Making Gainz. Bare PowerPyx har med dette oppdraget.',
      },
      {
        id: 'too-much-baggage',
        name: 'Too Much Baggage',
        task: 'Scope Out the Airport',
        character: 'Jason',
        tag: 'VCIA',
        summary: 'Rekognoser flyplassen.',
      },
      {
        id: 'watch-it',
        name: 'Watch It',
        task: "Meet Dre'Quan",
        character: 'Jason',
        tag: 'VCIA',
        summary: 'En jobb som involverer en nattklubbeier.',
      },
      {
        id: 'cash-injections',
        name: 'Cash Injections',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Bruk kontaktene til Nate til ranet.',
      },
      {
        id: 'amateur-hour',
        name: 'Amateur Hour',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Konfronter regissøren sammen med Cisco.',
      },
      {
        id: 'dirty-work',
        name: 'Dirty Work',
        task: 'Deal with Raina',
        tag: 'VCIA',
        summary: 'Jobb for Raina og forbered flyplassen.',
      },
      {
        id: 'adventures-in-babysitting',
        name: 'Adventures in Babysitting',
        task: 'Work Security for Andrés',
        character: 'Jason',
        summary: 'Vær vakt for Andrés på nattklubben.',
      },
      {
        id: 'fresh-evidence',
        name: 'Fresh Evidence',
        task: "Meet Dre'Quan",
        character: 'Jason',
        summary: "Stjel utpressingsmateriale for Dre'Quan.",
      },
      {
        id: 'power-play',
        name: 'Power Play',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Skaff informasjon til ranet.',
      },
      {
        id: 'childs-play',
        name: "Child's Play",
        task: 'Rescue Rafa from Kidnappers',
        summary: 'Rafa er kidnappet og må reddes.',
      },
      {
        id: 'headliners',
        name: 'Headliners',
        summary: 'Lanseringsfest med Real Dimez på VYB.',
      },
      {
        id: 'close-surveillance',
        name: 'Close Surveillance',
        character: 'Jason',
        tag: 'VCIA',
        summary: 'Overvåking med spiondrone.',
      },
      {
        id: 'delivery-method',
        name: 'Delivery Method',
        task: 'Help Andrea',
        character: 'Jason',
        tag: 'VCIA',
        summary: 'Undercover-forberedelser sammen med Andrea.',
      },
      {
        id: 'team-building',
        name: 'Team Building',
        task: 'Meet Kordell',
        character: 'Lucia',
        tag: 'VCIA',
        summary: 'Rekrutter folkene til Kordell.',
      },
      {
        id: 'fully-catered',
        name: 'Fully Catered',
        tag: 'VCIA',
        summary: 'Stjel cateringbilen.',
      },
      {
        id: 'vcia-takedown',
        name: 'VCIA Takedown',
        character: 'Begge',
        tag: 'Ran',
        summary: 'Det store ranet på flyplassen.',
        warning: 'Lagre manuelt før du starter. Kjent feil: noen blir stående fast på «Wait for Raul\'s call to Lucia» fordi Raul aldri ringer. Det som har hjulpet: gjør ferdig Yasmani-oppdragene, tøm varslene på telefonen til Lucia, sørg for at Jason og Lucia ikke henger sammen, lagre som Lucia på hotellrommet, slå konsollen helt av, last lagringen og gå ut av rommet alene som Lucia. Ringer Valentina, gjør oppdraget hennes og betal advokaten, så skal Raul ringe. Ikke lagre over den gamle lagringen. Beebom skriver at 01.003.000 retter feilen, men det står ikke i patch-notatene.',
        tip: 'Gjør ferdig alle VCIA-forberedelsene. Fyll helse og rustning, og sett inn kontanter i banken først.',
      },
      {
        id: 'tie-up-loose-ends',
        name: 'Tie Up Loose Ends',
        character: 'Begge',
        summary: 'Jason og Lucia venter på å høre fra Raul om harddisken.',
      },
      {
        id: 'sunset',
        name: 'Sunset',
        character: 'Begge',
        summary: 'Jason og Lucia finner ut hva som skjedde etter ranet.',
      },
      {
        id: 'starting-from-zero',
        name: 'Starting From Zero',
        character: 'Begge',
        summary: 'Siste hendelser i kapittel 4.',
      },
    ],
  },
  {
    id: 'kapittel-5',
    number: '5',
    title: 'Top of the World, Ma',
    titleNo: 'På toppen av verden, mamma',
    intro:
      'Siste kapittel. Det er bare ni hovedoppdrag igjen, men de er store. Gjør det du vil av sideaktiviteter før The End of the Road. Strangers & Freaks er fortsatt tilgjengelig i fri modus etter historien.',
    missions: [
      {
        id: 'bird-in-the-hand',
        name: 'Bird in the Hand',
        summary: 'Stjel kjøretøyet som trengs til neste operasjon.',
      },
      {
        id: 'taking-liberties',
        name: 'Taking Liberties',
        character: 'Begge',
        summary: 'Paret setter i gang neste del av planen.',
      },
      {
        id: 'doggie-bag',
        name: 'Doggie Bag',
        task: 'Meet Vinny',
        summary: 'Finn smuglervarene Vinny er ute etter.',
      },
      {
        id: 'vc-baby',
        choices: [
          {
            "question": "Mattia ber om hjelp. Hjelper du ham?",
            "options": [
              {
                "label": "Help Him",
                "result": "Du kjører ham til sykehuset i tide, og Jason og Mattia blir venner igjen.",
                "best": true
              },
              {
                "label": "Refuse",
                "result": "Mattia hopper fra balkongen, og Dardan kjører ham i stedet."
              }
            ],
            "tip": "Bare sluttscenen endres. Ingen belønning."
          }
        ],
        name: 'VC Baby',
        task: 'Talk to Mattia',
        summary: 'Mattia trenger hjelp.',
      },
      {
        id: 'operation-savage-glory',
        name: 'Operation Savage Glory',
        summary: 'Få tilbake forsendelsen.',
      },
      {
        id: 'honest-abe',
        name: 'Honest Abe',
        character: 'Begge',
        summary: 'Forhandle frem en avtale med Abe.',
        tip: 'Ha penger klare. Én guide nevner at Abes honorar skal betales igjen før Protective Custody.',
      },
      {
        id: 'unfinished-business',
        name: 'Unfinished Business',
        character: 'Begge',
        summary: 'Avtalen om harddisken er nesten i havn. Du må velge mellom Abes tilbud og å rydde opp selv.',
        warning: 'Guidene kaller dette point of no return. Gjør ferdig det du vil i fri modus, og lagre manuelt før du starter.',
      },
      {
        id: 'protective-custody',
        choices: [
          {
            "question": "Før kontoret til Abe: fortsetter du til finalen?",
            "options": [
              {
                "label": "Postpone",
                "result": "Du blir i fri roaming og kan gjøre ferdig resten.",
                "best": true
              },
              {
                "label": "Fortsett",
                "result": "Protective Custody og The End of the Road spilles i ett. Lagre manuelt før."
              }
            ]
          },
          {
            "question": "Méndez gir seg. Skyter du, eller venter du på avtalen?",
            "options": [
              {
                "label": "Shoot",
                "result": "Kommer først og fører videre til The End of the Road og de beste sluttene.",
                "best": true
              },
              {
                "label": "Vent ca. ett minutt: Take Deal",
                "result": "Er dere fortsatt sammen, lurer Méndez dere: skjult dårlig slutt med hodeskaller i sumpen. Har dere slått opp, kan Jason rømme med Rocco (krever Professional-profiler og minst $500 000 spart)."
              }
            ],
            "tip": "Er forholdet dårlig, kan Jason og Lucia slå opp i starten av oppdraget. Da ender historien i Giorgios tårn og når aldri broen.",
            "confidence": "middels"
          }
        ],
        name: 'Protective Custody',
        task: 'Meet with Abe',
        summary: 'Siste oppdrag før avslutningen.',
        warning: 'Lagre manuelt her. Det er ingen mulighet til å spille oppdrag på nytt.',
        tip: 'Usikkert, bare én kilde (Gameblog): ender historien i tårnet fordi forholdet er dårlig, og du dreper Méndez, kan du velge å forsvare Jason. Gjør du det, dør begge. Lar du være, dør Jason og Lucia blir benådet.',
      },
      {
        id: 'the-end-of-the-road',
        choices: [
          {
            "question": "På broen: SWIM FOR IT eller NO SURRENDER?",
            "options": [
              {
                "label": "Swim for It",
                "result": "Beste slutt («Two years later») krever forholdet på Hot Together (4/4), begge profiler Professional og $2 000 000 i Family Savings. Da kjøper pengene Jason fri. Med ren profil og under $2 000 000 blir Jason arrestert og Lucia slipper unna. Med Violent-, Psycho- eller Irredeemable-profil dreper politiet begge.",
                "best": true
              },
              {
                "label": "No Surrender",
                "result": "Begge dør. Med $2 000 000 spart får du en epilog der pengene går til Tomás."
              }
            ],
            "tip": "Etter rulleteksten kommer du tilbake til før finalen, så du kan prøve alle sluttene. Penger i Family Savings kan ikke tas ut, og Irredeemable er permanent, så lagre før du setter inn. Guidene er uenige om hvor mange slutter det finnes (2, 8 eller 14)."
          }
        ],
        name: 'The End of the Road',
        character: 'Begge',
        tag: 'Finale',
        summary: 'Siste oppdrag i historien.',
        tip: 'Usikre hint, bare én kilde hver: games.gg sier at i Swim for It slipper Lucia unna og Jason havner i fengsel hvis Jason er ubevæpnet. Er han bevæpnet, blir begge skutt på broen. Gameblog sier at slutten på broen krever at du har gitt penger til tanten til Lucia for Tommy. Det kan være oppdragene Send Money to Lorena, men det er ikke bekreftet.',
      },
    ],
  },
]

export const totalMissions = chapters.reduce((n, c) => n + c.missions.length, 0)
