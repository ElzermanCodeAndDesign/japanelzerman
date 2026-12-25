'use client'

import { useState, useRef, useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import {
  days,
  todoItems,
  stays,
  stayTips,
  unplannedDays,
  routeStops,
  regionConfig,
  tagConfig,
  type Day,
  type TimeSlot,
  type Restaurant,
} from '../../data/tripData'

function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
        open ? 'rotate-180' : ''
      }`}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  )
}

function Tag({ tag }: { tag: string }) {
  const config = tagConfig[tag]
  if (!config) return null
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${config.bg} ${config.text}`}
    >
      {config.icon} {tag}
    </span>
  )
}

function RegionBadge({ region }: { region: Day['region'] }) {
  const config = regionConfig[region]
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  )
}

function SlotRow({ slot }: { slot: TimeSlot }) {
  return (
    <div className="py-3 first:pt-0">
      <div className="flex gap-3">
        <div className="w-[72px] flex-shrink-0 text-sm text-gray-500 font-medium pt-0.5">
          {slot.time}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start gap-1.5">
            <span className="text-sm font-semibold text-gray-900">{slot.title}</span>
            {slot.mapsQuery && (
              <a
                href={mapsLink(slot.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                ↗ Maps
              </a>
            )}
            {slot.bookUrl && (
              <a
                href={slot.bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                ↗ Boeken
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {slot.tags.map((t) => (
              <Tag key={t} tag={t} />
            ))}
          </div>
          {slot.note && <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{slot.note}</p>}
          {slot.tip && (
            <div className="mt-2 border-l-2 border-amber-400 bg-amber-50 rounded-r-lg px-3 py-2">
              <p className="text-xs text-amber-800 leading-relaxed">{slot.tip}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className="border border-gray-100 rounded-lg p-3 bg-gray-50/50">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">{restaurant.name}</span>
            <span className="text-[11px] text-gray-400">{restaurant.type}</span>
          </div>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">{restaurant.tip}</p>
        </div>
        <a
          href={restaurant.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] text-gray-400 hover:text-gray-600 flex-shrink-0 mt-0.5"
        >
          ↗ Maps
        </a>
      </div>
    </div>
  )
}

function RestaurantAccordion({ restaurants }: { restaurants: Restaurant[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-gray-200 mt-4 pt-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between min-h-[44px] py-1 text-left active:opacity-70 transition-opacity"
      >
        <span className="text-sm font-semibold text-gray-700">
          🍽️ Top 3 eettips in de buurt
        </span>
        <ChevronIcon open={open} />
      </button>
      {open && (
        <div className="space-y-2 mt-2">
          {restaurants.map((r, i) => (
            <RestaurantCard key={i} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  )
}

function DayCard({ day }: { day: Day }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left min-h-[56px] active:bg-gray-50 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-400 font-medium">{day.date}</span>
            <RegionBadge region={day.region} />
          </div>
          <h3 className="text-[15px] font-semibold text-gray-900 mt-0.5 truncate">{day.title}</h3>
          <p className="text-xs text-gray-500 truncate">{day.subtitle}</p>
        </div>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-gray-100">
          <div className="divide-y divide-gray-100 mt-3">
            {day.slots.map((slot, i) => (
              <SlotRow key={i} slot={slot} />
            ))}
          </div>

          {day.restaurants.length > 0 && (
            <RestaurantAccordion restaurants={day.restaurants} />
          )}
        </div>
      )}
    </div>
  )
}

function TodoSection() {
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  return (
    <div className="border border-gray-200 rounded-xl bg-white p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3">📋 Nog te regelen</h3>
      <div className="space-y-2">
        {todoItems.map((item, i) => (
          <label
            key={i}
            className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checked[i] || false}
              onChange={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
              className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 flex-shrink-0"
            />
            <span
              className={`text-sm leading-relaxed ${
                checked[i] ? 'line-through text-gray-400' : 'text-gray-700'
              } ${item.urgent ? 'font-semibold' : ''}`}
            >
              {item.text}
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1.5 text-[11px] font-normal text-gray-400 hover:text-gray-600"
                >
                  ↗ Boeken
                </a>
              )}
              {item.urgent && (
                <span className="ml-1.5 text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-medium">
                  URGENT
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

function StaySection() {
  return (
    <div className="border border-gray-200 rounded-xl bg-white p-4">
      <h3 className="text-base font-semibold text-gray-900">🏨 Overnachtingen — opties</h3>
      <p className="text-xs text-gray-500 mt-1">
        Groen is geboekt. Kijk bij de rest mee en geef je voorkeur door.
      </p>
      <div className="mt-2 border-l-2 border-amber-400 bg-amber-50 rounded-r-lg px-3 py-2">
        <ul className="text-xs text-amber-800 leading-relaxed list-disc pl-4">
          {stayTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>
      <div className="divide-y divide-gray-100 mt-3">
        {stays.map((stay, i) => (
          <div key={i} className="py-3 last:pb-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sm font-semibold text-gray-900">{stay.place}</span>
              <span className="text-xs text-gray-400 font-medium">{stay.when}</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{stay.note}</p>
            {stay.booked && (
              <a
                href={stay.booked.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-green-200 rounded-lg p-3 bg-green-50 mt-2 active:bg-green-100 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-gray-900">{stay.booked.name}</span>
                    <span className="ml-1.5 text-[10px] bg-green-600 text-white px-1.5 py-0.5 rounded-full font-medium">
                      ✓ geboekt
                    </span>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{stay.booked.note}</p>
                  </div>
                  <span className="text-[11px] text-gray-400 flex-shrink-0 mt-0.5">↗ Kaart</span>
                </div>
              </a>
            )}
            <div className="space-y-2 mt-2">
              {!stay.booked && stay.options.map((option, j) => (
                <a
                  key={j}
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-gray-100 rounded-lg p-3 bg-gray-50/50 active:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-gray-900">{option.name}</span>
                      {option.lastYear && (
                        <span className="ml-1.5 text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full font-medium">
                          vorig jaar
                        </span>
                      )}
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{option.note}</p>
                    </div>
                    <span className="text-[11px] text-gray-400 flex-shrink-0 mt-0.5">↗ Bekijk</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Google's embed draws no route or markers without an API key, so the map
// itself is Leaflet on OpenStreetMap; the links open Google Maps.
const mapQueries = routeStops.map((stop) => encodeURIComponent(stop.query))
const mapRouteUrl =
  `https://www.google.com/maps/dir/?api=1&origin=${mapQueries[0]}` +
  `&destination=${mapQueries[mapQueries.length - 1]}` +
  `&waypoints=${mapQueries.slice(1, -1).join('%7C')}&travelmode=driving`

function RouteMap() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    let map: import('leaflet').Map | undefined
    // Leaflet needs `window`, so it loads in the browser only.
    import('leaflet').then(({ default: L }) => {
      if (cancelled || !ref.current) return
      const touch = window.matchMedia('(pointer: coarse)').matches
      // On a phone, one finger must keep scrolling the page.
      map = L.map(ref.current, { scrollWheelZoom: false, dragging: !touch })
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap',
      }).addTo(map)
      const points = routeStops.map((stop) => [stop.lat, stop.lng] as [number, number])
      L.polyline(points, { color: '#2563eb', weight: 3, opacity: 0.7 }).addTo(map)
      // One marker per place; a place visited twice shows both numbers.
      const places = new Map<string, { stop: (typeof routeStops)[number]; numbers: number[] }>()
      routeStops.forEach((stop, i) => {
        const place = places.get(stop.query)
        if (place) place.numbers.push(i + 1)
        else places.set(stop.query, { stop, numbers: [i + 1] })
      })
      places.forEach(({ stop, numbers }) => {
        const label = numbers.join('·')
        const width = label.length > 2 ? 34 : 24
        L.marker([stop.lat, stop.lng], {
          title: stop.name,
          icon: L.divIcon({
            className: '',
            iconSize: [width, 24],
            html:
              `<div style="width:${width}px;height:24px;border-radius:12px;background:#dc2626;` +
              'color:#fff;font:600 12px/24px system-ui,sans-serif;text-align:center;' +
              `border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4);box-sizing:content-box;margin:-2px">${label}</div>`,
          }),
        })
          .addTo(map!)
          .bindPopup(stop.name)
      })
      map.fitBounds(L.latLngBounds(points), { padding: [24, 24] })
    })
    return () => {
      cancelled = true
      map?.remove()
    }
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Kaart van Japan met de route"
      className="w-full h-80 rounded-lg border border-gray-100 mt-3 z-0"
    />
  )
}

function MapSection() {
  return (
    <div className="border border-gray-200 rounded-xl bg-white p-4">
      <h3 className="text-base font-semibold text-gray-900">🗺️ De route op de kaart</h3>
      <p className="text-xs text-gray-500 mt-1">
        De nummers zijn de plekken in reisvolgorde. Tik op een plek in de lijst voor Google Maps.
      </p>
      <RouteMap />
      <a
        href={mapRouteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-sm font-medium text-blue-700 bg-blue-50 rounded-lg py-2 mt-3 active:bg-blue-100 transition-colors"
      >
        ↗ Open de route in Google Maps
      </a>
      <ol className="divide-y divide-gray-100 mt-3">
        {routeStops.map((stop, i) => (
          <li key={i}>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.query)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline justify-between gap-2 py-2"
            >
              <span className="text-sm text-gray-900">
                <span className="text-xs text-gray-400 font-medium mr-2">{i + 1}</span>
                {stop.name}
              </span>
              <span className="text-xs text-gray-400 flex-shrink-0">{stop.when} ↗</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Order of first visit; the header buttons scroll to a region's first stay.
const regions = ['tokyo', 'alps', 'kanazawa', 'hiroshima', 'onomichi', 'shimoda'] as const

export default function Home() {
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})

  const scrollToRegion = (region: string) => {
    sectionRefs.current[region]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Days stay in travel order: each run of days in one region is a section.
  // A region can come back (Tokyo is visited more than once).
  const grouped = days.reduce<{ region: Day['region']; days: Day[] }[]>((acc, day) => {
    const last = acc[acc.length - 1]
    if (last && last.region === day.region) last.days.push(day)
    else acc.push({ region: day.region, days: [day] })
    return acc
  }, [])

  return (
    <main className="max-w-lg mx-auto px-4 pb-8">
      {/* Header */}
      <header className="pt-8 pb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">🇯🇵 Japan 2027</h1>
        <p className="text-sm text-gray-500 mt-1">23 april – 10 mei 2027 · Familie reis</p>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {regions.map((r) => {
            const config = regionConfig[r]
            return (
              <button
                key={r}
                onClick={() => scrollToRegion(r)}
                className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${config.bg} ${config.text} active:opacity-70 transition-opacity`}
              >
                {config.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* Route map */}
      <div className="mb-6">
        <MapSection />
      </div>

      {/* Day cards grouped by region */}
      <div className="space-y-6">
        {grouped.map(({ region, days: regionDays }, index) => (
          <section
            key={`${region}-${index}`}
            ref={(el) => {
              if (grouped.findIndex((g) => g.region === region) === index) {
                sectionRefs.current[region] = el
              }
            }}
          >
            <div className="space-y-3">
              {regionDays.map((day, i) => (
                <DayCard key={`${region}-${i}`} day={day} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Not yet planned */}
      {unplannedDays.length > 0 && (
        <div className="mt-8">
          <h2 className="text-base font-semibold text-gray-900">📌 Nog in te plannen</h2>
          <p className="text-xs text-gray-500 mt-1 mb-3">
            Uit het schema gehaald, maar we willen het nog doen.
          </p>
          <div className="space-y-3">
            {unplannedDays.map((day, i) => (
              <DayCard key={i} day={day} />
            ))}
          </div>
        </div>
      )}

      {/* Checklist */}
      <div className="mt-8">
        <TodoSection />
      </div>

      {/* Accommodation options */}
      <div className="mt-8">
        <StaySection />
      </div>

      {/* Footer */}
      <footer className="mt-8 pb-4 text-center">
        <p className="text-xs text-gray-400">Reis van Ruben & familie · April–Mei 2027</p>
      </footer>
    </main>
  )
}
