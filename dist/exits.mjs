import {mappedExit,localDirections} from './local.mjs'
import {locality,reference} from './guide.mjs'
import {places} from './core.mjs'
const suggestions = [
  ['Jor Bagh','Lodhi Garden',1,'Lodhi Colony','https://www.ssbguru.com/latest/nearest-metro-station-lodhi-gardens-delhi.php'],
  ['Jor Bagh','Safdarjung’s Tomb',2,'Jor Bagh Road','https://metrotrip.in/delhi/places/safdarjung-tomb/'],
  ['Khan Market','Khan Market cafés',4,'Khan Market','https://en.wikipedia.org/wiki/Khan_Market'],
  ['Akshardham','Swaminarayan Akshardham',1,'Temple side','https://www.nearestmetro.in/akshardham-metro-station/'],
  ['Moulsari Avenue','Ambience Mall',1,'Ambience Mall','https://mymetro.in/near/ambience-mall/'],
  ['Delhi Gate','Raj Ghat',4,'Ambedkar Stadium side','https://metrotrip.in/delhi/places/raj-ghat/'],
  ['Rajiv Chowk', 'Connaught Place', 7, 'A Block · Baba Kharak Singh Marg',
    'https://kiosk.delhimetrorail.com/know-about-interchange-stations']
]

export function exitFor(p) {
  if(p.lat)return mappedExit(p)
  const {station,name}=p
  const entry = suggestions.find(([stop,place]) => stop === station && place === name)
  if (!entry) {
    const place=places.find(p=>p.name===name&&p.station===station)
    return place?reference(place):null
  }
  const [, , gate, side, source] = entry
  return {gate, side, source, independent:station!=='Rajiv Chowk',publisher:station==='Rajiv Chowk'?'DMRC':new URL(source).hostname, reviewed:'2026-12-29'}
}

export function walkLink(place) {
  if(place.lat)return localDirections(place)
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
