import {mapLink} from './pins.mjs'
import {places} from './core.mjs'
import {locality} from './guide.mjs'
import {photos} from './photos.mjs'

export const cities=['Delhi','Noida','Gurugram']
// Preserve Incredible India identifiers for existing saves. Other IDs, including
// the former city-wide Gurgaon entry, are retired rather than reassigned.
export const getaways=[
  {id:6,name:'Asola Bhatti Wildlife Sanctuary',station:'Tughlakabad',photo:41,onward:true},
  {id:7,name:'Tughlaqabad Fort',station:'Tughlakabad',photo:42},
  {id:8,name:'Chhatarpur Temple',station:'Chhatarpur',photo:43},
  {id:9,name:'Okhla Bird Sanctuary',station:'Okhla Bird Sanctuary',photo:44}
]
// Existing IDs 50, 52 and 55 regain their original saved-place associations.
for(const [placeId,name,station,photo,type] of [
  [111, "Gandhi Smriti", "Lok Kalyan Marg", 33, "Heritage"],
  [112, "Purana Qila", "Supreme Court", 34, "Heritage"],
  [113, "National Zoological Park", "Supreme Court", 35, "Nature"],
  [114, "National Science Centre", "Supreme Court", 36, "Art"],
  [115, "National Charkha Museum", "Rajiv Chowk", 37, "Heritage"],
  [116, "Shankar’s International Dolls Museum", "ITO", 38, "Art"],
  [117, "The Imperial", "Janpath", 39, "Heritage"],
  [50, "Janpath Market", "Janpath", 45, "Shopping"],
  [52, "Jhandewalan Devi Mandir", "Jhandewalan", 46, "Heritage"],
  [55, "Kalkaji Mandir", "Kalkaji Mandir", 47, "Heritage"],
  [118, "National Museum", "Seva Teerth", 48, "Art"],
  [119, "Nehru Planetarium", "Lok Kalyan Marg", 49, "Art"],
  [120, "National War Memorial", "Khan Market", 50, "Heritage"],
  [121, "Gurudwara Bangla Sahib", "Shivaji Stadium", 51, "Heritage"],
  [122, "National Gandhi Museum", "Delhi Gate", 52, "Heritage"]
])getaways.push({placeId,name,station,photo,type})
// Reuse the existing place and Passport records for photographed city picks.
for(const p of places){
  const photo=p.id<13?p.id:photos.findIndex((pic,i)=>i>13&&i<53&&pic.alt===p.name)
  if(getaways.some(g=>g.placeId===p.id)||photo<0||!cities.includes(locality(p.station)))continue
  getaways.push({name:p.name,station:p.station,placeId:p.id,photo})
}
const aliases={6:'Asola Bhati',7:'Tughlakabad Fort',8:'Chattarpur Temple'}
const key=text=>text.toLowerCase().replace(/[^a-z0-9]/g,'')
for(const p of getaways){
  p.city=locality(p.station)
  p.map=mapLink(p.placeId??p.id+101)
}
getaways.sort((a,b)=>cities.indexOf(a.city)-cities.indexOf(b.city)||a.station.localeCompare(b.station))
export function searchTrips(text,city='',namesOnly=false){
  const q=key(text)
  return getaways.filter(p=>{
    if(city&&p.city!==city)return false
    const terms=[p.name,aliases[p.id],({
      7:'Khari Baoli',12:'Hauz Khas Complex',61:'Nexus Select CityWalk',113:'Delhi Zoo',
      116:'Shankar Dolls Museum',121:'Gurdwara Bangla Sahib',111:'Birla House',11:'Qutb Minar'
    })[p.placeId]]
    if(!namesOnly)terms.push(p.station,p.city,p.city==='Gurugram'?'Gurgaon':'')
    return !text.trim()||!!q&&terms.some(t=>t&&key(t).includes(q))
  })
}
