import assert from 'node:assert/strict'
import {lines,stations,paths,discover,meet,itinerary} from './dist/core.mjs'
for(const a of stations){
 const p=paths(a),few=paths(a,true)
 for(const b of stations){
 assert.equal(p[b].path.at(-1),b)
 assert(p[b].minutes<=few[b].minutes)
 for(const [i,l] of p[b].legs.entries()){
 const seq=lines[l].split('|')
 assert.equal(Math.abs(seq.indexOf(p[b].path[i])-seq.indexOf(p[b].path[i+1])),1)
 }
 }
 assert.equal(discover(a,'All','Nearby').length+discover(a,'All','Farther').length,13)
 assert(discover(a,'Dates').every(x=>x.date))
 for(let h=2;h<9;h++){
 const day=itinerary(a,h)
 assert(day.reduce((sum,x)=>sum+60+x.route.minutes,0)<=h*60)
 assert.equal(new Set(day.map(x=>x.id)).size,day.length)
 }
}
assert.equal(meet('Jor Bagh','Jor Bagh')[0].n,'Jor Bagh')
assert.equal(meet('Jor Bagh','Rajiv Chowk')[0].n,meet('Rajiv Chowk','Jor Bagh')[0].n)
const els={},el=q=>els[q]??={close(){},showModal(){},scrollIntoView(){},validity:{valid:true}}
globalThis.document={querySelector:el}
globalThis.location={value:'',get hash(){return this.value},set hash(v){this.value='#'+encodeURIComponent(decodeURIComponent(v.replace(/^#/,'')))}}
globalThis.window=globalThis
globalThis.scrollTo=()=>{}
globalThis.setInterval=()=>{}
globalThis.localStorage={getItem:()=>null,setItem:()=>{}}
await import('./dist/app.mjs')
const click=act=>document.onclick({target:{closest:()=>({dataset:{act}})}})
for(const [name,expect] of Object.entries({Together:'Meet in the middle',Metro:'Plan a journey','Plan My Day':'Plan my day',Passport:'Travel stamps',Her:'tel:112',Discover:'Around Jor Bagh'})){
 location.hash='#'+encodeURIComponent(name);onhashchange()
 assert(el('main').innerHTML.includes(expect))
}
await click('filter:Dates')
assert(!el('main').innerHTML.includes('Red Fort'))
await click('station:Rajiv Chowk')
assert(el('main').innerHTML.includes('Around Rajiv Chowk'))
await click('place:0')
assert(el('dialog').innerHTML.includes('Lodhi Garden'))
console.log('All station pairs, discovery, itinerary, MeetPoint and six render checks passed')

const {exitFor,walkLink}=await import('./dist/exits.mjs')
const {places}=await import('./dist/core.mjs')
assert.equal(places.filter(exitFor).length,9)
for(const place of places){
 const exit=exitFor(place)
 const params=new URL(walkLink(place)).searchParams
 assert.equal(params.get('travelmode'),'walking')
 assert(params.get('origin').startsWith(place.station+' Metro Station'))
 assert.equal(params.get('origin').includes(' Gate '),Boolean(exit))
 assert.equal(exitFor({...place,station:'Other'}),null)
 if(exit)assert(exit.source.startsWith('https://'))
}
assert.equal(exitFor(places[0]).gate,1)
assert.equal(exitFor(places[1]),null)
await click('place:10')
assert(el('dialog').innerHTML.includes('Gate 2 · Lotus Temple'))
await click('route:10')
assert(el('main').innerHTML.includes('Kalkaji Mandir · Metro exit'))
await click('swap:from')
assert(!el('main').innerHTML.includes('Lotus Temple side'))
await click('route:0')
document.onchange({target:{dataset:{key:'to'},value:'Khan Market'}})
assert(!el('main').innerHTML.includes('Lodhi Colony side'))
location.hash='#Plan%20My%20Day';onhashchange()
assert(el('main').innerHTML.includes('Walking directions'))
console.log('Station and place exit matches, walking links and route reset checks passed')
