import {collection,aliases} from './collection.mjs'
import {places,paths} from './core.mjs'
import {getaways} from './getaways.mjs'
import {stationLines} from './network.mjs'
import {pins} from './pins.mjs'

// Maintain stable IDs across saved places, day plans and passport entries.
const details={
 111:["Tees January Marg", "Museum", "Visit the former Birla House and follow the path marking Gandhi’s final walk."],
 112:["Mathura Road", "Fort", "Walk past the monumental gates to the mosque and the octagonal Sher Mandal."],
 113:["Mathura Road", "Zoo", "Allow a few hours for the zoo’s walking circuit. Check tickets first."],
 114:["Bhairon Marg", "Science centre", "Try the hands-on exhibits and check the day’s demonstrations when you arrive."],
 115:["Palika Bazaar", "Museum", "Look for the giant spinning wheel and learn how the charkha became a political symbol."],
 116:["Bahadur Shah Zafar Marg", "Museum", "See dolls dressed in traditional clothing from around the world."],
 117:["Janpath", "Heritage hotel", "For a heritage hotel experience, reserve a meal. Guest areas have restricted access."],
 50:["Janpath", "Market", "Browse colourful textiles, jewellery and handicrafts along the market lanes."],
 52:["Jhandewalan", "Temple", "Allow extra time for queues during Navratri."],
 55:["Kalkaji", "Temple", "Plan around prayer times and allow for queues at this active temple."],
 118:["Janpath", "Museum", "Pick a gallery before going in. The Harappan collection is a good starting point."],
 119:["Teen Murti", "Planetarium", "Check the language and start time of the sky show before travelling."],
 120:["India Gate complex", "War memorial", "Follow the concentric paths to the central memorial. Observe posted visitor rules."],
 121:["Ashoka Road", "Gurudwara", "Walk beside the sarovar. Cover your head and remove shoes before entering."],
 122:["Opposite Raj Ghat", "Museum", "Explore photographs, letters and personal items near Raj Ghat."],
 0:['Lodhi Road','Garden'],1:['Safdarjung Road','Garden tomb'],
 2:['Khan Market','Market','Browse bookshops and cafés along the market lanes.'],
 3:['Lodhi Colony','Street art'],4:['Connaught Place','Dining district'],
 5:['Hailey Road','Stepwell'],6:['Kartavya Path','War memorial'],
 7:['Old Delhi','Street food district'],8:['Old Delhi','Fort'],
 9:['Nizamuddin East','Garden tomb'],10:['Bahapur','House of worship'],
 11:['Mehrauli','Monument'],12:['Hauz Khas','Village'],
 13:['Sector 18','Mall','Explore indoor shops and dining around the central atrium.'],
 16:['DLF Cyber City','Dining district','Choose a restaurant around the pedestrian plaza.'],
 33:['Bahadur Shah Zafar Marg','Cricket stadium','Check match dates and ticketed access first.'],
 35:['INA','Craft market','Explore rotating craft stalls and regional food counters.'],
 41:['Hauz Khas','Park','Take a shaded walk through the park.'],
 49:['Old Delhi','Mosque','Plan around prayer times and respect visitor rules.'],
 54:['Lodhi Road','Stadium','Check the event and its designated entrance.'],
 61:['Saket','Mall','Browse the shops and open plaza at Nexus Select CityWalk.'],
 67:['Ambience Island','Mall','Combine indoor shopping with a meal.'],
 68:['Nizamuddin West','Garden','Follow the garden paths past restored Mughal monuments.'],
 69:['Bhairon Marg','Museum','Explore Indian textiles, crafts and village architecture.'],
 70:['Chanakyapuri','Museum','Walk among historic locomotives and railway carriages.'],
 71:['Pandav Nagar','Temple','Allow extra time for security and check the belongings policy.'],
 72:['Jaipur House','Gallery','Explore Indian modern art inside a former princely residence.'],
 78:['Ring Road','Memorial','Take a quiet walk to the Gandhi memorial.'],
 86:['Sansad Marg','Observatory','Look for the giant astronomical instruments.'],
 93:['Saidulajab','Garden','Follow paths through sculptures and planted terraces.'],
 94:['Sarojini Nagar','Market','Browse outdoor clothing and accessories stalls.'],
 104:['Trilokpuri','Lake','Visit the lake park during daylight.'],
 106:['Dwarka Sector 25','Convention centre','Check the exhibition calendar and registration rules.'],
 107:['Southern Ridge','Sanctuary','Arrange onward transport and check access permits.'],
 108:['Tughlaqabad','Fort','Allow time for the uneven paths through the ruins.'],
 109:['Chhatarpur','Temple','Check visiting hours for the temple complex.'],
 110:['Okhla barrage','Sanctuary','Confirm the open entry gate before setting off.']
}
export const catalog=getaways.map(g=>{
 const id=g.placeId??g.id+101
 const [area,category,desc]=details[id]
 const base=places[id]||{id,type:[107,110].includes(id)?'Nature':'Heritage'}
 const name=({2:'Khan Market',7:'Chandni Chowk & Khari Baoli',61:'Nexus Select CityWalk'})[id]||g.name
 return {...base,type:g.type||base.type,id,name,station:g.station,city:g.city,area,category,photo:g.photo,
   desc:desc||base.desc,lines:stationLines[g.station],pin:pins[id]}
 }).concat(collection.map(p=>({...p,lines:stationLines[p.station]})))
export const normalizePlace=t=>t.toLowerCase().normalize('NFD').replace(/[^\p{L}\d]/gu,'')
const terms=new Map(catalog.map(p=>[p.id,[p.name,p.category,p.area,p.city,...aliases[p.id]||[]].map(normalizePlace)]))
export const matchesPlace=(p,word)=>terms.get(p.id).some(term=>term.includes(word))
export const byId=new Map(catalog.map(p=>[p.id,p]))
export const themes=['All','Dates','Nature','Heritage','Food','Art','Shopping','Sports','Entertainment','Museums','Family','Photography']
export function matchesTheme(p,t){
 if(t==='Family')return ['Park','Garden','Water park','Theme park','Arcade','Planetarium','Science centre'].includes(p.category)||[0,6,13,35,41,68,69,70,93,104,112,113,114,115,116,118,119,120,122].includes(p.id)
 if(t==='Photography')return ['Fort','Monument','Garden tomb','Stepwell','Archaeological park'].includes(p.category)||[0,1,3,5,6,8,9,11,68,86].includes(p.id)
 if(t==='Museums')return ['Museum','Gallery','Planetarium','Science centre'].includes(p.category)
 if(t==='Dates')return !!p.date
 return t==='All'||p.type===t
}
export function fromStation(start,theme='All',range='All'){
 const routes=paths(start)
 return catalog.filter(p=>matchesTheme(p,theme)).map(p=>({...p,route:routes[p.station]}))
  .filter(p=>range==='All'||(range==='Nearby'?p.route.legs.length<=2:range==='At station'?!p.route.legs.length:p.route.legs.length>2))
  .sort((a,b)=>a.route.cost-b.route.cost)
}
// Planning allowances are explicit and never presented as timetable or walking data.
export function allowance(r){return r.stops*3+r.changes*7+(r.legs.length-r.stops)*12}
export function schedule(start,theme,limit,hours,selected=[]){
 const items=[]
 let used=0
 while(items.length<limit){
  const next=fromStation(start,selected.length?'All':theme)
   .filter(p=>(!selected.length?p.pin&&!p.transfer&&!['Nightclub','Bar','Live music','Theatre','Auditorium','Cinema','Stadium','Cricket stadium','Convention centre','Heritage hotel'].includes(p.category):selected.includes(p.id))&&!items.some(x=>x.id===p.id))
   .sort((a,b)=>allowance(a.route)-allowance(b.route))[0]
  if(!next)break
  const cost=allowance(next.route)+(next.transfer?120:90)
  if(used+cost>hours*60)break
  used+=cost
  items.push({...next,used})
  start=next.station
 }
 return items
}
