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
// Reuse the existing place and Passport records for photographed city picks.
for(const p of places){
  const photo=p.id<13?p.id:photos.findIndex((pic,i)=>i>13&&pic.alt===p.name)
  if(photo<0||!cities.includes(locality(p.station)))continue
  getaways.push({name:p.name,station:p.station,placeId:p.id,photo})
}
const aliases={6:'Asola Bhati',7:'Tughlakabad Fort',8:'Chattarpur Temple'}
const key=text=>text.toLowerCase().replace(/[^a-z0-9]/g,'')
for(const p of getaways){
  p.city=locality(p.station)
  p.map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+p.city+', India')
}
getaways.sort((a,b)=>cities.indexOf(a.city)-cities.indexOf(b.city)||a.station.localeCompare(b.station))
export function searchTrips(text,city='',namesOnly=false){
  const q=key(text)
  return getaways.filter(p=>{
    if(city&&p.city!==city)return false
    const terms=[p.name,aliases[p.id]]
    if(!namesOnly)terms.push(p.station,p.city,p.city==='Gurugram'?'Gurgaon':'')
    return !text.trim()||!!q&&terms.some(t=>t&&key(t).includes(q))
  })
}
