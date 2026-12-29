export const lines={
 Yellow:"Kashmere Gate|Chandni Chowk|Chawri Bazar|New Delhi|Rajiv Chowk|Patel Chowk|Central Secretariat|Udyog Bhawan|Lok Kalyan Marg|Jor Bagh|Dilli Haat INA|AIIMS|Green Park|Hauz Khas|Malviya Nagar|Saket|Qutub Minar",
 Violet:"Kashmere Gate|Lal Quila|Jama Masjid|Delhi Gate|ITO|Mandi House|Janpath|Central Secretariat|Khan Market|JLN Stadium|Jangpura|Lajpat Nagar|Moolchand|Kailash Colony|Nehru Place|Kalkaji Mandir|Govind Puri|Harkesh Nagar Okhla|Jasola Apollo|Sarita Vihar|Mohan Estate|Tughlakabad",
 Blue:"Rajiv Chowk|Barakhamba Road|Mandi House|Supreme Court",
 Pink:"Dilli Haat INA|South Extension|Lajpat Nagar",
 Magenta:"Hauz Khas|Panchsheel Park|Chirag Delhi|Greater Kailash|Nehru Enclave|Kalkaji Mandir"
}
const graph={}
for(const [line,str] of Object.entries(lines)){
 const seq=str.split('|')
 seq.forEach((name,i)=>{
  graph[name]??=[]
  for(const n of [seq[i-1],seq[i+1]])if(n)graph[name].push({n,line})
 })
}
export const stations=Object.keys(graph).sort()
export function paths(start,least=false){
 const pending=[{n:start,line:'',path:[start],legs:[],minutes:0,cost:0}],seen=new Set(),results={}
 while(pending.length){
  pending.sort((a,b)=>a.cost-b.cost)
  const p=pending.shift(),key=p.n+p.line
  if(seen.has(key))continue
  seen.add(key)
  results[p.n]??=p
  for(const {line,n} of graph[p.n]){
   const change=p.line&&p.line!==line?1:0
   pending.push({line,n,path:[...p.path,n],legs:[...p.legs,line],minutes:p.minutes+3+change*5,cost:p.cost+3+change*(least?1000:5)})
  }
 }
 return results
}
export function meet(a,b){
 const x=paths(a),y=paths(b)
 return stations.map(n=>({n,a:x[n],b:y[n],score:Math.max(x[n].minutes,y[n].minutes)*2+Math.abs(x[n].minutes-y[n].minutes)})).sort((a,b)=>a.score-b.score)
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
].map(([name,station,type,desc,date],id)=>({name,station,type,desc,date,id}))
export function discover(start,filter='All',range='All'){
 const routes=paths(start)
 return places.map(p=>({...p,route:routes[p.station]})).filter(p=>(filter==='All'||(filter==='Dates'?p.date:p.type===filter))&&(range==='All'||(range==='Nearby')===(p.route.legs.length<=2))).sort((a,b)=>a.route.minutes-b.route.minutes)
}
export function itinerary(start,hours,filter){
 let left=hours*60,items=[],current=start
 while(left>=60){
 const p=discover(current,filter).find(p=>!items.some(x=>x.id===p.id))
 if(!p||left<p.route.minutes+60)break
 items.push(p);left-=p.route.minutes+60;current=p.station
 }
 return items
}
