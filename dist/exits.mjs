// Community wayfinding suggestions, not live operator or closure data.
// Key by both ends of the walking leg. Never infer a gate from a station alone.
const suggestions = [
  ['Jor Bagh', 'Lodhi Garden', 1, 'Lodhi Colony side',
    'https://www.captureatrip.com/blog/nearest-metro-station-to-lodhi-garden'],
  ['Jor Bagh', 'Lodhi Art District', 1, 'Lodhi Colony side',
    'https://elseway.online/metro/stations/jor-bagh/'],
  ['Khan Market', 'Khan Market cafés', 4, 'Khan Market shops',
    'https://en.wikipedia.org/wiki/Khan_Market'],
  ['Rajiv Chowk', 'Connaught Place', 7, 'A Block · Inner Circle',
    'https://www.hexahome.in/blog/guides/connaught-place-nearest-metro-station/'],
  ['Chandni Chowk', 'Chandni Chowk', 5, 'Chandni Chowk Market',
    'https://metrogo.in/station/chandni-chowk-delhi-metro-station'],
  ['Lal Quila', 'Red Fort', 4, 'Red Fort side',
    'https://metrodelhi.org/violet-line/lal-quila/'],
  ['Kalkaji Mandir', 'Lotus Temple', 2, 'Lotus Temple side',
    'https://metrodelhi.org/violet-line/kalkaji-mandir/'],
  ['Qutub Minar', 'Qutub Minar', 1, 'Anuvrat Marg · M.B. Road side',
    'https://bharatmetrolocator.com/stations/delhi/qutub-minar'],
  ['Green Park', 'Hauz Khas Village', 3, 'Deer Park side',
    'https://www.marketsmetro.com/green-park-metro-station/']
]

export function exitFor({station,name}) {
  const entry = suggestions.find(([stop,place]) => stop === station && place === name)
  if (!entry) return null
  const [, , gate, side, source] = entry
  return {gate, side, source, reviewed:'2026-12-29'}
}

export function walkLink(place) {
  const exit = exitFor(place)
  const origin = place.station + ' Metro Station' + (exit ? ' Gate ' + exit.gate : '') + ', Delhi, India'
  const destination = ({
    'Khan Market cafés':'Khan Market',
    'Chandni Chowk':'Chandni Chowk Market',
    'Connaught Place':'Block A, Connaught Place',
    'Qutub Minar':'Qutub Minar Monument'
  })[place.name] || place.name
  const query = new URLSearchParams({api:'1',origin,destination:destination+', Delhi, India',travelmode:'walking'})
  return 'https://www.google.com/maps/dir/?'+query
}
