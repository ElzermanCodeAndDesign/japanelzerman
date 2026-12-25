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
  url?: string
}

function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export const days: Day[] = [
  // ═══════════════════════════════════════
  // HEENREIS (23 apr)
  // ═══════════════════════════════════════
  {
    date: '23 apr',
    title: '✈️ Vertrek uit Amsterdam',
    subtitle: 'Schiphol → Wenen → Tokyo',
    region: 'tokyo',
    slots: [
      {
        time: '09:55',
        title: '✈️ OS312 Amsterdam → Wenen',
        tags: ['transit'],
        note: 'Vertrek Schiphol 09:55, aankomst Wenen 11:45 (Terminal 3). Uitgevoerd door airBaltic. Overstap 1u45.',
      },
      {
        time: '13:30',
        title: '✈️ OS25 Wenen → Tokyo Narita',
        tags: ['transit'],
        note: 'Austrian Airlines, vertrek Wenen 13:30. Aankomst Narita Terminal 1 op 24 april om 08:50.',
        tip: '⚡ Per persoon 1 ruimbagage, 1 handbagage en 1 persoonlijk item. Stoelen zijn nog niet gekozen.',
      },
    ],
    restaurants: [],
  },
  // ═══════════════════════════════════════
  // MATSUMOTO / TAKAYAMA (24–28 apr)
  // ═══════════════════════════════════════
  {
    date: '24 apr',
    title: '🛬 Aankomst → Matsumoto',
    subtitle: 'Landen 08:50 → Shinjuku → Azusa → kasteelgracht',
    region: 'alps',
    slots: [
      {
        time: '08:50',
        title: '🛬 Aankomst Narita Terminal 1',
        tags: ['transit'],
        note: 'Douane en bagage, daarna met de trein naar Shinjuku. Aankomst daar rond 12:00.',
      },
      {
        time: 'Rond 13:00',
        title: '🚆 Limited express Azusa → Matsumoto',
        tags: ['transit'],
        note: 'Rechtstreeks vanaf Shinjuku de bergen in, aankomst rond 15:40. Exacte tijd nog checken.',
        tip: '⚡ Stoelen pas na de landing reserveren — de Azusa heeft alleen gereserveerde plaatsen.',
      },
      {
        time: 'Middag',
        title: '🏨 Inchecken Alpico Plaza Hotel',
        tags: ['transit'],
        note: '2 minuten lopen van station Matsumoto. Inchecken kan vanaf 15:00.',
        mapsQuery: 'Alpico Plaza Hotel Matsumoto',
      },
      {
        time: 'Avond',
        title: '🏯 Rondje kasteelgracht + vroeg eten',
        tags: ['food'],
        note: 'Rustig rondje langs de gracht van Matsumoto Castle, vroeg eten en op tijd naar bed.',
        mapsQuery: 'Matsumoto Castle',
      },
    ],
    restaurants: [],
  },
  {
    date: '25 apr',
    title: '🏯 Matsumoto → Takayama',
    subtitle: 'Kasteel → huurauto → soba → bergrit',
    region: 'alps',
    slots: [
      {
        time: '08:30',
        title: '🏯 Matsumoto Castle',
        tags: ['must-see'],
        note: 'Nationaal erfgoed — "Kraaikasteel" met slotgracht en koi. Bij opening naar binnen; openingstijd nog checken.',
        mapsQuery: 'Matsumoto Castle',
      },
      {
        time: 'Rond 11:00',
        title: '🚗 Huurauto ophalen Matsumoto',
        tags: ['transit'],
        note: 'Plan 45–60 min voor de auto. Internationaal rijbewijs mee!',
      },
      {
        time: 'Middag',
        title: '🍜 Soba lunch + Nawate Street',
        tags: ['food'],
        note: 'Matsumoto ligt in Nagano, het soba-hart van Japan. Koude zaru soba met tempura is de klassieker. Daarna door het kikker-thema straatje.',
        mapsQuery: 'Nawate Street Matsumoto',
      },
      {
        time: 'Middag',
        title: '🚗 Rijden Matsumoto → Takayama',
        tags: ['transit'],
        note: '~2,5u door de Japanse Alpen. Prachtig uitzicht.',
        tip: '⚡ Vertrek op tijd, zodat de bergrit bij daglicht is.',
      },
      {
        time: 'Avond',
        title: '♨️ Check-in Tokyu Stay Musubinoyu + onsen + diner',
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
        time: '16:00',
        title: '🏘️ Sanmachi Suji — Edo straatjes',
        tags: ['must-see'],
        note: 'Hida beef sushi 🥩, mitarashi dango 🍡, matcha soft serve 🍦, sake tasting 🍶.',
        mapsQuery: 'Sanmachi Suji Takayama',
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
  // ONOMICHI (1–2 mei)
  // ═══════════════════════════════════════
  {
    date: '1 mei',
    title: '🚴 Hiroshima → Onomichi + Shimanami Kaido',
    subtitle: 'Vroege trein → e-bike naar Setoda → ferry terug',
    region: 'onomichi',
    slots: [
      {
        time: 'Vroeg',
        title: '🚆 Trein Hiroshima → Onomichi',
        tags: ['transit'],
        note: 'Rechtstreeks met de JR Sanyo-lijn, of Shinkansen tot Mihara en daar overstappen. Koffers afgeven bij het hotel. Tijden nog checken.',
      },
      {
        time: 'Ochtend',
        title: '🚲 E-bikes ophalen in Onomichi',
        tags: ['cycling'],
        note: 'Bij de haven of bij Onomichi U2. In Golden Week zijn de fietsen snel weg.',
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
        time: 'Middag',
        title: '🌉 Innoshima Bridge → Innoshima',
        tags: ['cycling'],
        note: 'Fietspad onder het wegdek van de brug door. Rustige kustweg, citrusboomgaarden en uitzicht over de Seto Binnenzee.',
        mapsQuery: 'Innoshima Bridge',
      },
      {
        time: 'Middag',
        title: '🍋 Ikuchi Bridge → Setoda (Ikuchijima)',
        tags: ['must-see'],
        note: 'Het citroeneiland van Japan. Late lunch en gelato in het Shiomachi-winkelstraatje. In totaal zo\'n 30 km fietsen vanaf Onomichi.',
        mapsQuery: 'Setoda Ikuchijima',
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
        title: '🍜 Onomichi ramen',
        tags: ['food'],
        note: 'Sojabouillon met vis, platte noedels en stukjes varkensvet. Verdiend na een dag fietsen.',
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
  {
    date: '2 mei',
    title: '⛩️ Onomichi → Tokyo',
    subtitle: 'Senko-ji → steegjes → Shinkansen via Fukuyama',
    region: 'onomichi',
    slots: [
      {
        time: 'Ochtend',
        title: '🚡 Senko-ji + ropeway',
        tags: ['must-see'],
        note: 'Met de kabelbaan de heuvel op: uitzicht over de Seto Binnenzee en de eilanden. De rode tempel hangt tegen de rots.',
        tip: '⚡ Ropeway-tijden en prijs nog checken. Lopend naar beneden is het leukst.',
        mapsQuery: 'Senkoji Temple Onomichi',
      },
      {
        time: 'Ochtend',
        title: '🐈 Tempelwandeling + Kattensteegje',
        tags: ['hike'],
        note: 'Te voet omlaag over smalle trappen en door steegjes langs oude tempels. In Neko no Hosomichi zitten overal katten — echte en geschilderde.',
        mapsQuery: 'Neko no Hosomichi Onomichi',
      },
      {
        time: 'Middag',
        title: '🥐 Lunch aan de kade — Onomichi U2',
        tags: ['food'],
        note: 'Oud pakhuis aan het water met restaurant, bakkerij en fietshotel.',
        mapsQuery: 'Onomichi U2',
      },
      {
        time: 'Middag',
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

  // ═══════════════════════════════════════
  // TOKYO (2–6 mei)
  // ═══════════════════════════════════════
  {
    date: '3 mei',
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
        tip: '⚡ De vlucht vertrekt morgen om 11:20 vanaf Narita. Kies een hotel met een snelle verbinding: Ueno/Nippori (Skyliner) of Tokyo Station (Narita Express).',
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
    title: '✈️ Terugreis',
    subtitle: 'Narita → Frankfurt → Amsterdam',
    region: 'tokyo',
    slots: [
      {
        time: 'Vroeg',
        title: '🚆 Naar Narita Terminal 1',
        tags: ['transit'],
        note: 'Zorg dat je rond 08:30 op het vliegveld bent. Treintijden nog checken.',
      },
      {
        time: '11:20',
        title: '✈️ LH711 Tokyo Narita → Frankfurt',
        tags: ['transit'],
        note: 'Lufthansa, vertrek Narita Terminal 1 om 11:20, aankomst Frankfurt 18:40 (Terminal 1). Overstap 2u20.',
      },
      {
        time: '21:00',
        title: '✈️ LH1002 Frankfurt → Amsterdam',
        tags: ['transit'],
        note: 'Vertrek 21:00, aankomst Schiphol 22:10. Sayonara Japan! 🇯🇵',
      },
    ],
    restaurants: [],
  },
]

// Things taken out of a day that still need a place in the schedule.
export const unplannedDays: Day[] = [
  {
    date: 'Tokyo · dag nog kiezen',
    title: '🎮 Akihabara avond',
    subtitle: 'Stond op 24 april; past bij de Tokyo-dagen van 2–6 mei',
    region: 'tokyo',
    slots: [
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
]

export const todoItems: TodoItem[] = [
  { text: '🪪 Internationaal rijbewijs — ANWB', urgent: true },
  {
    text: '🏨 Overnachting Takayama (25–28 apr, 3 nachten) — vorig jaar: Tokyu Stay Musubinoyu',
    url: 'https://www.booking.com/searchresults.html?ss=Tokyu+Stay+Hida+Takayama+Musubinoyu&checkin=2027-04-25&checkout=2027-04-28&group_adults=4&no_rooms=1',
  },
  {
    text: '🏨 Overnachting Kanazawa (28–29 apr, 1 nacht)',
    url: 'https://www.booking.com/searchresults.html?ss=Kanazawa&checkin=2027-04-28&checkout=2027-04-29&group_adults=4&no_rooms=1',
  },
  {
    text: '🏨 Overnachting Hiroshima (29 apr – 1 mei, 2 nachten) — Golden Week',
    urgent: true,
    url: 'https://www.booking.com/searchresults.html?ss=Hiroshima&checkin=2027-04-29&checkout=2027-05-01&group_adults=4&no_rooms=1',
  },
  {
    text: '🏨 Overnachting Onomichi (1–2 mei, 1 nacht) — Golden Week weekend, vroeg boeken!',
    urgent: true,
    url: 'https://www.booking.com/searchresults.html?ss=Onomichi&checkin=2027-05-01&checkout=2027-05-02&group_adults=4&no_rooms=1',
  },
  {
    text: '🏨 Overnachting Shimoda (6–9 mei, 3 nachten)',
    url: 'https://www.booking.com/searchresults.html?ss=Shimoda%2C+Shizuoka&checkin=2027-05-06&checkout=2027-05-09&group_adults=4&no_rooms=1',
  },
  {
    text: '🏨 Overnachting Tokyo (9–10 mei, 1 nacht) — handig voor Narita',
    url: 'https://www.booking.com/searchresults.html?ss=Ueno%2C+Tokyo&checkin=2027-05-09&checkout=2027-05-10&group_adults=4&no_rooms=1',
  },
  { text: '🚄 Trein Kanazawa → Hiroshima (29 apr) — stoelen reserveren, Golden Week!', urgent: true },
  { text: '🚄 Trein Onomichi/Fukuyama → Tokyo (2 mei) — stoelen reserveren, Golden Week!', urgent: true },
  { text: '🚌 Bus Takayama → Shirakawa-go → Kanazawa (28 apr) — reserveren verplicht' },
  { text: '🚗 Huurauto: ophalen Matsumoto (25 apr), inleveren Takayama (28 apr)' },
  { text: '🚲 E-bikes Shimanami Kaido huren (1 mei)' },
  { text: '🏄 Surfles Shimoda boeken (7 mei) — Engelstalige surfschool' },
  { text: '🚆 Trein Shinjuku → Matsumoto (24 apr) — Azusa, stoelen pas na de landing reserveren' },
  { text: '🚆 Trein Tokyo → Shimoda (6 mei) en terug (9 mei)' },
  { text: '💺 Stoelen kiezen voor de vluchten (23 apr / 10 mei)' },
  { text: '🚡 Shinhotaka dagkaart (JTB Takayama)' },
  { text: '🚴 Tokyo bike tour boeken (3 mei) — magical-trip.com' },
  { text: '🎫 Miyajima ropeway tickets' },
  { text: '💳 JR Pass vs losse tickets vergelijken' },
]

export interface StayOption {
  name: string
  note: string
  url: string
  lastYear?: boolean
}

export interface Stay {
  place: string
  when: string
  note: string
  /** Set once the stay is booked; the options are then no longer shown. */
  booked?: { name: string; note: string; url: string }
  options: StayOption[]
}

// Accommodation per stay: what is booked, and the options for the rest.
export const stays: Stay[] = [
  {
    place: '🏯 Matsumoto — aankomst',
    when: '24–25 apr · 1 nacht',
    note: 'Na de landing direct door naar Matsumoto. Het hotel ligt op 2 minuten lopen van het station.',
    booked: {
      name: 'Alpico Plaza Hotel',
      note: 'Deluxe Twin voor 4 (2 bedden + 2 extra bedden), alleen kamer, met gratis parkeren. Inchecken vanaf 15:00, uitchecken 10:00. Betalen in het hotel. Annuleren kost geld vanaf 2 dagen vooraf. Geboekt door Annelies.',
      url: mapsUrl('Alpico Plaza Hotel Matsumoto'),
    },
    options: [],
  },
  {
    place: '🏔️ Takayama',
    when: '25–28 apr · 3 nachten',
    note: 'Naast het station, met onsen in huis.',
    options: [
      {
        name: 'Tokyu Stay Hida Takayama Musubinoyu',
        note: 'Family Twin voor vier personen, onsen-bad in het hotel, sommige kamers met wasmachine. Parkeren voor de huurauto navragen.',
        url: 'https://www.booking.com/searchresults.html?ss=Tokyu+Stay+Hida+Takayama+Musubinoyu',
        lastYear: true,
      },
    ],
  },
  {
    place: '🏮 Kanazawa',
    when: '28–29 apr · 1 nacht · nog in twijfel',
    note: 'Alleen als Kanazawa in de route blijft.',
    options: [
      {
        name: 'Hyatt House Kanazawa',
        note: 'Op loopafstand van het station, waar de bus aankomt en de trein vertrekt. Gericht op gezinnen.',
        url: 'https://www.booking.com/hotel/jp/hyatt-house-kanazawa.html',
      },
      {
        name: 'Hotel Intergate Kanazawa',
        note: 'Dichter bij de Omicho-markt, met lounge.',
        url: 'https://www.booking.com/searchresults.html?ss=Hotel+Intergate+Kanazawa',
      },
    ],
  },
  {
    place: '🕊️ Hiroshima',
    when: '29 apr – 1 mei · 2 nachten · Golden Week',
    note: 'Bij het Peace Park, alles op loopafstand.',
    options: [
      {
        name: 'Cocostay The Peace Memorial Park',
        note: 'Appartement met uitzicht op het Peace Park. Vorig jaar gratis geannuleerd.',
        url: 'https://www.booking.com/searchresults.html?ss=Cocostay+The+Peace+Memorial+Park+Hiroshima',
        lastYear: true,
      },
      {
        name: 'Hotel Intergate Hiroshima',
        note: 'Loopafstand van Peace Park en kasteel. Maximaal driepersoonskamers, dus twee kamers nodig.',
        url: 'https://www.booking.com/hotel/jp/intergate-hiroshima-hiroshima.html',
      },
    ],
  },
  {
    place: '🚴 Onomichi',
    when: '1–2 mei · 1 nacht · Golden Week, als eerste boeken',
    note: 'Bij de haven, waar de fietsroute begint.',
    options: [
      {
        name: 'Green Hill Hotel Onomichi',
        note: 'Vlak bij station en haven, gericht op Shimanami-fietsers. Kamerindeling voor vier navragen.',
        url: 'https://www.booking.com/searchresults.html?ss=Green+Hill+Hotel+Onomichi',
      },
      {
        name: 'Hotel Cycle (Onomichi U2)',
        note: 'Fietshotel in het oude pakhuis, fiets mee de kamer in. Vooral tweepersoonskamers, dus twee kamers.',
        url: 'https://www.booking.com/searchresults.html?ss=Hotel+Cycle+Onomichi+U2',
      },
    ],
  },
  {
    place: '🏙️ Tokyo — midden',
    when: '2–6 mei · 4 nachten · Golden Week',
    note: 'Buurt: Ueno/Akihabara, handig voor de Asakusa-dag en voor Narita.',
    booked: {
      name: 'ACROSS Akihabara',
      note: 'Familiesuite voor 2 volwassenen en 2 kinderen, zonder maaltijden. Ligt in Ueno 5-chome, tussen Ueno en Akihabara. Inchecken vanaf 16:00, uitchecken 11:00. Gratis annuleren tot en met 17 april 2027. Geboekt via Booking.com door Ruben.',
      url: mapsUrl('ACROSS Akihabara Tokyo'),
    },
    options: [
      {
        name: 'MIMARU Tokyo Ueno North',
        note: 'Appartementen voor 4–6 personen met keuken, eettafel en aparte badkamer.',
        url: 'https://www.booking.com/hotel/jp/mimaru-tokyo-ueno-north.html',
      },
      {
        name: 'MIMARU Tokyo Ueno Okachimachi',
        note: 'Kamers van ~40 m² voor vier personen met keuken.',
        url: 'https://www.booking.com/searchresults.html?ss=MIMARU+Tokyo+Ueno+Okachimachi',
      },
      {
        name: 'Akihabara K',
        note: 'Het appartement van vorig jaar. Let op: annuleren kostte toen geld.',
        url: 'https://www.booking.com/searchresults.html?ss=Akihabara+K+Tokyo',
        lastYear: true,
      },
    ],
  },
  {
    place: '🏖️ Shimoda',
    when: '6–9 mei · 3 nachten',
    note: 'Direct aan het strand van Shirahama, zonder auto.',
    options: [
      {
        name: 'Hotel Izukyu',
        note: 'Recht voor Shirahama Ohama Beach. Onsen binnen en buiten, voordelig.',
        url: 'https://www.booking.com/searchresults.html?ss=Hotel+Izukyu+Shimoda',
      },
      {
        name: 'Shimoda Prince Hotel',
        note: 'Aan het strand, zeezicht vanuit elke kamer, onsen en gezinskamers. Gratis shuttle vanaf het station.',
        url: 'https://www.booking.com/hotel/jp/shimoda-prince.html',
      },
    ],
  },
  {
    place: '🏙️ Tokyo — laatste nacht',
    when: '9–10 mei · 1 nacht',
    note: 'Ueno of Nippori, voor de snelle trein naar Narita. De vlucht vertrekt om 11:20.',
    options: [
      {
        name: 'MIMARU Tokyo Ueno East',
        note: 'Family Apartment voor vier personen, dicht bij Ueno Station.',
        url: 'https://www.booking.com/hotel/jp/mimaru-tokyo-ueno-east.html',
      },
      {
        name: 'Hotels rond Ueno',
        note: 'Zoek op Booking.com rond Ueno Station.',
        url: 'https://www.booking.com/searchresults.html?ss=Ueno+Station+Tokyo',
      },
    ],
  },
]

export const stayTips: string[] = [
  'Boek alles met gratis annuleren — de route is nog niet definitief.',
  'Boek eerst de Golden Week-nachten: Onomichi en Hiroshima. Tokyo (2–6 mei) is geboekt.',
  'Vraag bij elke boeking de bedindeling voor vier personen na.',
  'Prijzen en beschikbaarheid zijn nog niet gecheckt.',
]

export interface RouteStop {
  name: string
  when: string
  /** Search text for Google Maps. */
  query: string
  lat: number
  lng: number
}

// The route in travel order, for the map. Tokyo comes back before Shimoda.
export const routeStops: RouteStop[] = [
  { name: 'Tokyo', when: '24 apr · alleen aankomst', query: 'Tokyo Station', lat: 35.6812, lng: 139.7671 },
  { name: 'Matsumoto', when: '24–25 apr · 1 nacht', query: 'Matsumoto, Nagano', lat: 36.238, lng: 137.972 },
  { name: 'Takayama', when: '25–28 apr', query: 'Takayama, Gifu', lat: 36.1461, lng: 137.2522 },
  { name: 'Shirakawa-go', when: '28 apr', query: 'Shirakawa-go', lat: 36.2578, lng: 136.9066 },
  { name: 'Kanazawa', when: '28–29 apr', query: 'Kanazawa', lat: 36.5613, lng: 136.6562 },
  { name: 'Hiroshima', when: '29 apr – 1 mei', query: 'Hiroshima', lat: 34.3853, lng: 132.4553 },
  { name: 'Onomichi', when: '1–2 mei', query: 'Onomichi', lat: 34.409, lng: 133.205 },
  { name: 'Tokyo', when: '2–6 mei', query: 'Tokyo Station', lat: 35.6812, lng: 139.7671 },
  { name: 'Shimoda', when: '6–9 mei', query: 'Shimoda, Shizuoka', lat: 34.6795, lng: 138.9452 },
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
