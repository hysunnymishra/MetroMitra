import {stations} from './core.mjs'
import {byId} from './catalog.mjs'
import {journal} from './journal.mjs'

export const storageKey='mitra1'
export const modes=['Fewest segments','Fewest changes']
export const validRoute=r=>Array.isArray(r)&&r.length===3&&stations.includes(r[0])&&stations.includes(r[1])&&modes.includes(r[2])
export const validPlace=id=>byId.has(id)
const legacy=id=>Number.isInteger(id)&&id>=0&&id<107||typeof id==='string'&&/^[nwr]\d{1,12}$/.test(id)
export function readPassport(raw){
 let source
 try{source=JSON.parse(raw)}catch{}
 const rows=key=>Array.isArray(source?.[key])?source[key]:[]
 const unique=(key,valid)=>[...new Set(rows(key).filter(valid))]
 const routes=new Map()
 for(const r of rows('routes'))if(validRoute(r))routes.set(JSON.stringify(r),r)
 const saved=unique('saved',validPlace)
 for(const id of rows('trips'))if([6,7,8,9].includes(id)&&!saved.includes(id+101))saved.push(id+101)
 const archived={}
 for(const k of ['saved','visited']){
  const old=source?.archived?.[k]
  archived[k]=[...new Set(rows(k).concat(Array.isArray(old)?old:[]).filter(id=>legacy(id)&&!validPlace(id)))]
 }
 return {saved,visited:unique('visited',validPlace),routes:[...routes.values()],archived,...journal(source)}
}
