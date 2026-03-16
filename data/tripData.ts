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
  region: 'okinawa' | 'hiroshima' | 'alps' | 'tokyo'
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
  // OKINAWA (20–24 apr)
  // ═══════════════════════════════════════
  {
    date: '20 apr',
    title: '🛬 Aankomst Okinawa',
    subtitle: 'Avondvlucht → check-in',
    region: 'okinawa',
    slots: [
      {
        time: 'Avond',
        title: 'Aankomst Naha Airport → hotel',
        tags: ['transit'],
        note: 'Check-in. Rusten na lange reis. Lokaal iets eten vlakbij.',
      },
    ],
    restaurants: [
      {
        name: '🍜 Hamaya Soba',
        type: 'Okinawa soba',
        tip: 'Beste Okinawa soba op het eiland, casual en goedkoop. Betaal bij de automaat.',
        mapsUrl: mapsUrl('Hamaya Soba Chatan Okinawa'),
      },
      {
        name: '🥩 Steakhouse Nakama',
        type: 'Steak',
        tip: 'Lokale steak in Americanstijl, Agu-pork en ribeye, open keuken.',
        mapsUrl: mapsUrl('Steakhouse Nakama Chatan Okinawa'),
      },
      {
        name: '🍺 Chatan Harbor Brewery',
        type: 'Craft bier & fusion',
        tip: 'Lokaal craft bier met fusion food en uitzicht op zee bij American Village.',
        mapsUrl: mapsUrl('Chatan Harbor Brewery Okinawa'),
      },
    ],
  },
  {
    date: '21 apr',
    title: '😴 Chill & herstellen',
    subtitle: 'Strand + American Village avond',
    region: 'okinawa',
    slots: [
      {
        time: 'Ochtend',
        title: 'Uitslapen & hotel',
        tags: ['beach'],
        note: 'Rustig ontbijten. Hotel heeft zeezicht — geniet ervan.',
      },
      {
        time: 'Middag',
        title: '🏖️ Sunset Beach — Chatan',
        tags: ['beach'],
        note: '5 min rijden. Kalm water, perfect uitrusten. Snorkelen mogelijk.',
        mapsQuery: 'Sunset Beach Chatan Okinawa',
      },
      {
        time: 'Avond',
        title: '🎡 American Village — Chatan',
        tags: ['food'],
        note: 'Boardwalk met reuzenrad, 50+ restaurants, sunset views over zee.',
        mapsQuery: 'American Village Chatan Okinawa',
      },
    ],
    restaurants: [
      {
        name: '🍜 Hamaya Soba',
        type: 'Okinawa soba',
        tip: 'Beste Okinawa soba op het eiland, casual en goedkoop. Betaal bij de automaat.',
        mapsUrl: mapsUrl('Hamaya Soba Chatan Okinawa'),
      },
      {
        name: '🥩 Steakhouse Nakama',
        type: 'Steak',
        tip: 'Lokale steak in Americanstijl, Agu-pork en ribeye, open keuken.',
        mapsUrl: mapsUrl('Steakhouse Nakama Chatan Okinawa'),
      },
      {
        name: '🍺 Chatan Harbor Brewery',
        type: 'Craft bier & fusion',
        tip: 'Lokaal craft bier met fusion food en uitzicht op zee bij American Village.',
        mapsUrl: mapsUrl('Chatan Harbor Brewery Okinawa'),
      },
    ],
  },
  {
    date: '22 apr',
    title: '🚗 Noord-Okinawa road trip',
    subtitle: 'Huurauto dag 1',
    region: 'okinawa',
    slots: [
      {
        time: '08:30',
        title: 'Vertrek richting noorden',
        tags: ['transit'],
        note: 'Vroeg weg om drukte te vermijden.',
      },
      {
        time: '09:30',
        title: '🪨 Cape Manzamo',
        tags: ['must-see'],
        note: 'Spectaculaire kliffen + beroemde olifantenrots. Turquoise zee. ~30 min.',
        mapsQuery: 'Cape Manzamo Okinawa',
      },
      {
        time: '10:30',
        title: '🦈 Churaumi Aquarium',
        tags: ['must-see'],
        note: 'Walvishajen, mantaroggen, dolfijnenshow. Plan 2,5 uur.',
        tip: '⚡ Ga vroeg — tussen 11–15u extreem druk met schoolgroepen.',
        bookUrl: 'https://churaumi.okinawa/en/',
        mapsQuery: 'Okinawa Churaumi Aquarium',
      },
      {
        time: '14:00',
        title: '🌿 Lunch + Bise Fukugi Tree Road',
        tags: ['food'],
        note: 'Groen laantje met cafés vlakbij aquarium.',
      },
      {
        time: '15:30',
        title: '🌉 Kouri Island',
        tags: ['must-see'],
        note: 'Rijden over de beroemde Kouri Bridge. Helder turquoise water.',
        mapsQuery: 'Kouri Island Okinawa',
      },
      {
        time: '17:30',
        title: 'Terugrit + diner',
        tags: ['transit'],
        note: 'Kustweg terug. Diner Ginowan of Chatan.',
      },
    ],
    restaurants: [
      {
        name: '🍜 Hamaya Soba',
        type: 'Okinawa soba',
        tip: 'Beste Okinawa soba op het eiland, casual en goedkoop. Betaal bij de automaat.',
        mapsUrl: mapsUrl('Hamaya Soba Chatan Okinawa'),
      },
      {
        name: '🥩 Steakhouse Nakama',
        type: 'Steak',
        tip: 'Lokale steak in Americanstijl, Agu-pork en ribeye, open keuken.',
        mapsUrl: mapsUrl('Steakhouse Nakama Chatan Okinawa'),
      },
      {
        name: '🍺 Chatan Harbor Brewery',
        type: 'Craft bier & fusion',
        tip: 'Lokaal craft bier met fusion food en uitzicht op zee bij American Village.',
        mapsUrl: mapsUrl('Chatan Harbor Brewery Okinawa'),
      },
    ],
  },
  {
    date: '23 apr',
    title: '🏄 Surfen & stranddag',
    subtitle: 'Huurauto dag 2 — Sunabe surf les',
    region: 'okinawa',
    slots: [
      {
        time: 'Ochtend',
        title: '🏄 Beginner surf les — Sunabe Seawall',
        tags: ['surf'],
        note: 'Boek via ActivityJapan of Klook. Board rental inbegrepen.',
        tip: '⚡ Okinawa surft alleen 2u voor/na hoogwater (rifbreker). Check getijden!',
        bookUrl: 'https://en.activityjapan.com/feature/okinawa_surfing_sp/',
        mapsQuery: 'Sunabe Seawall Chatan Okinawa',
      },
      {
        time: 'Middag',
        title: '🐠 Strand & snorkelen',
        tags: ['beach'],
        note: 'Relaxen of doorsurfen. Water is ~23°C in april.',
      },
      {
        time: 'Avond',
        title: 'Diner Naha — Kokusai Street',
        tags: ['food'],
        note: 'Laatste avond Okinawa. Levendig winkelgebied.',
        mapsQuery: 'Kokusai Street Naha Okinawa',
      },
    ],
    restaurants: [
      {
        name: '🍜 Hamaya Soba',
        type: 'Okinawa soba',
        tip: 'Beste Okinawa soba op het eiland, casual en goedkoop. Betaal bij de automaat.',
        mapsUrl: mapsUrl('Hamaya Soba Chatan Okinawa'),
      },
      {
        name: '🥩 Steakhouse Nakama',
        type: 'Steak',
        tip: 'Lokale steak in Americanstijl, Agu-pork en ribeye, open keuken.',
        mapsUrl: mapsUrl('Steakhouse Nakama Chatan Okinawa'),
      },
      {
        name: '🍺 Chatan Harbor Brewery',
        type: 'Craft bier & fusion',
        tip: 'Lokaal craft bier met fusion food en uitzicht op zee bij American Village.',
        mapsUrl: mapsUrl('Chatan Harbor Brewery Okinawa'),
      },
    ],
  },
  {
    date: '24 apr',
    title: '✈️ Vlucht naar Hiroshima',
    subtitle: 'Okinawa → Hiroshima avond',
    region: 'okinawa',
    slots: [
      {
        time: 'Ochtend',
        title: 'Check-out + auto inleveren Naha Airport',
        tags: ['transit'],
        note: '',
      },
      {
        time: 'Avond',
        title: 'Aankomst Hiroshima Airport → Cocostay',
        tags: ['transit'],
        note: '~45 min naar centrum. Peace Park \'s avonds verlicht — rustig en indrukwekkend.',
      },
    ],
    restaurants: [],
  },

  // ═══════════════════════════════════════
  // HIROSHIMA (24–26 apr)
  // ═══════════════════════════════════════
  {
    date: '25 apr',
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
  {
    date: '26 apr',
    title: '🚄 Shinkansen Hiroshima → Nagoya',
    subtitle: 'Ochtend Hiroshima → Matsumoto',
    region: 'hiroshima',
    slots: [
      {
        time: 'Ochtend',
        title: '🏯 Hiroshima Castle (optioneel)',
        tags: ['culture'],
        note: 'Samoerai kasteel met museum, 20 min van Peace Park.',
        mapsQuery: 'Hiroshima Castle',
      },
      {
        time: 'Middag',
        title: '🚄 Shinkansen Hiroshima → Nagoya',
        tags: ['transit'],
        note: 'Hikari ~1u50. Gereserveerde stoelen — Golden Week!',
      },
      {
        time: 'Nagoya',
        title: '🚗 Huurauto ophalen + rijden Matsumoto',
        tags: ['transit'],
        note: 'Plan 45–60 min voor auto. Dan ~2u rijden door de Japanse Alpen.',
      },
      {
        time: '~16:00',
        title: '🏯 Matsumoto Castle + Nawate Street',
        tags: ['culture'],
        note: 'Nationaal erfgoed "Kraaikasteel". Sluit 17:00.',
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
  // MATSUMOTO / TAKAYAMA (27–30 apr)
  // ═══════════════════════════════════════
  {
    date: '27 apr',
    title: '🏯 Matsumoto + rijden naar Takayama',
    subtitle: 'Kasteel → soba → bergrit → Sanmachi',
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
        time: '09:00',
        title: '🏯 Matsumoto Castle',
        tags: ['must-see'],
        note: 'Nationaal erfgoed — "Kraaikasteel" met slotgracht en koi.',
        mapsQuery: 'Matsumoto Castle',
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
    date: '28 apr',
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
    date: '29 apr',
    title: '⛰️ Bergen dagtrip — KEUZE',
    subtitle: 'Bergavontuur of UNESCO',
    region: 'alps',
    slots: [
      {
        time: 'Optie A ⭐',
        title: '🚡 Shinhotaka Ropeway — AANBEVOLEN',
        tags: ['hike'],
        note: 'Japan\'s enige dubbeldeks gondola naar 2.156m. Bus ~80 min. Sneeuw in april!',
        tip: '⚡ Warme kleding mee. Bus+ropeway dagkaart bij JTB naast station.',
        bookUrl: 'https://www.shinhotaka-ropeway.jp/en/',
        mapsQuery: 'Shinhotaka Ropeway Takayama',
      },
      {
        time: 'Optie B',
        title: '🏘️ Shirakawa-go — UNESCO dagtrip',
        tags: ['culture'],
        note: '114 gassho-zukuri huizen. Bus ~50 min (¥2.600). Plan 5–6 uur.',
        tip: '⚡ Bussen vol in Golden Week — vooraf reserveren via nouhibus.co.jp!',
        bookUrl: 'https://www.nouhibus.co.jp/route_bus/takayama-shirakawago-line-en/',
        mapsQuery: 'Shirakawa-go Gifu',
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
  {
    date: '30 apr',
    title: '🚗🚄 Takayama → Nagoya → Tokyo',
    subtitle: 'Bergrit → auto inleveren → Shinkansen',
    region: 'alps',
    slots: [
      {
        time: 'Ochtend',
        title: '🛍️ Laatste ochtend Sanmachi Suji',
        tags: ['food'],
        note: 'Souvenirs, Hida beef onigiri voor onderweg.',
      },
      {
        time: '~09:00',
        title: '🚗 Rijden Takayama → Nagoya',
        tags: ['transit'],
        note: '~2u normaal. Golden Week: reken op 2,5–3u. ETC-kaart voor tol!',
      },
      {
        time: '~12:00',
        title: '🚗 Auto inleveren Nagoya',
        tags: ['transit'],
        note: 'Plan 45 min voor inleverproces + lopen naar perron.',
      },
      {
        time: '~13:30',
        title: '🚄 Shinkansen Nagoya → Tokyo',
        tags: ['transit'],
        note: 'Nozomi: 1u40. Hikari (JR Pass): ~2u. Gereserveerde stoelen!',
      },
      {
        time: '~15:30',
        title: '🏙️ Aankomst Tokyo — check-in Akihabara K',
        tags: ['transit'],
        note: 'Akihabara \'s avonds verkennen.',
      },
    ],
    restaurants: [],
  },

  // ═══════════════════════════════════════
  // TOKYO (30 apr – 4 mei)
  // ═══════════════════════════════════════
  {
    date: '30 apr',
    title: '🎮 Aankomst Tokyo + Akihabara avond',
    subtitle: 'Neon, anime & arcades',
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
  {
    date: '1 mei',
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
    date: '2 mei',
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
    date: '3 mei',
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
  {
    date: '4 mei',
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
        time: 'Avond',
        title: '✈️ Terugreis Japan',
        tags: ['transit'],
        note: 'Narita of Haneda Airport. Sayonara Japan! 🇯🇵',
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
  { text: '🚄 Shinkansen Hiroshima → Nagoya (26 apr) — Golden Week, boek nu!', urgent: true },
  { text: '🚄 Shinkansen Nagoya → Tokyo (30 apr) — Golden Week, boek nu!', urgent: true },
  { text: '🏄 Surf les Sunabe boeken (23 apr) — snel vol!' },
  { text: '🦈 Churaumi Aquarium tickets vooraf' },
  { text: '🚌 Shirakawa-go bus reserveren (29 apr) — Golden Week vol!' },
  { text: '🚡 Shinhotaka dagkaart (JTB Takayama)' },
  { text: '🚴 Tokyo bike tour boeken (1 mei) — magical-trip.com' },
  { text: '🎫 Miyajima ropeway tickets' },
  { text: '💳 JR Pass vs losse tickets vergelijken' },
]

export const regionConfig = {
  okinawa: { label: '🌺 Okinawa', bg: 'bg-emerald-50', text: 'text-emerald-900' },
  hiroshima: { label: '🕊️ Hiroshima', bg: 'bg-orange-50', text: 'text-orange-900' },
  alps: { label: '🏔️ Matsumoto/Takayama', bg: 'bg-green-50', text: 'text-green-900' },
  tokyo: { label: '🏙️ Tokyo', bg: 'bg-blue-50', text: 'text-blue-900' },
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
