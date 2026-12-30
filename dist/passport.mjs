import {stations,places} from './core.mjs'
import {points} from './local.mjs'
import {getaways} from './getaways.mjs'

export const storageKey='mitra1'
export const modes=['Fewest segments','Fewest changes']
export const validRoute=r=>Array.isArray(r)&&r.length===3&&stations.includes(r[0])&&stations.includes(r[1])&&modes.includes(r[2])
export const validPlace=id=>Number.isInteger(id)&&id>=0&&id<places.length||points.has(id)
const tripIds=new Set(getaways.map(p=>p.id).filter(Number.isInteger))

// Only persist catalog IDs and known route tuples. Discard obsolete and malformed entries.
export function readPassport(raw){
  let source
  try{source=JSON.parse(raw)}catch{}
  const rows=key=>Array.isArray(source?.[key])?source[key]:[]
  const unique=(key,valid)=>[...new Set(rows(key).filter(valid))]
  const routes=new Map()
  for(const r of rows('routes')){
    if(validRoute(r))routes.set(JSON.stringify(r),r)
  }
  return {trips:unique('trips',id=>tripIds.has(id)),saved:unique('saved',validPlace),
    visited:unique('visited',validPlace),routes:[...routes.values()]}
}
