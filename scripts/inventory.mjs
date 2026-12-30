// Run from the repository root. Output is JSON so venue strings stay data.
import {readFileSync} from 'node:fs'
import {points,nearest} from '../dist/local.mjs'
import {catalog,byId} from '../dist/catalog.mjs'
import {getaways,cities} from '../dist/getaways.mjs'
import {places,stations} from '../dist/core.mjs'
import {locality} from '../dist/guide.mjs'
import {attractions} from '../dist/tourism.mjs'
import assert from 'node:assert/strict'

const evidence=JSON.parse(readFileSync(new URL('../data/review.json',import.meta.url)))
const rows=[],seen=new Map()
function record(p,key,active){
 const nameKey=p.name.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 const city=locality(p.station)
 const flags=[]
 if(seen.has(nameKey))flags.push('name match with '+seen.get(nameKey))
 else seen.set(nameKey,key)
 if(!cities.includes(city))flags.push('station outside coverage')
 if(p.type==='Cafés'&&/dhaba|restaurant/i.test(p.name))flags.push('category conflict')
 const pin=active?.pin||(p.lat?[p.lat,p.lon]:null)
 rows.push({key,name:p.name,station:p.station,stationCity:city,category:active?.category||p.type,
   locality:active?.area,pin,flags,status:active?'catalogue':p.title?'source itinerary only':'withheld',
   evidence:active?evidence[active.id]:p.source,entranceAndHours:'unconfirmed'})
}
for(const p of catalog){
 assert(stations.includes(p.station)&&cities.includes(p.city)&&evidence[p.id]?.[0])
 assert.equal(Boolean(p.pin),Boolean(evidence[p.id][1]))
 if(p.pin)assert(p.pin[0]>28&&p.pin[0]<29&&p.pin[1]>76&&p.pin[1]<78)
}
assert.equal(byId.size,catalog.length)
for(const p of catalog)if(p.photo==null)record(p,'directory:'+p.id,p)
for(const p of places)record(p,'place:'+p.id,byId.get(p.id))
for(const p of getaways)record(p,'photo:'+p.photo,byId.get(p.placeId??p.id+101))
for(const [i,p] of attractions.entries())record(p,'tour:'+i)
for(const id of points.keys())record(nearest(id),id)
console.log(JSON.stringify(rows,null,2))
