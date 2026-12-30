import assert from 'node:assert/strict'
import {stations,paths,discover,meet,itinerary,isWalk} from '../dist/core.mjs'
import {corridors,walks,stationLines} from '../dist/network.mjs'
import {searchStations} from '../dist/search.mjs'

assert.equal(stations.length,274)
const counts=Object.values(stationLines).flat().reduce((map,key)=>{
 map[key]=(map[key]||0)+1
 return map
},{})
assert.deepEqual(counts,{Red:29,Yellow:37,Blue:57,Green:24,Violet:34,Pink:45,
 Magenta:33,Grey:4,'Airport Express':7,'Rapid Metro':11,Aqua:21})
const edges=new Set()
for(const [line,seq] of Object.entries(corridors)){
 for(let i=1;i<seq.length;i++){
   const prefix=line.split(' · ')[0]+':'
   edges.add(prefix+seq[i-1]+'|'+seq[i])
   if(!line.includes('Loop'))edges.add(prefix+seq[i]+'|'+seq[i-1])
 }
}
for(const [a,b,l] of walks){edges.add(l+':'+a+'|'+b);edges.add(l+':'+b+'|'+a)}
for(const a of stations){
 const p=paths(a),few=paths(a,true)
 assert.equal(Object.keys(p).length,stations.length)
 assert.equal(searchStations(a)[0],a)
 for(const b of stations){
   assert(p[b].legs.length<=few[b].legs.length)
   assert(few[b].changes<=p[b].changes)
   for(const r of [p[b],few[b]]){
     assert.equal(r.path.at(-1),b)
     assert.equal(r.path[0],a)
     assert.equal(r.stops,r.legs.filter(l=>!isWalk(l)).length)
     r.legs.forEach((l,i)=>assert(edges.has(l.split(' · ')[0]+':'+r.path[i]+'|'+r.path[i+1])))
   }
 }
 assert.equal(discover(a,'All','Nearby').length+discover(a,'All','Farther').length,107)
 assert(discover(a,'Dates').every(x=>x.date))
 const day=itinerary(a,4,'All')
 assert.equal(new Set(day.map(x=>x.id)).size,4)
}
for(const [q,n] of Object.entries({
 'rajiv ch':'Rajiv Chowk','rajEEv':'Rajiv Chowk',RC:'Rajiv Chowk','sec52':'Noida Sector 52',
 'noida 51':'Noida Sector 51','51 noid':'Noida Sector 51','137':'Noida Sector 137',
 'Huda':'Millennium City Centre Gurugram','MG ROAD':'M.G. Road','iff':'IFFCO Chowk',
 'gtb nagar':'Guru Teg Bahadur Nagar','Rohini West':'Dr. Baba Saheb Ambedkar Hospital',
 'Udyog Bhawan':'Seva Teerth','T3':'Airport (T-3)','cyber':'Cyber City','qutab':'Qutub Minar'
}))assert.equal(searchStations(q)[0],n,q)
assert.deepEqual(searchStations('xyzabc123'),[])
assert.equal(searchStations('  ').length,274)
assert(!stations.includes('Soorghat'))
assert.equal(paths('Krishna Park Extension')['Deepali Chowk'].changes>0,true)
assert.equal(paths('Vaishali')['Noida Electronic City'].changes,2)
assert.equal(paths('Vaishali',true)['Noida Electronic City'].changes,1)
assert.equal(paths('Vaishali')['Rajiv Chowk'].changes,0)
assert.equal(paths('Inderlok')['Kirti Nagar'].changes,1)
assert.equal(paths('Shiv Vihar')['Yamuna Vihar'].changes,1)
assert.deepEqual(paths('Phase 2')['Phase 3'].path,['Phase 2','Belvedere Towers','Cyber City','Moulsari Avenue','Phase 3'])
assert.equal(paths('Phase 3')['Phase 2'].stops,1)
assert.deepEqual(paths('Noida Sector 51')['Noida Sector 52'].legs,['Noida skywalk'])
assert.equal(paths('Pari Chowk')['Noida Sector 18'].changes,1)
assert(paths('Depot Station')['Cyber City'].path.includes('Sikanderpur'))
assert.equal(paths('Dhaula Kuan')['Durgabai Deshmukh South Campus'].stops,0)
console.log(stations.length**2,'pairs checked in both modes')
assert.equal(meet('Jor Bagh','Jor Bagh')[0].n,'Jor Bagh')
assert.equal(meet('Jor Bagh','Rajiv Chowk')[0].n,meet('Rajiv Chowk','Jor Bagh')[0].n)
const els={},el=q=>els[q]??={close(){},showModal(){},scrollIntoView(){},validity:{valid:true}}
globalThis.document={querySelector:el}
globalThis.location={value:'',get hash(){return this.value},set hash(v){this.value='#'+encodeURIComponent(decodeURIComponent(v.replace(/^#/,'')))}}
globalThis.history={pushState(_state,_title,url){location.hash=url},replaceState(_state,_title,url){location.hash=url}}
globalThis.window=globalThis
globalThis.scrollTo=()=>{}
globalThis.setInterval=()=>{}
globalThis.localStorage={getItem:()=>null,setItem:()=>{}}
// Exercise the actual picker callbacks using our test DOM. No network or calls.
const input=el('dialog input'),options=el('#options')
input.value=''
input.focus=()=>{}
input.removeAttribute=k=>delete input[k]
input.setAttribute=(k,v)=>input[k]=v
Object.defineProperty(options,'innerHTML',{
 set(html){
   this.children=[...html.matchAll(/data-act="(chooseStation:[^"]+)"/g)].map(([_,action],i)=>({
     action,id:'result-'+i,setAttribute(k,v){this[k]=v},scrollIntoView(){},click(){return click(action)}
   }))
 }
})
await import('../dist/app.mjs')
const click=act=>document.onclick({target:{closest:()=>({dataset:{act}})}})
for(const [name,expect] of Object.entries({Together:'Meet in the middle',Metro:'Plan a journey','Plan My Day':'Plan my day',Passport:'Travel stamps',Her:'tel:112',Discover:'Explore from Jor Bagh'})){
 location.hash='#'+encodeURIComponent(name);onhashchange()
 assert(el('main').innerHTML.includes(expect))
}
await click('filter:Dates')
assert(!el('main').innerHTML.includes('Red Fort'))
await click('station:Rajiv Chowk')
assert(el('main').innerHTML.includes('Explore from Rajiv Chowk'))
await click('place:0')
assert(el('dialog').innerHTML.includes('Lodhi Garden'))
console.log('All station pairs, discovery, itinerary, MeetPoint and six render checks passed')

const {exitFor,walkLink}=await import('../dist/exits.mjs')
const {places}=await import('../dist/core.mjs')
assert.equal(places.filter(exitFor).length,88)
import {catalog,byId,schedule} from '../dist/catalog.mjs'
import {pins,mapLink} from '../dist/pins.mjs'
import {quests,progress} from '../dist/journal.mjs'
for(const place of places){
 const exit=exitFor(place)
 if(!pins[place.id]){assert.equal(walkLink(place),null);continue}
 const params=new URL(walkLink(place)).searchParams
 assert.equal(params.get('travelmode'),'walking')
 assert(params.get('origin').startsWith(place.station+' Metro Station'))
 assert.equal(params.get('origin').includes('Metro Station Gate '),Boolean(exit))
 assert.equal(exitFor({...place,station:'Other'}),null)
 if(exit)assert(exit.source.startsWith('https://'))
}
assert.equal(exitFor(places[4]).gate,7)
assert.equal(exitFor(places[1]).gate,2)
await click('place:10')
assert(el('dialog').innerHTML.includes('Gate 2 · Lotus Temple'))
await click('route:10')
assert(el('main').innerHTML.includes('Kalkaji Mandir · Metro exit'))
await click('swap:from')
assert(!el('main').innerHTML.includes('Kalkaji Mandir · Metro exit'))
await click('route:4')
document.onchange({target:{dataset:{key:'to'},value:'Khan Market'}})
assert(!el('main').innerHTML.includes('A Block · Baba'))
location.hash='#Plan%20My%20Day';onhashchange()
assert(el('main').innerHTML.includes('Walking directions'))
console.log('Station and place exit matches, walking links and route reset checks passed')

for(const [tab,key,q,expected] of [
 ['Discover','','sec 52','Noida Sector 52'],['Metro','from','pari','Pari Chowk'],
 ['Metro','to','cyber','Cyber City'],['Together','a','huda','Millennium City Centre Gurugram'],
 ['Together','b','rajiv ch','Rajiv Chowk'],['Plan My Day','station','mg','M.G. Road'],
 ['Metro','from','Noida 137','Noida Sector 137'],['Metro','to','sec55','Sector 55-56']
]){
 location.hash=tab;onhashchange()
 const action=key?'choose:'+key:'choose'
 assert(el('main').innerHTML.includes('data-act="'+action+'"'))
 input.value=''
 await click(action)
 input.value='zzzxyz'
 input.oninput()
 assert.equal(options.children.length,0)
 input.value='sec'
 input.oninput()
 const press=key=>input.onkeydown({key,preventDefault(){}})
 press('ArrowDown')
 assert.equal(input['aria-activedescendant'],'result-1')
 press('ArrowUp')
 input.value=q
 input.oninput()
 assert.equal(options.children[0].action,'chooseStation:'+expected)
 press('Enter')
 assert(el('main').innerHTML.includes(expected))
 if(expected==='Cyber City'){
   assert(el('main').innerHTML.includes('Noida skywalk'))
   assert(el('main').innerHTML.includes('Sikanderpur'))
 }
}
console.log('Eight station selectors passed filter, empty-state, arrow and Enter tests')

const {photos,credit}=await import('../dist/photos.mjs')
const {coffeeLink,repository}=await import('../dist/support.mjs')
const {readFileSync,readdirSync}=await import('node:fs')
const pageHTML=readFileSync('dist/index.html','utf8')
assert(pageHTML.includes('href="'+repository+'"'))
assert.equal(photos.length,120)
assert.equal(readdirSync('dist/photos').length,photos.length)
assert.equal(new Set(photos.map(p=>p.original)).size,photos.length)
for(const [i,p] of photos.entries()){
  assert.equal(readFileSync('dist/'+p.src).toString('ascii',8,12),'WEBP')
  assert(p.alt && p.author && p.year && p.label)
  assert(p.original.startsWith('https://commons.wikimedia.org/wiki/File:'))
  if(p.label==='Public domain')assert.equal(p.license,p.original)
  else if(p.label==='FAL')assert.equal(new URL(p.license).hostname,'artlibre.org')
  else if(p.label==='CC0')assert(p.license.endsWith('/zero/1.0/'))
  else if(p.label==='GODL-India')assert.equal(new URL(p.license).hostname,'data.gov.in')
  else assert(p.license.startsWith('https://creativecommons.org/licenses/'))
  assert(credit(i).includes(p.original)&&credit(i).includes(p.license))
}
assert.equal(coffeeLink('https://www.buymeacoffee.com/example/'),'https://www.buymeacoffee.com/example')
assert.equal(coffeeLink('https://buymeacoffee.com/example'),'https://buymeacoffee.com/example')
assert.equal(readFileSync('dist/coffee-yellow.png').toString('ascii',1,4),'PNG')
for(const bad of ['', 'https://buymeacoffee.com/', 'https://notbuymeacoffee.com/user','https://buymeacoffee.com/user?ref=test','javascript:alert(1)'])assert.equal(coffeeLink(bad),'')
console.log('Photo files, credits, GitHub destination and optional coffee link passed')

const {aquaEstimate,reducedDay}=await import('../dist/fares.mjs')
for(const [i,normal] of [10,15,20,20,20,20,30,30,30,40,40,40,40,40,40,40,50,50,50,50].entries()){
 const legs=Array(i+1).fill('Aqua')
 assert.equal(aquaEstimate(legs).price,normal)
 assert.equal(aquaEstimate(legs,true,true).price,({10:10,15:10,20:15,30:20,40:30,50:40})[normal]*9/10)
}
assert.equal(aquaEstimate(['Yellow']),null)
assert.equal(aquaEstimate(paths('Pari Chowk')['Cyber City'].legs).partial,true)
assert.equal(reducedDay(new Date('2026-12-26T18:30Z')),true)
assert.equal(reducedDay(new Date('2026-12-26T18:29Z')),false)
assert.equal(reducedDay(new Date('2026-01-26T08:00Z')),true)

const {nearbyLink,locality}=await import('../dist/guide.mjs')
for(const station of stations){
 const q=new URL(nearbyLink(station,'Parks')).searchParams.get('query')
 assert(q.includes(station)&&q.includes(locality(station)))
}
for(const p of places.slice(13))assert(stations.includes(p.station)&&p.source.startsWith('https://'))
for(const p of catalog){
 assert(stations.includes(p.station)&&p.lines.length)
 await click('place:'+p.id)
 assert(el('dialog').innerHTML.includes(p.name))
 assert(!el('dialog').innerHTML.includes('photos/13.webp'))
}
assert.equal(discover('Noida Sector 76')[0].name,'Ved Van Park')
assert.equal(discover('Noida Sector 101')[0].name,'Ved Van Park')
assert.equal(exitFor(places.find(x=>x.name==='DLF CyberHub')).gate,1)
assert.equal(exitFor(places.find(x=>x.name==='DLF Mall of India')).gate,2)
assert.equal(exitFor(places.find(x=>x.name==='Red Fort')).gate,4)

const {around,nearest,points,localDirections,mappedExit}=await import('../dist/local.mjs')
const {centres}=await import('../dist/directory.mjs')
assert.equal(points.size,4390)
assert.equal(Object.keys(centres).length,stations.length)
for(const station of stations){
 const rows=around(station)
 assert(rows.length>0,station)
 for(const [i,p] of rows.entries()){
  assert(p.metres<=6000&&(!i||p.metres>=rows[i-1].metres))
  assert(!/[<>"]/.test(p.name))
  const exit=mappedExit(p)
  if(exit)assert(exit.estimated&&exit.origin&&exit.source.startsWith('https://www.openstreetmap.org/'))
 }
}
const sample=around('Jor Bagh').find(p=>p.type==='Restaurants')
assert(nearest(sample.id).metres<=sample.metres)
assert.equal(new URL(localDirections(sample)).searchParams.get('destination'),sample.lat+','+sample.lon)
location.hash='Her';onhashchange()
for(const number of ['112','1091','155370','155655'])assert(el('main').innerHTML.includes('tel:'+number))
assert(!el('main').innerHTML.includes('choose:from'))
console.log('Directory, distance order, map links and phone links checked')
assert.equal(photos.find(p=>p.alt==='Jantar Mantar').author,'AKS.9955')
location.hash='Discover';onhashchange()
await click('station:Noida Sector 18')
const dinner=around('Noida Sector 18').find(p=>p.type==='Restaurants')
assert(!el('main').innerHTML.includes(dinner.name))
await click('place:13')
const detail=el('dialog').innerHTML
assert(!/metroyatra|yometro/i.test(detail))
assert(detail.includes(mapLink(13)))
await click('saved:13')
location.hash='Passport';onhashchange()
assert(el('main').innerHTML.includes('DLF Mall of India'))
for(const p of catalog){
 assert(p.desc&&p.category&&p.area&&(p.id>=1000||photos[p.photo]))
 if(!p.pin){assert.equal(mapLink(p.id),null);continue}
 assert.equal(new URL(mapLink(p.id)).searchParams.get('query'),p.pin.join(','))
 assert.equal(new URL(walkLink(p)).searchParams.get('destination'),p.pin.join(','))
}
for(const q of quests){
 const picks=q.ids.map(id=>byId.get(id))
 assert(picks.every(p=>p.pin))
 assert(progress(picks).complete.includes(q))
 assert(!progress(picks.slice(1)).complete.includes(q))
}
for(const station of ['Noida Sector 18','Cyber City','Jor Bagh']){
 const picks=schedule(station,'All',8,4)
 assert(picks.length&&picks.at(-1).used<=240)
 assert.equal(picks[0].station,station)
}
import { groups, attractions, findSights } from '../dist/tourism.mjs'
assert.equal(groups.length,13)
assert.equal(new Set(groups.map(g=>g.station)).size,13)
assert.deepEqual(groups.map(g=>g.sights.length),[7,7,1,14,2,1,3,1,2,2,1,3,1])
assert.equal(new Set(attractions.map(p=>p.title)).size,45)
for(const {station,sourceName} of groups){
  assert.ok(stations.includes(station))
  assert.equal(searchStations(sourceName)[0],station)
}
for(const sight of attractions){
  assert.ok(findSights(sight.title,false).includes(sight))
  assert.ok(findSights(sight.name,false).includes(sight))
  assert(!sight.map)
}
assert.equal(findSights('Red Fort').length,1)
assert.equal(findSights('Pragati Maidan').length,3)
assert.equal(findSights('ISKCON')[0].station,'Nehru Place')
assert.equal(findSights('xxxx').length,0)
console.log('Delhi Tourism station aliases, 45 sights, search and map queries checked')

import { getaways, searchTrips } from '../dist/getaways.mjs'
assert.deepEqual(new Set(getaways.map(p=>p.city)),new Set(['Delhi','Noida','Gurugram']))
assert.equal(new Set(getaways.map(p=>p.name)).size,getaways.length)
const delhi=catalog.filter(p=>p.city==='Delhi'&&p.photo!=null)
assert.equal(delhi.length,48)
assert.equal(new Set(delhi.map(p=>p.photo)).size,48)
assert.deepEqual(delhi.map(p=>p.photo).sort((a,b)=>a-b),photos.slice(0,53).map((_,i)=>i).filter(i=>![13,15,16,40,44].includes(i)))
for(const p of delhi)assert.equal(byId.get(p.id),p)
location.hash='Delhi';onhashchange()
assert(el('main').innerHTML.includes(catalog.filter(p=>p.city==='Delhi').length+' places'))
for(const alias of ['Khari Baoli','Delhi Zoo','Gurdwara Bangla Sahib','Nexus Select Citywalk'])assert(searchTrips(alias,'Delhi').length)
assert.deepEqual(getaways.filter(p=>p.id).map(p=>p.id).sort(),[6,7,8,9])
for(const p of getaways){
  assert(stations.includes(p.station))
  assert.equal(locality(p.station),p.city)
  assert(photos[p.photo]?.author)
  assert(searchTrips(p.station,p.city).includes(p))
  assert(searchTrips(p.name).includes(p))
  assert.equal(p.map,mapLink(p.placeId??p.id+101))
}
assert.equal(searchTrips('Gurgaon').length,searchTrips('Gurugram').length)
assert.equal(searchTrips('Jaipur').length,0)
assert.equal(searchTrips('Chattarpur')[0].station,'Chhatarpur')
console.log('City guide station links, photos, saved IDs, search and maps checked')

const {readPassport,validRoute}=await import('../dist/passport.mjs')
const empty={routes:[],saved:[],visited:[],archived:{saved:[],visited:[]},dates:{},started:[],later:[],picks:[],plan:null}
for(const raw of [null,'','null','broken','[]','{"saved":false,"routes":{}}']){
 assert.deepEqual(readPassport(raw),empty)
}
const route=['New Delhi','Saket','Fewest changes']
const clean=readPassport(JSON.stringify({
 saved:[0,0,999999,dinner.id,null,'unknown'],trips:[6,6,53],visited:[1,'1',-1],
 routes:[route,route,[...route,1],['Unknown','Saket','Fewest changes']],extra:true
}))
assert.deepEqual(clean,{...empty,saved:[0,107],archived:{saved:[dinner.id],visited:[]},visited:[1],routes:[route]})
assert.deepEqual(readPassport(JSON.stringify(clean)),clean)
assert.deepEqual(readPassport('{"picks":[2,2,"x"],"dates":{"2":"html"},"later":["length"]}'),{...empty,picks:[2]})
assert(!validRoute([...route,1]))
assert(!validRoute(['New Delhi','Saket','invalid']))
assert(!pageHTML.includes('cdn.buymeacoffee.com'))
assert(pageHTML.includes('id="privacy"'))
const config=readFileSync('dist/_headers','utf8')
const policy=config.match(/Content-Security-Policy: (.+)/)[1]
assert(pageHTML.includes('http-equiv="Content-Security-Policy" content="'+policy.split('; frame-ancestors')[0]+'"'))
assert(pageHTML.includes('name="referrer" content="no-referrer"'))
assert(config.includes("frame-ancestors 'none'")&&config.includes("base-uri 'none'"))
assert(!config.match(/script-src [^;]*'unsafe-(inline|eval)'/))
assert(!pageHTML.match(/<script(?![^>]*src="app.mjs")/))
console.log('Passport recovery, route validation, privacy notice and deployment policy checked')

import {matchesPlace,normalizePlace} from '../dist/catalog.mjs'
const intake=JSON.parse(readFileSync('data/ncr-review.json'))
const evidence=JSON.parse(readFileSync('data/review.json'))
assert.equal(intake.length,251)
for(const [i,row] of intake.entries()){
 assert.equal(i+1,row.row)
 assert.equal(new URL(row.source).protocol,'https:')
 if(['held','outside'].includes(row.status)){
  assert.equal(row.placeId,null)
  assert(!byId.has(i+1000))
  continue
 }
 const p=byId.get(row.placeId)
 assert(p&&matchesPlace(p,normalizePlace(row.name)),row.name)
 assert.equal(p.city,locality(p.station))
 assert.equal(Boolean(evidence[p.id][1]),Boolean(p.pin))
 if(row.status==='added'){
  assert.equal(p.id,i+1000)
  assert.equal(exitFor(p),null)
  assert.equal(schedule(p.station,'All',1,3,[p.id])[0].id,p.id)
 }
}
assert.equal(intake.filter(r=>r.status==='added').length,172)
console.log('All 251 source rows, search aliases, station cities and manual plans checked')

import {interests,interestFor} from '../dist/interests.mjs'
import {cardImage,covers} from '../dist/imagery.mjs'
for(const p of catalog){
 assert.equal(interests.filter(g=>g.categories.includes(p.category)).length,1,p.category)
 const {id,context}=cardImage(p)
 assert(photos[id]?.author,p.name)
 if(context)assert(/^(Area|Metro|Example) · .+/.test(context))
}
for(const group of interests){
 assert(photos[covers[group.key]])
 location.hash='Explore/'+group.key
 onhashchange()
 assert.equal(interestFor(location.hash),group)
 const count=catalog.filter(p=>group.categories.includes(p.category)).length
 assert(el('main').innerHTML.includes(count+' places · Grouped by station'),group.key)
}
console.log('All interest links, category assignments and card credits checked')
