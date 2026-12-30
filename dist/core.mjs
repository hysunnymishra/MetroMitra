import {additions} from './guide.mjs'
import { corridors, stations, walks } from './network.mjs'
export { stations }
export const lines=Object.fromEntries(Object.entries(corridors).map(([line,names])=>[line,names.join('|')]))
export const isWalk = line => walks.some(([, ,name])=>name===line)

// Model service patterns separately so swapping Blue branches at Yamuna
// Bank is a change, while a through ride from Dwarka is not.
const graph=new Map(stations.map(n=>[n,[]]))
function connect(seq,line,directed=false){
  for(let i=1;i<seq.length;i++){
    const a=seq[i-1],b=seq[i]
    graph.get(a).push({n:b,line})
    if(!directed)graph.get(b).push({n:a,line})
  }
}
for(const [line,seq] of Object.entries(corridors)){
  if(line==='Blue · Vaishali'){
    connect([...corridors.Blue.slice(0,corridors.Blue.indexOf('Yamuna Bank')),...seq],line)
  }else if(line==='Green · Inderlok'){
    connect([...seq,...corridors.Green.slice(3,corridors.Green.indexOf('Mundka')+1)],line)
  }else if(line==='Rapid Metro · Loop'){
    connect(seq,'Rapid Metro',true)
  }else connect(seq,line)
}
for(const [a,b,line] of walks)connect([a,b],line)

// One rail stop or walking link is one segment. Break ties by changes.
// The last mode is part of the state because transfer cost depends on it.
const cache=new Map()
export function paths(start,least=false){
  if(!graph.has(start))throw new Error('Unknown station')
  const id=start+':'+least
  if(cache.has(id))return cache.get(id)
  const pending=[{n:start,line:'',path:[start],legs:[],stops:0,changes:0,cost:0}]
  const seen=new Set(), results=Object.create(null)
  while(pending.length){
    pending.sort((a,b)=>b.cost-a.cost)
    const p=pending.pop(),key=p.n+'|'+p.line
    if(seen.has(key))continue
    seen.add(key)
    results[p.n]??=p
    for(const {line,n} of graph.get(p.n)){
      if(seen.has(n+'|'+line))continue
      const walk=isWalk(line)
      const change=Number(!walk && p.line!==line && p.stops>0)
      const changes=p.changes+change, segments=p.legs.length+1
      const cost=least?changes*1000+segments:segments*1000+changes
      pending.push({n,line,path:[...p.path,n],legs:[...p.legs,line],stops:p.stops+Number(!walk),changes,cost})
    }
  }
  if(cache.size>=24)cache.delete(cache.keys().next().value)
  cache.set(id,results)
  return results
}
export function meet(a,b){
  const x=paths(a),y=paths(b)
  return stations.filter(n=>n!=='Shankar Vihar').map(n=>{
    const u=x[n].legs.length,v=y[n].legs.length
    return {n,a:x[n],b:y[n],score:2*Math.max(u,v)+Math.abs(u-v)}
  }).sort((a,b)=>a.score-b.score)
}
export const places=[
 ['Lodhi Garden','Jor Bagh','Nature','Take a slow walk between the garden tombs and stop for photos under the trees.',1],
 ['Safdarjung’s Tomb','Jor Bagh','Heritage','Follow the garden axis for a symmetrical view of the sandstone mausoleum.',1],
 ['Khan Market cafés','Khan Market','Food','Pick a café together and browse the bookshops between coffee stops.',1],
 ['Lodhi Art District','Jor Bagh','Art','Look up at the painted façades on a self-guided photowalk.',1],
 ['Connaught Place','Rajiv Chowk','Food','Explore the colonnades and choose a lunch spot together.',1],
 ['Agrasen ki Baoli','Barakhamba Road','Heritage','Photograph the descending geometry of the stepwell.'],
 ['India Gate','Central Secretariat','Heritage','Frame the arch from the lawns along Kartavya Path.',1],
 ['Chandni Chowk','Chandni Chowk','Food','Try a street food walk through Old Delhi.'],
 ['Red Fort','Lal Quila','Heritage','Trace the red sandstone walls of the imperial citadel.'],
 ['Humayun’s Tomb','JLN Stadium','Heritage','Plan a garden walk around the domed mausoleum.',1],
 ['Lotus Temple','Kalkaji Mandir','Art','Study the petal shapes from the approach gardens.'],
 ['Qutub Minar','Qutub Minar','Heritage','Explore the carved stonework around the minaret.'],
 ['Hauz Khas Village','Green Park','Nature','Pair lakeside views with a café stop.',1]
].map(([name,station,type,desc,date],id)=>({name,station,type,desc,date,id})).concat(additions.map((p,i)=>({...p,id:i+13})))
export function discover(start,filter='All',range='All'){
 const routes=paths(start)
 return places.map(p=>{
   const station=p.alternate&&routes[p.alternate].cost<routes[p.station].cost?p.alternate:p.station
   return {...p,station,route:routes[station]}
 }).filter(p=>(filter==='All'||(filter==='Dates'?p.date:p.type===filter))&&(range==='All'||(range==='Nearby')===(p.route.legs.length<=2))).sort((a,b)=>a.route.cost-b.route.cost)
}
export function itinerary(start,limit,filter,include=()=>true){
 const items=[]
 let current=start
 while(items.length<limit){
   const p=discover(current,filter).find(p=>include(p)&&!items.some(x=>x.id===p.id))
   if(!p)break
   items.push(p)
   current=p.station
 }
 return items
}
