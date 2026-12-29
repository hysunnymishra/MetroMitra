import {centres,entrances,listings} from './directory.mjs'

export const categories=['All','Museums','Restaurants','Cafés','Hotels','Nature','Sights','Heritage','Shopping','Art','Cinema']
export const points=new Map(listings.map(([id,type,name,lat,lon])=>[id,{id,type,name,lat,lon}]))
const distance=(a,b)=>Math.round(Math.hypot((a[0]-b[0])*110850,(a[1]-b[1])*97600))
export const km=m=>m<1000?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toFixed(1)+' km'
const osm=key=>'https://www.openstreetmap.org/'+(key[0]==='n'?'node/':'way/')+key.slice(1)
const cache=new Map()
export function around(station){
 if(cache.has(station))return cache.get(station)
 const rows=[]
 for(const p of points.values()){
  const metres=distance(centres[station],[p.lat,p.lon])
  if(metres<=6000)rows.push({...p,station,metres,source:osm(p.id)})
 }
 rows.sort((a,b)=>a.metres-b.metres)
 if(cache.size>=6)cache.delete(cache.keys().next().value)
 cache.set(station,rows)
 return rows
}
export function nearest(id){
 const p=points.get(id)
 if(!p)return null
 let station,metres=Infinity
 for(const [n,c] of Object.entries(centres)){
  const d=distance(c,[p.lat,p.lon])
  if(d<metres){station=n;metres=d}
 }
 return {...p,station,metres,source:osm(p.id)}
}
export function mappedExit(p){
 const candidates=entrances[p.station]
 if(!candidates||p.metres>2000)return null
 const ranked=Object.entries(candidates).map(([gate,pt])=>({gate,pt,d:distance(pt,[p.lat,p.lon])})).sort((a,b)=>a.d-b.d)
 const best=ranked[0]
 if(!best||ranked.length<2||ranked[1].d-best.d<35||best.d>=p.metres)return null
 return {gate:best.gate,source:osm(best.pt[2]),origin:best.pt.slice(0,2).join(','),estimated:true,side:'Map estimate'}
}
export function localDirections(p){
 const origin=mappedExit(p)?.origin||centres[p.station].join(',')
 return 'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin,destination:p.lat+','+p.lon,travelmode:'walking'})
}
