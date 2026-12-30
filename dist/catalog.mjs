import {places,paths} from './core.mjs'
import {getaways} from './getaways.mjs'
import {stationLines} from './network.mjs'
import {pins} from './pins.mjs'

// Maintain stable IDs across saved places, day plans and passport entries.
const details={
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
 const name=id===2?'Khan Market':g.name
 return {...base,id,name,station:g.station,city:g.city,area,category,photo:g.photo,
   desc:desc||base.desc,lines:stationLines[g.station],pin:pins[id]}
})
export const byId=new Map(catalog.map(p=>[p.id,p]))
export const themes=['All','Dates','Nature','Heritage','Food','Art','Shopping','Sports','Museums','Family','Photography']
export function matchesTheme(p,t){
 if(t==='Family')return [0,6,13,35,41,68,69,70,93,104].includes(p.id)
 if(t==='Photography')return [0,1,3,5,6,8,9,11,68,86].includes(p.id)
 if(t==='Museums')return ['Museum','Gallery'].includes(p.category)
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
   .filter(p=>p.pin&&(!selected.length?!['Stadium','Cricket stadium','Convention centre'].includes(p.category):selected.includes(p.id))&&!items.some(x=>x.id===p.id))
   .sort((a,b)=>allowance(a.route)-allowance(b.route))[0]
  if(!next)break
  const cost=allowance(next.route)+90
  if(used+cost>hours*60)break
  used+=cost
  items.push({...next,used})
  start=next.station
 }
 return items
}
