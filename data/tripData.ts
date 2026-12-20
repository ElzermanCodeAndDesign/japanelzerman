export interface Restaurant {
  name: string
  type: string
  tip: string
  mapsUrl: string
}

export interface TimeSlot {
  time: string
  title: string
  tags: string[]
  note: string
  tip?: string
  bookUrl?: string
  mapsQuery?: string
}

export interface Day {
  date: string
  title: string
  subtitle: string
  region: 'tokyo' | 'alps' | 'kanazawa' | 'hiroshima' | 'onomichi' | 'shimoda'
  slots: TimeSlot[]
  restaurants: Restaurant[]
}

export interface TodoItem {
  text: string
  urgent?: boolean
}

function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export const days: Day[] = [
  // ═══════════════════════════════════════
  // TOKYO (22–24 apr)
  // ═══════════════════════════════════════
  {
    date: '21 apr',
    title: '✈️ Vertrek uit Amsterdam',
    subtitle: 'Vlucht Amsterdam → Tokyo',
    region: 'tokyo',
    slots: [
      {
        time: 'Vlucht',
        title: '✈️ Vlucht Amsterdam → Tokyo',
        tags: ['transit'],
        note: 'Vluchtgegevens: nog te boeken. Aankomst in Tokyo op 22 april.',
      },
    ],
    restaurants: [],
  },
  {
    date: '22 apr',
    title: '🎮 Aankomst Tokyo + Akihabara avond',
    subtitle: 'Neon, anime & arcades',
    region: 'tokyo',
    slots: [
      {
        time: 'Middag',
        title: '🛬 Aankomst Tokyo → check-in',
        tags: ['transit'],
        note: 'Narita of Haneda — vlucht nog te boeken. Inchecken en rustig aan na de lange reis.',
      },
      {
        time: 'Avond',
        title: '🎮 Akihabara Electric Town',
        tags: ['must-see'],
        note: 'Neon-verlicht, anime, manga, elektronica, gachapon capsule machines, arcades, maid cafés.',
        mapsQuery: 'Akihabara Tokyo',
      },
    ],
    restaurants: [
      {
        name: '🥩 Tonkatsu Marugo',
        type: 'Tonkatsu',
        tip: 'Michelin Bib Gourmand. Beste tonkatsu van Tokyo, 5 min van Akihabara. Juicy en betaalbaar.',
        mapsUrl: mapsUrl('Tonkatsu Marugo Akihabara Tokyo'),
      },
      {
        name: '🍣 Magurobito (Yodobashi Akiba 8F)',
        type: 'Sushi',
        tip: 'Verse sushi hoog boven Akihabara. Conveyor belt maar topkwaliteit. Uitzicht over de stad.',
        mapsUrl: mapsUrl('Magurobito Yodobashi Akiba Tokyo'),
      },
      {
        name: '🍻 Nikuya Yokocho',
        type: 'BBQ / Wagyu',
        tip: 'All-you-can-eat BBQ met Wagyu/Kobe beef. 1 min van station. Ideaal na lange dag shoppen.',
        mapsUrl: mapsUrl('Nikuya Yokocho Akihabara Tokyo'),
      },
    ],
  },
  {
    date: '23 apr',
    title: '🚴 Asakusa + Fietstour + Yanaka',
    subtitle: 'Senso-ji ochtend → bike tour backstreets → oud-Tokyo',
    region: 'tokyo',
    slots: [
      {
        time: '07:30',
        title: '⛩️ Senso-ji Temple — vroeg!',
        tags: ['must-see'],
        note: 'Tokyo\'s oudste tempel. Kaminarimon Gate, Nakamise shopping. Omikuji lot trekken. Huurkimono mogelijk.',
        mapsQuery: 'Senso-ji Temple Asakusa Tokyo',
      },
      {
        time: '09:30',
        title: '🚴 Guided bike tour — Asakusa backstreets',
        tags: ['cycling'],
        note: 'MagicalTrip of byFood. ~5u, 15km. Ryogoku Sumo district, Fukagawa Edo buurt, lokale gids.',
        tip: '⚡ Minimumleeftijd 15 jaar. Boek via magical-trip.com of byfood.com. ~¥7.000 p.p.',
        bookUrl: 'https://www.magical-trip.com/',
      },
      {
        time: '~15:00',
        title: '🏘️ Yanaka + Nezu — oud-Tokyo',
        tags: ['culture'],
        note: 'Edo-periode straatjes, houten huizen, 70+ tempels. Yanaka Ginza shopping street.',
        mapsQuery: 'Yanaka Tokyo',
      },
      {
        time: 'Avond',
        title: 'Diner in Yanaka',
        tags: ['food'],
        note: 'Kleine lokale izakaya\'s. Rustiger en goedkoper dan toeristische gebieden.',
      },
    ],
    restaurants: [
      {
        name: '🍜 Nakamise Street food walk',
        type: 'Street food',
        tip: 'Eet tijdens het lopen: taikyaki (visvormige wafels), ningyo-yaki, dango. Budget: ¥500–1500.',
        mapsUrl: mapsUrl('Nakamise Street Asakusa Tokyo'),
      },
      {
        name: '🍶 Yanaka Beer Hall',
        type: 'Izakaya',
        tip: 'Vintage izakaya in oud-Tokyo. Lokaal bier, yakitori, retro sfeer in het hart van Yanaka.',
        mapsUrl: mapsUrl('Yanaka Beer Hall Tokyo'),
      },
      {
        name: '🍱 Kappabashi Dori eetplek',
        type: 'Bento',
        tip: 'Koop een bento bij een lokale keukenwinkel. Eetbaar Japans design.',
        mapsUrl: mapsUrl('Kappabashi Street Asakusa Tokyo'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // MATSUMOTO / TAKAYAMA (24–28 apr)
  // ═══════════════════════════════════════
  {
    date: '24 apr',
    title: '🚆 Tokyo → Matsumoto',
    subtitle: 'Limited express → kasteel → soba',
    region: 'alps',
    slots: [
      {
        time: 'Ochtend',
        title: '🚆 Limited express Azusa → Matsumoto',
        tags: ['transit'],
        note: 'Rechtstreeks vanaf Shinjuku, ruim 2,5 uur de bergen in. Vertrektijd nog checken.',
        tip: '⚡ Stoelen vooraf reserveren — de Azusa heeft alleen gereserveerde plaatsen.',
      },
      {
        time: 'Middag',
        title: '🍜 Soba lunch',
        tags: ['food'],
        note: 'Matsumoto ligt in Nagano, het soba-hart van Japan. Koude zaru soba met tempura is de klassieker.',
      },
      {
        time: 'Middag',
        title: '🏯 Matsumoto Castle + Nawate Street',
        tags: ['must-see'],
        note: 'Nationaal erfgoed — "Kraaikasteel" met slotgracht en koi. Openingstijden nog checken.',
        mapsQuery: 'Matsumoto Castle',
      },
      {
        time: 'Avond',
        title: '♨️ Check-in Tabist Yazeyuku + Asama Onsen',
        tags: ['onsen'],
        note: 'Asama Onsen op ~20 min busrit. Perfecte avond na reisdag.',
      },
    ],
    restaurants: [
      {
        name: '🍜 Kobayashi Soba',
        type: 'Soba',
        tip: 'Klassieke soba-zaak vlak bij Nawate Street. Zaru soba met tempura.',
        mapsUrl: mapsUrl('Kobayashi Soba Matsumoto'),
      },
      {
        name: '🥟 Oyaki op Nawate Street',
        type: 'Street food',
        tip: 'Gestoomde of gebakken deegbolletjes met groente of zoete bonen. Typisch Nagano, eet ze warm uit de hand.',
        mapsUrl: mapsUrl('Nawate Street Matsumoto oyaki'),
      },
      {
        name: '🍶 Nakamachi Street',
        type: 'Izakaya & cafés',
        tip: 'Straat met zwart-witte pakhuizen (kura) vol kleine restaurants en cafés. Kies op gevoel.',
        mapsUrl: mapsUrl('Nakamachi Street Matsumoto'),
      },
    ],
  },
  {
    date: '25 apr',
    title: '🏯 Matsumoto + rijden naar Takayama',
    subtitle: 'Huurauto ophalen → bergrit → Sanmachi',
    region: 'alps',
    slots: [
      {
        time: '08:00',
        title: '🍜 Nawate Street + ontbijt',
        tags: ['food'],
        note: 'Lokale soba en oyaki. Rustig \'s ochtends. Kikker-thema straatje.',
        mapsQuery: 'Nawate Street Matsumoto',
      },
      {
        time: '~10:30',
        title: '🚗 Huurauto ophalen Matsumoto',
        tags: ['transit'],
        note: 'Plan 45–60 min voor de auto. Internationaal rijbewijs mee!',
      },
      {
        time: '~12:00',
        title: '🚗 Rijden Matsumoto → Takayama',
        tags: ['transit'],
        note: '~2,5u door de Japanse Alpen. Prachtig uitzicht.',
      },
      {
        time: '~15:00',
        title: '♨️ Check-in Tokyu Stay Musubinoyu',
        tags: ['onsen'],
        note: '',
      },
      {
        time: '16:00',
        title: '🏘️ Sanmachi Suji — Edo straatjes',
        tags: ['must-see'],
        note: 'Hida beef sushi 🥩, mitarashi dango 🍡, matcha soft serve 🍦, sake tasting 🍶.',
        mapsQuery: 'Sanmachi Suji Takayama',
      },
      {
        time: 'Avond',
        title: '♨️ Musubinoyu Onsen + diner',
        tags: ['onsen'],
        note: '',
      },
    ],
    restaurants: [
      {
        name: '🥩 Suzuya Restaurant',
        type: 'Hida beef sukiyaki',
        tip: 'Huiselijk Hida beef sukiyaki in een traditioneel koopmanspand. Warm en lokaal.',
        mapsUrl: mapsUrl('Suzuya Restaurant Takayama Hida beef'),
      },
      {
        name: '🍺 Izakaya Hidayansa',
        type: 'Izakaya',
        tip: '100+ items, A5 Hida beef sashimi, skewers en hoba miso. Lokale izakaya met sake tasting.',
        mapsUrl: mapsUrl('Izakaya Hidayansa Takayama'),
      },
      {
        name: '🧈 Center4 Hamburgers',
        type: 'Hida beef burger',
        tip: 'Hida beef burger in een antieke, gezellige ruimte. Top 5 alltime burger. Uniek in Takayama.',
        mapsUrl: mapsUrl('Center4 Hamburgers Takayama'),
      },
    ],
  },
  {
    date: '26 apr',
    title: '🏘️ Takayama stad + Hida Folk Village',
    subtitle: 'Ochtendmarkt → Jinya → Folk Village',
    region: 'alps',
    slots: [
      {
        time: '07:00',
        title: '🛒 Miyagawa Morning Market',
        tags: ['must-see'],
        note: 'Dagelijks 7–12u langs de rivier. Lokale producten, goheimochi, ambachten.',
        mapsQuery: 'Miyagawa Morning Market Takayama',
      },
      {
        time: '09:00',
        title: '🏛️ Takayama Jinya',
        tags: ['culture'],
        note: 'Enige overgebleven Edo-overheidsgebouw in Japan.',
        mapsQuery: 'Takayama Jinya',
      },
      {
        time: '10:30',
        title: '🏚️ Hida Folk Village (Hida no Sato)',
        tags: ['culture'],
        note: '30+ gassho-zukuri boerderijen rond vijver. Sarubobo Bus 10 min. ¥700.',
        mapsQuery: 'Hida Folk Village Takayama',
        bookUrl: 'https://www.hidanosato-tpf.jp/english.html',
      },
      {
        time: '13:30',
        title: '🛕 Lunch + Higashiyama Tempel Walk',
        tags: ['hike'],
        note: '12 tempels en schrijnen. ~2 km. Rustig en mooi.',
      },
      {
        time: 'Avond',
        title: '♨️ Musubinoyu Onsen',
        tags: ['onsen'],
        note: '',
      },
    ],
    restaurants: [
      {
        name: '🥩 Suzuya Restaurant',
        type: 'Hida beef sukiyaki',
        tip: 'Huiselijk Hida beef sukiyaki in een traditioneel koopmanspand. Warm en lokaal.',
        mapsUrl: mapsUrl('Suzuya Restaurant Takayama Hida beef'),
      },
      {
        name: '🍺 Izakaya Hidayansa',
        type: 'Izakaya',
        tip: '100+ items, A5 Hida beef sashimi, skewers en hoba miso. Lokale izakaya met sake tasting.',
        mapsUrl: mapsUrl('Izakaya Hidayansa Takayama'),
      },
      {
        name: '🧈 Center4 Hamburgers',
        type: 'Hida beef burger',
        tip: 'Hida beef burger in een antieke, gezellige ruimte. Top 5 alltime burger. Uniek in Takayama.',
        mapsUrl: mapsUrl('Center4 Hamburgers Takayama'),
      },
    ],
  },
  {
    date: '27 apr',
    title: '⛰️ Bergdag — Shinhotaka Ropeway',
    subtitle: 'Met de gondel naar 2.156 m',
    region: 'alps',
    slots: [
      {
        time: 'Dag',
        title: '🚡 Shinhotaka Ropeway',
        tags: ['hike'],
        note: 'Japan\'s enige dubbeldeks gondola naar 2.156m. Bus ~80 min. Sneeuw in april!',
        tip: '⚡ Warme kleding mee. Bus+ropeway dagkaart bij JTB naast station. Met de huurauto kan ook.',
        bookUrl: 'https://www.shinhotaka-ropeway.jp/en/',
        mapsQuery: 'Shinhotaka Ropeway Takayama',
      },
      {
        time: 'Avond',
        title: '♨️ Onsen + Hida beef diner',
        tags: ['onsen', 'food'],
        note: '',
      },
    ],
    restaurants: [
      {
        name: '🥩 Suzuya Restaurant',
        type: 'Hida beef sukiyaki',
        tip: 'Huiselijk Hida beef sukiyaki in een traditioneel koopmanspand. Warm en lokaal.',
        mapsUrl: mapsUrl('Suzuya Restaurant Takayama Hida beef'),
      },
      {
        name: '🍺 Izakaya Hidayansa',
        type: 'Izakaya',
        tip: '100+ items, A5 Hida beef sashimi, skewers en hoba miso. Lokale izakaya met sake tasting.',
        mapsUrl: mapsUrl('Izakaya Hidayansa Takayama'),
      },
      {
        name: '🧈 Center4 Hamburgers',
        type: 'Hida beef burger',
        tip: 'Hida beef burger in een antieke, gezellige ruimte. Top 5 alltime burger. Uniek in Takayama.',
        mapsUrl: mapsUrl('Center4 Hamburgers Takayama'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // SHIRAKAWA-GO / KANAZAWA (28–29 apr)
  // ═══════════════════════════════════════
  {
    date: '28 apr',
    title: '🏘️ Takayama → Shirakawa-go → Kanazawa',
    subtitle: 'Auto inleveren → bus → gassho-dorp → Higashi Chaya',
    region: 'kanazawa',
    slots: [
      {
        time: 'Ochtend',
        title: '🚗 Huurauto inleveren Takayama',
        tags: ['transit'],
        note: 'Vol tanken en inleveren, daarna naar het busstation naast Takayama Station. Hida beef onigiri voor onderweg.',
      },
      {
        time: 'Ochtend',
        title: '🚌 Bus Takayama → Shirakawa-go',
        tags: ['transit'],
        note: 'Nohi Bus, ~50 min. Alleen met reservering. Vertrektijd nog checken.',
        tip: '⚡ Bussen vol in Golden Week — vooraf reserveren via nouhibus.co.jp! Boek de rit naar Kanazawa meteen mee.',
        bookUrl: 'https://www.nouhibus.co.jp/route_bus/takayama-shirakawago-line-en/',
      },
      {
        time: 'Middag',
        title: '🏘️ Shirakawa-go — een paar uur in Ogimachi',
        tags: ['must-see'],
        note: 'UNESCO. 114 gassho-zukuri huizen met steile rieten daken. Door het dorp lopen, een boerderij van binnen bekijken en omhoog naar het Shiroyama-uitkijkpunt.',
        tip: '⚡ Koffers kunnen in de bagageopslag bij de busterminal — beschikbaarheid en prijs nog checken.',
        mapsQuery: 'Shirakawa-go Gifu',
      },
      {
        time: 'Middag',
        title: '🚌 Bus Shirakawa-go → Kanazawa',
        tags: ['transit'],
        note: 'Ruim een uur naar Kanazawa Station. Ook deze rit vooraf reserveren. Vertrektijd nog checken.',
      },
      {
        time: 'Avond',
        title: '🏮 Higashi Chaya — geishawijk',
        tags: ['must-see'],
        note: 'Houten theehuizen uit de Edo-tijd, lantaarns en smalle straatjes. \'s Avonds rustig en op zijn mooist. Bladgoud-softijs 🍦 als de winkels nog open zijn.',
        mapsQuery: 'Higashi Chaya District Kanazawa',
      },
    ],
    restaurants: [
      {
        name: '🍣 Mori Mori Sushi Omicho',
        type: 'Kaiten sushi',
        tip: 'Lopende-band sushi met vis uit de Japanse Zee. Populair — kom vroeg of reken op een wachtrij.',
        mapsUrl: mapsUrl('Mori Mori Sushi Omicho Kanazawa'),
      },
      {
        name: '🍛 Go Go Curry',
        type: 'Kanazawa curry',
        tip: 'Dikke donkere curry met katsu en kool op een stalen bord. Snel, goedkoop en vullend.',
        mapsUrl: mapsUrl('Go Go Curry Kanazawa'),
      },
      {
        name: '🍶 Izakaya Fuwari',
        type: 'Izakaya',
        tip: 'Lokale izakaya in een oud stadshuis. Verse vis en groenten uit de regio. Reserveren aan te raden.',
        mapsUrl: mapsUrl('Fuwari izakaya Kanazawa'),
      },
    ],
  },
  {
    date: '29 apr',
    title: '🌸 Kanazawa → Hiroshima',
    subtitle: 'Omicho → Kenrokuen → museum → trein',
    region: 'kanazawa',
    slots: [
      {
        time: 'Ochtend',
        title: '🐟 Omicho Market',
        tags: ['food'],
        note: 'De keuken van Kanazawa: overdekte markt vol kraampjes met krab, oesters en vis uit de Japanse Zee. Ontbijten met een kaisen-don.',
        mapsQuery: 'Omicho Market Kanazawa',
      },
      {
        time: 'Ochtend',
        title: '🌳 Kenrokuen + Kanazawa Castle Park',
        tags: ['must-see'],
        note: 'Een van de drie mooiste tuinen van Japan. Vijvers, theehuizen en de beroemde Kotoji-lantaarn. Het kasteelpark ligt er direct naast.',
        tip: '⚡ Openingstijden en entree nog checken.',
        mapsQuery: 'Kenrokuen Garden Kanazawa',
      },
      {
        time: 'Middag',
        title: '🎨 21st Century Museum of Contemporary Art',
        tags: ['culture'],
        note: 'Rond glazen gebouw met moderne kunst. Bekendst: het Zwembad van Leandro Erlich, waar je "onder water" kunt staan.',
        tip: '⚡ Voor de binnenkant van het zwembad is een tijdslot nodig — reserveren en openingstijden nog checken.',
        bookUrl: 'https://www.kanazawa21.jp/en/',
        mapsQuery: '21st Century Museum of Contemporary Art Kanazawa',
      },
      {
        time: 'Middag',
        title: '🚄 Trein Kanazawa → Hiroshima',
        tags: ['transit'],
        note: 'Hokuriku Shinkansen naar Tsuruga, Thunderbird naar Shin-Osaka, dan Sanyo Shinkansen naar Hiroshima. Reken op 4 tot 5 uur. Tijden nog checken.',
        tip: '⚡ Eerste dag van Golden Week (Showa-dag) — gereserveerde stoelen voor alle drie de treinen!',
      },
      {
        time: 'Avond',
        title: '🥞 Okonomiyaki in Hiroshima',
        tags: ['food'],
        note: 'Hiroshima-stijl okonomiyaki met noedels op teppan grill. Verdiend na de reisdag.',
        mapsQuery: 'Okonomimura Hiroshima',
      },
    ],
    restaurants: [
      {
        name: '🍣 Mori Mori Sushi Omicho',
        type: 'Kaiten sushi',
        tip: 'Lunch in Kanazawa: lopende-band sushi met vis uit de Japanse Zee. Kom vroeg of reken op een wachtrij.',
        mapsUrl: mapsUrl('Mori Mori Sushi Omicho Kanazawa'),
      },
      {
        name: '🥞 Nagataya',
        type: 'Okonomiyaki',
        tip: 'Beroemdste Hiroshima okonomiyaki plek, direct bij Peace Park. Wachtrij ~30 min maar waard.',
        mapsUrl: mapsUrl('Nagataya Hiroshima okonomiyaki'),
      },
      {
        name: '🦪 Ekohiiki',
        type: 'Oesters',
        tip: 'Verse Hiroshima oesters in alle stijlen: gebakken, gegrild, rauw. English menu. 3 min van de Dome.',
        mapsUrl: mapsUrl('Ekohiiki Hiroshima oyster restaurant'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // HIROSHIMA (29 apr – 1 mei)
  // ═══════════════════════════════════════
  {
    date: '30 apr',
    title: '🕊️ Hiroshima + Miyajima',
    subtitle: 'Peace Park → Mt. Misen hike',
    region: 'hiroshima',
    slots: [
      {
        time: '08:30',
        title: '⚛️ Atomic Bomb Dome + Peace Memorial Park',
        tags: ['must-see'],
        note: 'Cenotaph, Children\'s Peace Monument, Peace Flame. \'s Ochtends rustig.',
        mapsQuery: 'Hiroshima Peace Memorial Park',
      },
      {
        time: '09:00',
        title: '🏛️ Peace Memorial Museum',
        tags: ['culture'],
        note: 'Plan 1,5–2 uur. Diep indrukwekkend.',
        tip: '⚡ Ga vroeg — extreem druk 11–15u. Vertel de kids vooraf het verhaal van Sadako Sasaki.',
        bookUrl: 'https://hpmmuseum.jp/?lang=eng',
      },
      {
        time: '11:00',
        title: '🥞 Okonomimura — lunch',
        tags: ['food'],
        note: 'Hiroshima-stijl okonomiyaki met noedels op teppan grill. Meerdere kraampjes.',
        mapsQuery: 'Okonomimura Hiroshima',
      },
      {
        time: '13:30',
        title: '⛴️ Ferry naar Miyajima Island',
        tags: ['transit'],
        note: 'Vertrek vanuit Peace Park pier (~45 min, ¥2.200).',
      },
      {
        time: '14:30',
        title: '⛩️ Itsukushima Shrine + Floating Torii Gate',
        tags: ['must-see'],
        note: 'UNESCO. Bij vloed "drijft" de torii. Wilde herten lopen vrij rond!',
        mapsQuery: 'Itsukushima Shrine Miyajima',
      },
      {
        time: '15:00',
        title: '🗻 Mt. Misen — ropeway + hike',
        tags: ['hike'],
        note: 'Ropeway (~14 min, ¥2.000 retour) → 30 min naar top 535m → afdalen Daisho-in trail (~1,5u): oerbos, tempels, eeuwige vlam.',
        tip: '⚡ De 1.200-jarige vlam bovenop is dezelfde die de Peace Flame in Hiroshima aanstak.',
        bookUrl: 'https://miyajima-ropeway.info/en/',
      },
      {
        time: '17:30',
        title: '🍡 Sunset bij torii + momiji manju',
        tags: ['food'],
        note: 'Lokale wafeltjes in esdoornbladvorm bij het dorpje.',
      },
      {
        time: '19:00',
        title: '⛴️ Ferry terug + diner Hiroshima',
        tags: ['transit'],
        note: '',
      },
    ],
    restaurants: [
      {
        name: '🥞 Nagataya',
        type: 'Okonomiyaki',
        tip: 'Beroemdste Hiroshima okonomiyaki plek, direct bij Peace Park. Wachtrij ~30 min maar waard.',
        mapsUrl: mapsUrl('Nagataya Hiroshima okonomiyaki'),
      },
      {
        name: '🦪 Ekohiiki',
        type: 'Oesters',
        tip: 'Verse Hiroshima oesters in alle stijlen: gebakken, gegrild, rauw. English menu. 3 min van de Dome.',
        mapsUrl: mapsUrl('Ekohiiki Hiroshima oyster restaurant'),
      },
      {
        name: '🍜 Okkundou Mazemen',
        type: 'Mazemen ramen',
        tip: 'TripAdvisor Excellence award. Bijzondere mazemen ramen langs de Motoyasu rivier.',
        mapsUrl: mapsUrl('Okkundou Mazemen Hiroshima'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // ONOMICHI (1–3 mei)
  // ═══════════════════════════════════════
  {
    date: '1 mei',
    title: '⛩️ Hiroshima → Onomichi',
    subtitle: 'Korte treinrit → tempelwandeling → steegjes → ramen',
    region: 'onomichi',
    slots: [
      {
        time: 'Ochtend',
        title: '🏯 Hiroshima Castle (optioneel)',
        tags: ['culture'],
        note: 'Samoerai kasteel met museum, 20 min van Peace Park.',
        mapsQuery: 'Hiroshima Castle',
      },
      {
        time: 'Ochtend',
        title: '🚆 Trein Hiroshima → Onomichi',
        tags: ['transit'],
        note: 'Rechtstreeks met de JR Sanyo-lijn, of Shinkansen tot Mihara en daar overstappen. Tijden nog checken.',
      },
      {
        time: 'Middag',
        title: '🍜 Onomichi ramen — lunch',
        tags: ['food'],
        note: 'Sojabouillon met vis, platte noedels en stukjes varkensvet. Simpel en verslavend.',
      },
      {
        time: 'Middag',
        title: '🚡 Senko-ji + ropeway',
        tags: ['must-see'],
        note: 'Met de kabelbaan de heuvel op: uitzicht over de Seto Binnenzee en de eilanden. De rode tempel hangt tegen de rots.',
        tip: '⚡ Ropeway-tijden en prijs nog checken. Lopend naar beneden is het leukst.',
        mapsQuery: 'Senkoji Temple Onomichi',
      },
      {
        time: 'Middag',
        title: '🐈 Tempelwandeling + Kattensteegje',
        tags: ['hike'],
        note: 'Te voet omlaag over smalle trappen en door steegjes langs oude tempels. In Neko no Hosomichi zitten overal katten — echte en geschilderde.',
        mapsQuery: 'Neko no Hosomichi Onomichi',
      },
      {
        time: 'Avond',
        title: '🌅 Havenkade + Onomichi U2',
        tags: ['food'],
        note: 'Oud pakhuis aan het water met restaurant, bakkerij en fietshotel. Sunset over het kanaal naar Mukaishima.',
        mapsQuery: 'Onomichi U2',
      },
    ],
    restaurants: [
      {
        name: '🍜 Onomichi Ramen Ichibankan',
        type: 'Onomichi ramen',
        tip: 'Bekendste ramenzaak aan de kade. Wachtrij in Golden Week — kom buiten de piekuren.',
        mapsUrl: mapsUrl('Onomichi Ramen Ichibankan'),
      },
      {
        name: '🍦 Karasawa',
        type: 'IJs',
        tip: 'Ouderwetse ijssalon aan het water. Neem de ijs-monaka: vanille-ijs in een krokante wafel.',
        mapsUrl: mapsUrl('Karasawa ice cream Onomichi'),
      },
      {
        name: '🥐 Onomichi U2',
        type: 'Restaurant & bakkerij',
        tip: 'Grill, café en bakkerij in het oude pakhuis. Ook goed voor ontbijt voor de fietsdag.',
        mapsUrl: mapsUrl('Onomichi U2'),
      },
    ],
  },
  {
    date: '2 mei',
    title: '🚴 Shimanami Kaido per e-bike',
    subtitle: 'Over de eerste eilanden naar Setoda → ferry terug',
    region: 'onomichi',
    slots: [
      {
        time: 'Ochtend',
        title: '🚲 E-bikes ophalen in Onomichi',
        tags: ['cycling'],
        note: 'Bij de haven of bij Onomichi U2. Vroeg starten: in Golden Week zijn de fietsen snel weg.',
        tip: '⚡ Vooraf reserveren! Mogen e-bikes in Setoda ingeleverd worden of moeten ze mee terug op de ferry? Nog checken.',
        bookUrl: 'https://shimanami-cycle.or.jp/',
        mapsQuery: 'Onomichi Port rental cycle terminal',
      },
      {
        time: 'Ochtend',
        title: '⛴️ Pontje naar Mukaishima',
        tags: ['transit'],
        note: 'De route begint met een paar minuten varen — de eerste brug is niet geschikt voor fietsers. Daarna de blauwe lijn op de weg volgen.',
      },
      {
        time: 'Ochtend',
        title: '🌉 Innoshima Bridge → Innoshima',
        tags: ['cycling'],
        note: 'Fietspad onder het wegdek van de brug door. Rustige kustweg, citrusboomgaarden en uitzicht over de Seto Binnenzee.',
        mapsQuery: 'Innoshima Bridge',
      },
      {
        time: 'Middag',
        title: '🍋 Ikuchi Bridge → Setoda (Ikuchijima)',
        tags: ['must-see'],
        note: 'Het citroeneiland van Japan. Lunch en gelato in het Shiomachi-winkelstraatje. In totaal zo\'n 30 km fietsen vanaf Onomichi.',
        mapsQuery: 'Setoda Ikuchijima',
      },
      {
        time: 'Middag',
        title: '🏛️ Kosan-ji + Hill of Hope',
        tags: ['culture'],
        note: 'Bonte tempel met daarboven een witmarmeren heuveltuin met zeezicht. Entree en openingstijden nog checken.',
        mapsQuery: 'Kosanji Temple Setoda',
      },
      {
        time: 'Middag',
        title: '⛴️ Ferry Setoda → Onomichi',
        tags: ['transit'],
        note: 'Fietsen mogen mee, maar het aantal plekken is beperkt. Vertrektijden nog checken.',
        tip: '⚡ Mis de laatste boot niet — zoek de dienstregeling op vóór vertrek.',
      },
      {
        time: 'Avond',
        title: 'Diner in Onomichi',
        tags: ['food'],
        note: 'Verdiend na een dag fietsen. Okonomiyaki in Onomichi-stijl of nog een kom ramen.',
      },
    ],
    restaurants: [
      {
        name: '🍦 Dolce Setoda',
        type: 'Gelato',
        tip: 'Gelato van lokale citroen en mandarijn, aan het water langs de fietsroute. Vaste stop voor fietsers.',
        mapsUrl: mapsUrl('Dolce Setoda gelato Ikuchijima'),
      },
      {
        name: '🍋 Shiomachi Shotengai',
        type: 'Street food',
        tip: 'Winkelstraatje van de haven van Setoda naar Kosan-ji. Kroketten, octopus en alles met citroen.',
        mapsUrl: mapsUrl('Shiomachi Shotengai Setoda'),
      },
      {
        name: '🍜 Onomichi Ramen Ichibankan',
        type: 'Onomichi ramen',
        tip: 'Bekendste ramenzaak aan de kade. Wachtrij in Golden Week — kom buiten de piekuren.',
        mapsUrl: mapsUrl('Onomichi Ramen Ichibankan'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // TOKYO (3–6 mei)
  // ═══════════════════════════════════════
  {
    date: '3 mei',
    title: '🚄 Onomichi → Tokyo',
    subtitle: 'Shinkansen via Fukuyama → avond Tokyo',
    region: 'tokyo',
    slots: [
      {
        time: 'Ochtend',
        title: '☕ Laatste ochtend Onomichi',
        tags: ['food'],
        note: 'Rustig ontbijt aan de kade en nog een keer door de overdekte winkelstraat.',
      },
      {
        time: 'Ochtend',
        title: '🚆 Trein Onomichi → Fukuyama',
        tags: ['transit'],
        note: 'Korte rit over de Sanyo-lijn naar het Shinkansen-station. Tijden nog checken.',
      },
      {
        time: 'Middag',
        title: '🚄 Shinkansen Fukuyama → Tokyo',
        tags: ['transit'],
        note: 'Rechtstreekse Nozomi, ongeveer 3,5 uur. Ekiben kopen voor onderweg. Tijden nog checken.',
        tip: '⚡ Midden in Golden Week — gereserveerde stoelen! Met een JR Pass is voor de Nozomi een toeslag nodig.',
      },
      {
        time: 'Avond',
        title: '🏙️ Aankomst Tokyo — check-in',
        tags: ['transit'],
        note: 'Rustige avond in de buurt van het hotel.',
      },
    ],
    restaurants: [],
  },
  {
    date: '4 mei',
    title: '🎸 Shimokitazawa + Nakameguro',
    subtitle: 'Tokyo\'s coolste buurten',
    region: 'tokyo',
    slots: [
      {
        time: 'Ochtend',
        title: '🎸 Shimokitazawa',
        tags: ['must-see'],
        note: 'Tokyo\'s bohemian hart. Vintage shops, onafhankelijke cafés, livemuziek. Ooit door Vogue verkozen tot coolste wijk ter wereld.',
        tip: '⚡ Odakyu trein vanuit Shinjuku of Keio Inokashira vanuit Shibuya. ~15 min.',
        mapsQuery: 'Shimokitazawa Tokyo',
      },
      {
        time: '~12:00',
        title: '🍛 Lunch curry Shimokitazawa',
        tags: ['food'],
        note: '',
      },
      {
        time: '14:00',
        title: '🌊 Nakameguro — Meguro Rivier',
        tags: ['must-see'],
        note: 'Wandelen langs de rivier met trendy cafés, galleries en restaurantjes.',
        mapsQuery: 'Nakameguro Meguro River Tokyo',
      },
      {
        time: 'Avond',
        title: 'Diner Nakameguro of Ebisu',
        tags: ['food'],
        note: 'Geweldige izakaya\'s onder de spoorlijn.',
      },
    ],
    restaurants: [
      {
        name: '🍛 Curry buurt Shimokitazawa',
        type: 'Curry',
        tip: 'Shimokitazawa staat bekend als curry-hoofdstad. Kies willekeurig een van de kleine zaakjes.',
        mapsUrl: mapsUrl('Shimokitazawa curry Tokyo'),
      },
      {
        name: '☕ Onibus Coffee Nakameguro',
        type: 'Koffie',
        tip: 'Beroemde derde-golf koffie direct aan de Meguro rivier. Perfecte plek voor pauze.',
        mapsUrl: mapsUrl('Onibus Coffee Nakameguro Tokyo'),
      },
      {
        name: '🍷 Izakaya onder de spoorlijnen',
        type: 'Izakaya / bars',
        tip: 'Loop onder de Tokyu-rails langs Nakameguro. Tientallen kleine bars en izakaya\'s. Kies op gevoel.',
        mapsUrl: mapsUrl('Nakameguro under railway bar Tokyo'),
      },
    ],
  },
  {
    date: '5 mei',
    title: '🦌 Harajuku + Meiji + Kichijoji',
    subtitle: 'Cultuur → kawaii → natuur',
    region: 'tokyo',
    slots: [
      {
        time: '09:00',
        title: '🌳 Meiji Jingu Shrine',
        tags: ['culture'],
        note: 'Indrukwekkend Shinto-heiligdom in het bos, midden in de stad. Gratis. Rust en groen.',
        mapsQuery: 'Meiji Jingu Shrine Tokyo',
      },
      {
        time: '10:30',
        title: '🛍️ Harajuku — Takeshita Street + Omotesando',
        tags: ['must-see'],
        note: 'Kawaii cultuur, cosplay, cotton candy, gekke mode. Omotesando voor architectuur.',
        mapsQuery: 'Takeshita Street Harajuku Tokyo',
      },
      {
        time: '~13:30',
        title: '🦢 Kichijoji — Inokashira Park',
        tags: ['hike'],
        note: 'Pedaalbootjes in zwanenvorm huren (¥700/30 min). Kleine dierentuin.',
        tip: '⚡ De eenogige zwanenboot brengt geluk in de liefde — probeer die te pakken!',
        mapsQuery: 'Inokashira Park Kichijoji Tokyo',
      },
      {
        time: 'Avond',
        title: '🎵 Kichijoji winkelen + diner',
        tags: ['food'],
        note: 'Harmonica Yokocho: verborgen barsteegje. Lokale restaurantjes.',
      },
    ],
    restaurants: [
      {
        name: '🌮 Harajuku street food',
        type: 'Street food',
        tip: 'Takeshita Street: cottoncandy, crepes, kakigori. Budget ¥500–1000 per snack.',
        mapsUrl: mapsUrl('Takeshita Street Harajuku Tokyo'),
      },
      {
        name: '🍻 Harmonica Yokocho — Kichijoji',
        type: 'Bars & izakaya',
        tip: 'Verborgen steegje vol minibars na het park. Lokale sfeer, super gezellig \'s avonds.',
        mapsUrl: mapsUrl('Harmonica Yokocho Kichijoji Tokyo'),
      },
      {
        name: '🍡 Inokashira Park picknicken',
        type: 'Picknick',
        tip: 'Koop bento bij een depachika (warenhuis foodcourt) en eet bij het meer.',
        mapsUrl: mapsUrl('Inokashira Park Kichijoji Tokyo'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // SHIMODA / IZU (6–9 mei)
  // ═══════════════════════════════════════
  {
    date: '6 mei',
    title: '🏖️ Tokyo → Shimoda',
    subtitle: 'Directe trein naar Izu → eerste strandmiddag',
    region: 'shimoda',
    slots: [
      {
        time: 'Ochtend',
        title: '🚆 Limited express Odoriko → Izukyu-Shimoda',
        tags: ['transit'],
        note: 'Rechtstreeks vanaf Tokyo Station langs de kust van Izu, ruim 2,5 uur. Ga aan de zeekant zitten. Tijden nog checken.',
        tip: '⚡ Stoelen reserveren. De luxe Saphir Odoriko is een optie. Een JR Pass geldt maar tot Ito; het laatste stuk betaal je apart.',
      },
      {
        time: 'Middag',
        title: '🏨 Check-in Shimoda',
        tags: ['transit'],
        note: 'Bagage droppen en door naar het strand.',
      },
      {
        time: 'Middag',
        title: '🏖️ Shirahama Beach',
        tags: ['beach'],
        note: 'Lang wit zandstrand met helderblauw water, een van de mooiste van Izu. Korte busrit vanaf het station. Rode torii op de rotsen bij Shirahama Shrine.',
        mapsQuery: 'Shirahama Ohama Beach Shimoda',
      },
      {
        time: 'Avond',
        title: '🐟 Diner: kinmedai',
        tags: ['food'],
        note: 'Shimoda is dé haven voor kinmedai (goudoogbaars). Gestoofd in soja of als sashimi.',
      },
    ],
    restaurants: [
      {
        name: '🐟 Gorosaya',
        type: 'Vis / kinmedai',
        tip: 'Bekend visrestaurant vlak bij het station. Kinmedai in alle varianten. Reserveren aan te raden.',
        mapsUrl: mapsUrl('Gorosaya Shimoda'),
      },
      {
        name: '🍔 Ra-maru',
        type: 'Shimoda burger',
        tip: 'Burger met gefrituurde kinmedai en camembert, in het havengebouw Kaikoku Shimoda Minato.',
        mapsUrl: mapsUrl('Ra-maru Shimoda burger'),
      },
      {
        name: '☕ Perry Road cafés',
        type: 'Cafés & bars',
        tip: 'Oud straatje langs een kanaaltje met wilgen en stenen bruggetjes. Kleine cafés in oude pakhuizen.',
        mapsUrl: mapsUrl('Perry Road Shimoda'),
      },
    ],
  },
  {
    date: '7 mei',
    title: '🏄 Surfles & stranddag',
    subtitle: 'Shirahama of Tatadohama',
    region: 'shimoda',
    slots: [
      {
        time: 'Ochtend',
        title: '🏄 Beginner surfles',
        tags: ['surf'],
        note: 'Bij een Engelstalige surfschool op Shirahama of Tatadohama. Board en wetsuit meestal inbegrepen — nog checken.',
        tip: '⚡ Vooraf boeken en vragen op welk strand de les is: dat hangt af van de golven. Het water is in mei nog fris, dus wetsuit aan.',
        mapsQuery: 'Tatadohama Beach Shimoda',
      },
      {
        time: 'Middag',
        title: '🏖️ Strand',
        tags: ['beach'],
        note: 'Relaxen, doorsurfen of bodyboarden. Lunch bij een strandcafé.',
      },
      {
        time: 'Avond',
        title: '🌉 Perry Road',
        tags: ['culture'],
        note: 'Avondwandeling langs het kanaaltje waar commodore Perry in 1854 doorheen liep. Lantaarns, bruggetjes en kleine bars.',
        mapsQuery: 'Perry Road Shimoda',
      },
    ],
    restaurants: [
      {
        name: '🐟 Gorosaya',
        type: 'Vis / kinmedai',
        tip: 'Bekend visrestaurant vlak bij het station. Kinmedai in alle varianten. Reserveren aan te raden.',
        mapsUrl: mapsUrl('Gorosaya Shimoda'),
      },
      {
        name: '🍔 Ra-maru',
        type: 'Shimoda burger',
        tip: 'Burger met gefrituurde kinmedai en camembert, in het havengebouw Kaikoku Shimoda Minato.',
        mapsUrl: mapsUrl('Ra-maru Shimoda burger'),
      },
      {
        name: '☕ Perry Road cafés',
        type: 'Cafés & bars',
        tip: 'Oud straatje langs een kanaaltje met wilgen en stenen bruggetjes. Kleine cafés in oude pakhuizen.',
        mapsUrl: mapsUrl('Perry Road Shimoda'),
      },
    ],
  },
  {
    date: '8 mei',
    title: '🌊 Vrije stranddag',
    subtitle: 'Strand → kustwandeling → onsen',
    region: 'shimoda',
    slots: [
      {
        time: 'Ochtend',
        title: '🏖️ Strand naar keuze',
        tags: ['beach'],
        note: 'Shirahama voor wit zand, Tatadohama voor surf, of het rustige Sotoura-baaitje met kalm water.',
        mapsQuery: 'Sotoura Beach Shimoda',
      },
      {
        time: 'Middag',
        title: '🥾 Kustwandeling Kaap Tsumekizaki',
        tags: ['hike'],
        note: 'Pad over de kliffen naar de vuurtoren, met uitzicht op de Izu-eilanden. Onderaan de kaap liggen bijzondere zeshoekige rotsen.',
        mapsQuery: 'Tsumekizaki Shimoda',
      },
      {
        time: 'Avond',
        title: '♨️ Onsen',
        tags: ['onsen'],
        note: 'Shimoda zit vol warme bronnen; veel hotels en ryokans hebben een bad voor dagbezoekers. Adres en tijden nog checken.',
      },
    ],
    restaurants: [
      {
        name: '🐟 Gorosaya',
        type: 'Vis / kinmedai',
        tip: 'Bekend visrestaurant vlak bij het station. Kinmedai in alle varianten. Reserveren aan te raden.',
        mapsUrl: mapsUrl('Gorosaya Shimoda'),
      },
      {
        name: '🍔 Ra-maru',
        type: 'Shimoda burger',
        tip: 'Burger met gefrituurde kinmedai en camembert, in het havengebouw Kaikoku Shimoda Minato.',
        mapsUrl: mapsUrl('Ra-maru Shimoda burger'),
      },
      {
        name: '☕ Perry Road cafés',
        type: 'Cafés & bars',
        tip: 'Oud straatje langs een kanaaltje met wilgen en stenen bruggetjes. Kleine cafés in oude pakhuizen.',
        mapsUrl: mapsUrl('Perry Road Shimoda'),
      },
    ],
  },
  {
    date: '9 mei',
    title: '🚆 Shimoda → Tokyo',
    subtitle: 'Ochtend strand → trein → laatste avond',
    region: 'shimoda',
    slots: [
      {
        time: 'Ochtend',
        title: '🏖️ Laatste ochtend aan het strand',
        tags: ['beach'],
        note: 'Nog één keer zwemmen of langs de vloedlijn lopen. Bagage zolang bij het hotel of in een kluis op het station.',
      },
      {
        time: 'Middag',
        title: '🚆 Odoriko → Tokyo',
        tags: ['transit'],
        note: 'Rechtstreeks terug naar Tokyo. Tijden nog checken.',
        tip: '⚡ Zondagmiddag is het druk richting Tokyo — stoelen reserveren.',
      },
      {
        time: 'Avond',
        title: '🌃 Laatste avond Tokyo',
        tags: ['food'],
        note: 'Afscheidsdiner, laatste souvenirs en koffers pakken. Morgen de vlucht naar huis.',
      },
    ],
    restaurants: [
      {
        name: '🥩 Tonkatsu Marugo',
        type: 'Tonkatsu',
        tip: 'Michelin Bib Gourmand. Beste tonkatsu van Tokyo, 5 min van Akihabara. Juicy en betaalbaar.',
        mapsUrl: mapsUrl('Tonkatsu Marugo Akihabara Tokyo'),
      },
      {
        name: '🍣 Magurobito (Yodobashi Akiba 8F)',
        type: 'Sushi',
        tip: 'Verse sushi hoog boven Akihabara. Conveyor belt maar topkwaliteit. Uitzicht over de stad.',
        mapsUrl: mapsUrl('Magurobito Yodobashi Akiba Tokyo'),
      },
      {
        name: '🍻 Nikuya Yokocho',
        type: 'BBQ / Wagyu',
        tip: 'All-you-can-eat BBQ met Wagyu/Kobe beef. 1 min van station. Ideaal na lange dag shoppen.',
        mapsUrl: mapsUrl('Nikuya Yokocho Akihabara Tokyo'),
      },
    ],
  },

  // ═══════════════════════════════════════
  // TOKYO (9–10 mei)
  // ═══════════════════════════════════════
  {
    date: '10 mei',
    title: '🎌 Vrije dag + terugreis',
    subtitle: 'Eigen keuze → vertrek',
    region: 'tokyo',
    slots: [
      {
        time: 'Ochtend',
        title: '🐟 Opties: Tsukiji vroeg ontbijt',
        tags: ['food'],
        note: 'Vers vis-ontbijt. Of: Kagurazaka (Frans-Japans, geisha steegjes), sumo kijken Ryogoku, meer Akihabara.',
      },
      {
        time: 'Middag',
        title: '🍱 Laatste lunch Tokyo',
        tags: ['food'],
        note: 'Ramen, conveyor belt sushi, of depachika warenhuis foodcourt.',
      },
      {
        time: 'Vlucht',
        title: '✈️ Terugreis Japan',
        tags: ['transit'],
        note: 'Narita of Haneda Airport — vlucht nog te boeken. Sayonara Japan! 🇯🇵',
      },
    ],
    restaurants: [
      {
        name: '🐟 Tsukiji Outer Market',
        type: 'Sushi / seafood',
        tip: 'Vroeg voor verse sushi ontbijt. Kom voor 09:00. Kaisen-don of uni direct uit de hand.',
        mapsUrl: mapsUrl('Tsukiji Outer Market Tokyo'),
      },
      {
        name: '🏬 Depachika — Tokyo Station',
        type: 'Warenhuis foodcourt',
        tip: 'Ondergronds foodcourt van een warenhuis. Beste bento\'s, wagashi en delicatessen van Japan.',
        mapsUrl: mapsUrl('Tokyo Station Depachika'),
      },
      {
        name: '🍜 Ichiran Ramen',
        type: 'Ramen',
        tip: 'Solo ramen in eigen houten hokje. Unieke Japanse eetervaring, familiepakket mogelijk.',
        mapsUrl: mapsUrl('Ichiran Ramen Akihabara Tokyo'),
      },
    ],
  },
]

export const todoItems: TodoItem[] = [
  { text: '🪪 Internationaal rijbewijs — ANWB', urgent: true },
  { text: '✈️ Vluchten Amsterdam ⇄ Tokyo (21 apr / 10 mei) — nog te boeken', urgent: true },
  { text: '🏨 Overnachting Onomichi (1–3 mei) — Golden Week weekend, vroeg boeken!', urgent: true },
  { text: '🚄 Trein Kanazawa → Hiroshima (29 apr) — stoelen reserveren, Golden Week!', urgent: true },
  { text: '🚄 Trein Onomichi/Fukuyama → Tokyo (3 mei) — stoelen reserveren, Golden Week!', urgent: true },
  { text: '🚌 Bus Takayama → Shirakawa-go → Kanazawa (28 apr) — reserveren verplicht' },
  { text: '🚗 Huurauto: ophalen Matsumoto (25 apr), inleveren Takayama (28 apr)' },
  { text: '🚲 E-bikes Shimanami Kaido huren (2 mei)' },
  { text: '🏄 Surfles Shimoda boeken (7 mei) — Engelstalige surfschool' },
  { text: '🚆 Trein Tokyo → Shimoda (6 mei) en terug (9 mei)' },
  { text: '🚡 Shinhotaka dagkaart (JTB Takayama)' },
  { text: '🚴 Tokyo bike tour boeken (23 apr) — magical-trip.com' },
  { text: '🎫 Miyajima ropeway tickets' },
  { text: '💳 JR Pass vs losse tickets vergelijken' },
]

export const regionConfig = {
  tokyo: { label: '🏙️ Tokyo', bg: 'bg-blue-50', text: 'text-blue-900' },
  alps: { label: '🏔️ Matsumoto/Takayama', bg: 'bg-green-50', text: 'text-green-900' },
  kanazawa: { label: '🏮 Kanazawa', bg: 'bg-yellow-50', text: 'text-yellow-900' },
  hiroshima: { label: '🕊️ Hiroshima', bg: 'bg-orange-50', text: 'text-orange-900' },
  onomichi: { label: '🚴 Onomichi', bg: 'bg-teal-50', text: 'text-teal-900' },
  shimoda: { label: '🏖️ Shimoda', bg: 'bg-emerald-50', text: 'text-emerald-900' },
} as const

export const tagConfig: Record<string, { bg: string; text: string; icon: string }> = {
  'must-see': { bg: 'bg-orange-100', text: 'text-orange-800', icon: '🌟' },
  food: { bg: 'bg-green-100', text: 'text-green-800', icon: '🍜' },
  hike: { bg: 'bg-teal-100', text: 'text-teal-800', icon: '🥾' },
  onsen: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '♨️' },
  culture: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '🏯' },
  surf: { bg: 'bg-cyan-100', text: 'text-cyan-800', icon: '🏄' },
  beach: { bg: 'bg-amber-100', text: 'text-amber-800', icon: '🏖️' },
  cycling: { bg: 'bg-teal-100', text: 'text-teal-800', icon: '🚴' },
  transit: { bg: 'bg-gray-100', text: 'text-gray-600', icon: '🚄' },
}
