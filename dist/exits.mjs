import {locality,reference} from './guide.mjs'
import {places} from './core.mjs'
const suggestions = [
  ['Rajiv Chowk', 'Connaught Place', 7, 'A Block · Baba Kharak Singh Marg',
    'https://kiosk.delhimetrorail.com/know-about-interchange-stations']
]

export function exitFor({station,name}) {
  const entry = suggestions.find(([stop,place]) => stop === station && place === name)
  if (!entry) {
    const place=places.find(p=>p.name===name&&p.station===station)
    return place?reference(place):null
  }
  const [, , gate, side, source] = entry
  return {gate, side, source, reviewed:'2026-12-29'}
}

export function walkLink(place) {
  const exit = exitFor(place)
  const city=', '+locality(place.station)+', India'
  const origin = place.station + ' Metro Station' + (exit ? ' Gate ' + exit.gate : '') + city
  const destination = ({
    'Khan Market cafés':'Khan Market',
    'Chandni Chowk':'Chandni Chowk Market',
    'Connaught Place':'Block A, Connaught Place',
    'Qutub Minar':'Qutub Minar Monument'
  })[place.name] || place.name
  const query = new URLSearchParams({api:'1',origin,destination:destination+city,travelmode:'walking'})
  return 'https://www.google.com/maps/dir/?'+query
}
