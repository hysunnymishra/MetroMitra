// Only display gate-to-landmark links explicitly identified by the operator.
const suggestions = [
  ['Rajiv Chowk', 'Connaught Place', 7, 'A Block · Baba Kharak Singh Marg',
    'https://kiosk.delhimetrorail.com/know-about-interchange-stations']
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
