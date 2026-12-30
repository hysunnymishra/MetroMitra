import {byId, catalog} from './catalog.mjs'
import {stations,stationLines} from './network.mjs'
export const quests=[
 ['Heritage Hunter','Trace Delhi’s garden tombs and imperial fort.',[1,9,8],'6–8 h'],
 ['Green Delhi','Follow the gardens from Lodhi Road to Nizamuddin.',[0,68],'3–5 h'],
 ['Old Delhi Explorer','Pair a market walk with the fort and mosque.',[7,8,49],'4–6 h'],
 ['Museum Trail','Discover Indian craft, art and railway history.',[69,72,70],'6–9 h'],
 ['NCR Explorer','Collect one stop in each of the three cities.',[4,13,16],'2–3 days'],
 ['Market Explorer','Explore stalls, boutiques and artisan crafts.',[2,35,94],'5–7 h'],
 ['Architecture Trail','Compare a stepwell, an observatory and a temple.',[5,86,10],'5–7 h']
].map(([name,desc,ids,time],id)=>({id,name,desc,ids,time}))
const unique=(arr,ok)=>Array.isArray(arr)?[...new Set(arr.filter(ok))]:[]
export function journal(source={}){
 const ids=a=>unique(a,id=>byId.has(id))
 const known=id=>Number.isInteger(id)&&!!quests[id]
 const dates={}
 for(const p of catalog){
  const d=source?.dates?.[p.id]
  if(typeof d==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(d)&&Number.isFinite(Date.parse(d)))dates[p.id]=d
 }
 const plan=source?.plan
 return {dates,started:unique(source?.started,known),later:unique(source?.later,known),
  picks:ids(source?.picks).slice(0,8),
  plan:stations.includes(plan?.start)&&ids(plan.ids).length?{start:plan.start,ids:ids(plan.ids).slice(0,8),hours:[3,4,6,8,10,12].includes(plan.hours)?plan.hours:6,budget:Number.isInteger(plan.budget)&&plan.budget>=0&&plan.budget<=100000?plan.budget:null}:null}
}
export function progress(visited){
 const stops=new Set(visited.map(p=>p.station))
 const lines=new Set([...stops].flatMap(n=>stationLines[n]))
 const complete=quests.filter(q=>q.ids.every(id=>visited.some(p=>p.id===id)))
 const rank=['New explorer','Pathfinder','City scout','Metro insider','City chronicler'][[1,4,10,20].filter(n=>stops.size>=n).length]
 return {stops,lines,complete,rank}
}
const designs=[
 'M9 54H71M15 54V29H65V54M25 29Q22 17 40 9Q58 17 55 29M32 54V42Q40 30 48 42V54M18 29V19M62 29V19M40 9V4',
 'M10 55H70M15 55V14H22V20H29V14H36V20H44V14H51V20H58V14H65V55M30 55V41Q40 24 50 41V55M20 29H24M56 29H60',
 'M8 54H72M40 54Q15 39 40 8Q65 39 40 54M40 54Q9 53 10 23L26 32M40 54Q71 53 70 23L54 32',
 'M18 12Q40 5 62 12V44Q62 51 55 51H25Q18 51 18 44ZM18 32H62M40 12V32M29 51L22 58M51 51L58 58M26 41H30M50 41H54'
]
export function seal(p){
 const i=p.type==='Nature'?2:p.type==='Heritage'?p.id%2:3
 return '<svg viewBox="0 0 80 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="'+designs[i]+'"/></svg>'
}
