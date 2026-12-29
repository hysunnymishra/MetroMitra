import {nearbyLink,locality,stationGuide} from './guide.mjs'
import {aquaEstimate,reducedDay,fareSource} from './fares.mjs'
import {photos,credit} from './photos.mjs'
import {exitFor,walkLink} from './exits.mjs'
import {searchStations} from './search.mjs'
import {stationLines} from './network.mjs'
import {isWalk,lines,stations,paths,meet,places,discover,itinerary} from './core.mjs'
const $=q=>document.querySelector(q),modal=$('dialog')
const icons={pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',arrow:'M3 12H21M14 5L21 12L14 19',down:'M6 9L12 15L18 9',save:'M6 3H18V21L12 17L6 21Z',Dates:'M12 21L3 12C-3 3 8 0 12 7C16 0 27 3 21 12Z',Nature:'M3 21L15 10M6 18C-2 5 14 7 21 3Q21 23 6 18',Food:'M3 5H17V13Q17 18 12 18H8Q3 18 3 13ZM17 6Q25 6 20 12H17M3 21H19',Heritage:'M2 8L12 2L22 8ZM5 11V18M12 11V18M19 11V18M2 21H22',Art:'M3 3H21V21H3ZM3 18L10 10L21 21M17 7H16',All:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',Her:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',train:'M5 18V6Q5 3 9 3H15Q19 3 19 6V18ZM5 12H19M8 18L5 22M16 18L19 22M9 15H8M16 15H15',swap:'M3 8H21L16 3M21 16H3L8 21'}
icons.Shopping='M4 7H20L21 21H3ZM8 10V6A4 4 0 0 1 16 6V10';icons.Sports='M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M2 12H22M12 2V22'
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const btn=(label,action,cls='',aria='')=>`<button class="${cls}" data-act="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`
const select=(key,values,val,label)=>values===stations?
 btn('<span>'+val+'</span>'+icon('down'),'choose:'+key,'stationTrigger',label+' · '+val+' · Search stations'):`<select aria-label="${label}" data-key="${key}">${values.map(n=>'<option '+(n===val?'selected':'')+'>'+n+'</option>').join('')}</select>`
const tabs=['Discover','Together','Metro','Plan My Day','Passport','Her'],types=['All','Dates','Nature','Heritage','Food','Art','Shopping','Sports']
let s={station:'Jor Bagh',from:'Rajiv Chowk',to:'Jor Bagh',a:'Tughlakabad',b:'Rajiv Chowk',filter:'All',range:'All',visits:'4',interest:'All',mode:'Fewest segments',pick:'',cost:'',count:'2',round:false,guardian:'',expiry:0}
s.limit=12;s.reduced=reducedDay();s.card=false
let db={routes:[],saved:[],visited:[]},timer
try{Object.assign(db,JSON.parse(localStorage.getItem('mitra1')))}catch{}
function persist(){try{localStorage.setItem('mitra1',JSON.stringify(db))}catch{notice('Storage unavailable. Changes last this session.')}}
function notice(t){$('aside').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('aside').textContent='',2600)}
const page=()=>tabs.find(x=>encodeURIComponent(x)===location.hash.slice(1))||tabs[0]
function go(name){modal.close();location.hash=name;render();scrollTo(0,0)}
const intro=(title,line)=>'<div class="eyebrow">Delhi NCR / '+page()+'</div><h1>'+title+'</h1><p>'+line+'</p>'
function gateHint(p){
 const exit=exitFor(p)
 return exit?'<span class="exitHint">'+(exit.independent?'Guide':'DMRC')+' · Gate '+exit.gate+'</span>':'<span class="exitHint unknown">Walking directions ↗</span>'
}
function gateGuide(p){
 const exit=exitFor(p)
 const heading=exit?'Gate '+exit.gate+' · '+exit.side:'Exit gate unconfirmed'
 const note=exit?(exit.independent?'Independent guide suggestion. Confirm the exit on station signs. The shortest walk and gate availability may change.':'DMRC lists this landmark. Check signs for temporary closures.'):'No confirmed operator gate for this place. Check signs or ask station staff.'
 const source=exit?'<a href="'+exit.source+'" target="_blank" rel="noopener">'+(exit.independent?'MetroYatra':'DMRC')+' · '+exit.reviewed+' ↗</a>':p.source?'<a href="'+p.source+'" target="_blank" rel="noopener">Station source ↗</a>':''
 return `<div class="exitGuide"><small>${p.station} · Metro exit</small>
 <strong>${heading}</strong><div>To ${p.name}</div><p>${note}</p>
 <div class="row wrap between"><a href="${walkLink(p)}" target="_blank" rel="noopener">Walking directions ↗</a>${source}</div></div>`
}
function photo(p,large=false){
 const pic=p.id<13?photos[p.id]:null
 if(!pic)return large?'':'<span class="tile '+p.type+'">'+icon(p.type)+'</span>'
 return '<img loading="lazy" class="'+(large?'placePhoto':'')+'" alt="'+pic.alt+'" src="'+pic.src+'">'+(large?'<div class="photoCredit">'+credit(p.id)+'</div>':'')
}
function cards(list){
 return '<div class="grid">'+list.map(p=>{
  const saved=db.saved.includes(p.id)
  const distance=p.route?.legs.length
  const stop=p.station+(distance?' · '+distance+(distance===1?' segment':' segments'):'')
  return '<article class="'+(p.id<13?'picture':'compact')+'">'+
   btn(photo(p)+'<small>'+p.type+' · '+locality(p.station)+'</small><h3>'+p.name+'</h3><div class="sub">'+icon('train')+' '+stop+'</div>'+gateHint(p),'place:'+p.id,'card')+
   btn(icon('save'),'saved:'+p.id,'save '+(saved?'saved':''),(saved?'Unsave ':'Save ')+p.name)+'</article>'
 }).join('')+'</div>'
}
function home(){
 const range=['All distances','At station','Nearby','Farther']
 const list=discover(s.station,s.filter,s.range==='At station'?'All':s.range)
 const here=list.filter(p=>!p.route.legs.length)
 const other=s.range==='At station'?[]:list.filter(p=>p.route.legs.length)
 const guideURL=stationGuide(s.station)
 const links=['Attractions','Parks','Cafés','Markets','Museums'].map(kind=>'<a target="_blank" rel="noopener" href="'+nearbyLink(s.station,kind)+'">'+kind+' ↗</a>').join('')
 return `<div class="hero"><section>
 <div class="eyebrow">Delhi NCR · Metro guide</div><h1>Explore Delhi NCR<br><i>by metro.</i></h1>
 <p>Find a place to visit and the exit to take.</p>
 <div class="field">${icon('pin')}${btn('Search stations or places…','choose','','Search stations and places')}${btn(icon('arrow'),'choose:guide','primary','Open search')}</div>
 <div class="shortcuts">${btn(icon('Dates')+'Date spots','quick:Dates')}${btn(icon('train')+'Plan route','nav:Metro')}${btn(icon('Nature')+'Parks','quick:Nature')}</div></section></div>
 <section class="content" id="guide"><div class="row between heading"><div><div class="eyebrow">${locality(s.station)} · Station guide</div>
 <h2>Explore from ${s.station}</h2><div class="lineInfo">${lineInfo(s.station)}${guideURL?'<a href="'+guideURL+'" target="_blank" rel="noopener">Station details · MetroYatra ↗</a>':''}</div></div>
 <div class="row wrap tools">${btn('Change station '+icon('down'),'choose:guide')}${select('range',range,s.range==='All'?range[0]:s.range,'Distance')}</div></div>
 <div class="filters">${types.map((t,i)=>btn(icon(t)+['All places','Date spots','Nature','Heritage','Food & cafés','Art','Shopping','Sports'][i],'filter:'+t,t===s.filter?'active':'')).join('')}</div>
 ${s.range==='Farther'?'':here.length?cards(here):'<p>No matching places listed at this station yet. Explore the area on Google Maps or see stops farther along the network.</p>'}
 <div class="local"><b>${icon('pin')} Around ${s.station} on Google Maps</b><div>${links}</div></div>
 ${s.range==='At station'?'':'<h2>Beyond this station</h2><p class="sub">Nearby includes up to two metro stops or walking transfers. Final walks are separate. Gate suggestions are directional, not live.</p>'+(other.length?cards(other.slice(0,s.limit)):'<p>No matches at this distance.</p>')}
 ${other.length>s.limit?btn('Show more places '+icon('down'),'more','expand'):''}</section>`
}
const colors={Yellow:'#bf8600',Violet:'#854da3',Blue:'#2676b9',Pink:'#cc6a90',Magenta:'#bd3382',Red:'#c73834',Grey:'#646b71',Green:'#338342','Airport Express':'#dc6415','Rapid Metro':'#173d77',Aqua:'#008c92'}
const lineColor=l=>colors[l.split(' · ')[0]]||'#65736c'
const lineInfo=n=>stationLines[n].map(l=>'<span><i style="background:'+lineColor(l)+'"></i>'+l+'</span>').join('')
let choosing
function picker(key='guide'){
 choosing=key
 const labels={guide:'Explore from',from:'From',to:'To',a:'Person A',b:'Person B',station:'Start'}
 modal.innerHTML=closeBar(labels[key]+' · Delhi NCR')+
  `<div class="find"><input type="search" autocomplete="off" autofocus placeholder="${key==='guide'?'Search stations or places':'Try Rajiv, Sec 52, HUDA or MG'}" aria-label="Search stations" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="options" maxlength="80"></div>`+
  '<div id="matches" class="sub" aria-live="polite"></div><div id="options" role="listbox" aria-label="Matching stations"></div>'
 const input=$('dialog input'),list=$('#options')
 modal.scrollTop=0
 let matches=[],current=0
 function focusRow(index){
   list.children[current]?.setAttribute('aria-selected','false')
   current=index
   const row=list.children[current]
   if(!row){input.removeAttribute('aria-activedescendant');return}
   row.setAttribute('aria-selected','true')
   input.setAttribute('aria-activedescendant',row.id)
   row.scrollIntoView({block:'nearest'})
 }
 function update(){
   matches=searchStations(input.value)
   list.innerHTML=matches.map((n,i)=>'<button type="button" role="option" tabindex="-1" aria-selected="false" id="result-'+i+'" class="option" data-act="chooseStation:'+n+'"><span>'+n+'<span class="lineInfo">'+lineInfo(n)+'</span></span>'+icon('arrow')+'</button>').join('')
   const query=input.value.trim().toLowerCase()
   const normalize=t=>t.toLowerCase().replace(/[^a-z0-9]/g,'')
   const word=normalize(query)
   const results=key==='guide'&&word?places.filter(p=>normalize(p.name).includes(word)):[]
   if(results.length===1&&matches.length===1&&normalize(matches[0])!==word&&normalize(results[0].name).endsWith(word)&&word.length>=5){
    matches=[]
    list.innerHTML=''
   }
   if(results.length){
     list.innerHTML+=results.map((p,i)=>'<button class="option" role="option" tabindex="-1" id="result-'+(matches.length+i)+'" data-act="place:'+p.id+'"><span>'+p.name+'<span class="lineInfo">'+p.station+' · '+locality(p.station)+'</span></span>'+icon('pin')+'</button>').join('')
     matches=matches.concat(results)
   }
   $('#matches').textContent=results.length?matches.length+' results':matches.length?matches.length+' station'+(matches.length===1?'':'s')+' · Delhi NCR':'No station found. Try a shorter name or sector number.'
   list.scrollTop=0
   focusRow(0)
 }
 input.oninput=update
 input.onkeydown=e=>{
   if(!matches.length||e.isComposing)return
   if(e.key==='Enter'){e.preventDefault();list.children[current].click()}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault()
     focusRow((current+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length)
   }
 }
 modal.showModal()
 update()
 input.focus()
}
function changeStation(key,name){
 if(!stations.includes(name))return
 s[key]=name
 if(key==='a'||key==='b')s.pick=''
 if(key==='to')delete s.destinationId
 if(key==='from'||key==='to')s.cost=''
 render()
}
const closeBar=t=>'<div class="row between"><h3>'+t+'</h3>'+btn('✕','close','text','Close')+'</div>'
function detail(id){
 const p=discover(s.station).find(x=>x.id===id)
 modal.scrollTop=0
 modal.innerHTML=closeBar(p.name)+photo(p,true)+`<small>${p.type} · ${p.station}</small><p>${p.desc}</p>${gateGuide(p)}<div class="row wrap">${btn('Metro route','route:'+p.id,'primary')}<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+', '+locality(p.station)+', India')}">Open map ↗</a></div><p class="sub">Suggested station only. Check the final walk, hours and entry fees before leaving.</p><div class="row wrap">${['saved','visited'].map((k,i)=>btn(db[k].includes(id)?['Unsave','Remove stamp'][i]:['Save place','Mark visited'][i],k+':'+id)).join('')}</div>`
 if(!modal.open)modal.showModal();else $('dialog button')?.focus?.()
}
function trip(r){
 const restriction=[r.n,r.path[0]].includes('Shankar Vihar')?'<p>Shankar Vihar is in a restricted area. Confirm entry and exit permission before travelling.</p>':''
 if(!r.legs.length)return restriction+'<p>Already at '+r.n+'. Check the final walk on a map.</p>'
 const legs=[]
 r.legs.forEach((l,i)=>{if(r.legs[i-1]!==l)legs.push({l,start:i});legs.at(-1).end=i+1})
 const summary=[r.stops+' rail stop'+(r.stops===1?'':'s'),r.changes+' train change'+(r.changes===1?'':'s')]
 if(r.legs.some(isWalk))summary.push('Walking transfer')
 if(r.legs.every(isWalk))return '<div class="leg walk"><b>Walk · '+r.legs[0]+'</b><br>'+r.path[0]+' → '+r.n+'</div>'
 return restriction+'<h3>'+summary.join(' · ')+'</h3>'+legs.map(({l,start,end})=>{
   const from=r.path[start],to=r.path[end]
   if(isWalk(l))return '<div class="leg walk"><b>Walk · '+l+'</b><br>'+from+' → '+to+'<br>Exit and follow connecting signs. Check ticket requirements before entering.</div>'
   const name=l.split(' · ')[0]
   const extra=name==='Aqua'?'Check the stopping pattern before boarding.':
    name==='Green'&&r.path.slice(start,end+1).includes('Ashok Park Main')?'Check the train destination at Ashok Park Main. Some services terminate at Mundka.':
    name==='Blue'&&r.path.slice(start,end+1).includes('Yamuna Bank')?'Check the branch shown on the train.':
    r.path.slice(start,end+1).includes('Madhuban Chowk')&&r.changes?'Check the interchange walking route at Madhuban Chowk.':''
   return `<div class="leg" style="border-color:${lineColor(l)}"><b>${start&&!isWalk(r.legs[start-1])?'Change to ':''}${l}</b> · ${from} → ${to}
    <div class="sub">Next stop · ${r.path[start+1]}</div>
    <details><summary>Show ${end-start} stop${end-start===1?'':'s'}</summary>${r.path.slice(start+1,end+1).join(' → ')}</details>
    ${extra?'<div class="sub">'+extra+'</div>':''}</div>`
 }).join('')
}
const pair=(x,y)=>'<div class="form"><label>'+(x==='a'?'Person A':'From')+select(x,stations,s[x],x==='a'?'Person A':'From')+'</label>'+btn(icon('swap'),'swap:'+x,'','Swap stations')+'<label>'+(x==='a'?'Person B':'To')+select(y,stations,s[y],x==='a'?'Person B':'To')+'</label></div>'
const demo='A segment is one metro stop or walking link. Static routes only. Check live service, branch destinations and fares with the operator.'
function estimate(){
 return aquaEstimate(paths(s.from,s.mode==='Fewest changes')[s.to].legs,s.reduced,s.card)
}
function budget(){
 const q=estimate()
 const auto=q?`<h3>Aqua Line · ₹${q.price} per person</h3>
 <p>${q.stops} stops · ${q.partial?'Aqua portion only. Add the remaining fares below.':'One-way estimate.'} <a href="${fareSource}" target="_blank" rel="noopener">NMRC fare table ↗</a></p>
 <div class="filters">${btn('Mon–Sat','day:normal',!s.reduced?'active':'')}${btn('Sun & national holidays','day:holiday',s.reduced?'active':'')}</div>
 <label><span><input type="checkbox" id="card" ${s.card?'checked':''}> NMRC Smart Card (10% off)</span></label>
 <p>Day defaults to today in India. Holiday fares apply on 26 Jan, 15 Aug and 2 Oct. Rates checked 29 Dec 2026.</p>`:''
 const manual=q&&!q.partial?'':`<p>Check the operator’s fare before entering it. <a href="https://delhimetrorail.com/" target="_blank" rel="noopener">DMRC ↗</a></p><label>${q?'Other lines only':'One-way fare'} per person (₹)<input type="number" min="0.01" step=".01" id="cost" value="${s.cost}" placeholder="Enter fare"></label>`
 return `<div class="panel"><h3>Fare & group budget</h3>${auto}${manual}<div class="row wrap"><label>Travellers<input id="count" type="number" min="1" max="100" value="${s.count}"></label><label><span><input id="round" type="checkbox" ${s.round?'checked':''}> Round trip at same rate</span></label></div><h3 id="total" aria-live="polite"></h3></div>`
}
function calculate(){
 const q=estimate(),manual=!q||q.partial,n=Number(s.count)
 const total=((q?.price||0)+(manual?Number(s.cost):0))*(s.round?2:1)
 $('#total').textContent=manual&&!s.cost?'Enter '+(q?'remaining ':'')+'fare to see total':(manual&&!$('#cost').validity.valid)||!Number.isInteger(n)||n<1||n>100?'Check fare and number of travellers':'₹'+(total*n).toFixed(2)+' total · ₹'+total.toFixed(2)+' each'
}
const routeKey=()=>[s.from,s.to,s.mode]
const matches=r=>routeKey().every((x,i)=>x===r[i])
const validRoute=r=>Array.isArray(r)&&stations.includes(r[0])&&stations.includes(r[1])&&['Fewest changes','Fewest segments'].includes(r[2])
db.routes=Array.isArray(db.routes)?db.routes.filter(validRoute):[]
function restore([from,to,mode]){
 Object.assign(s,{from,to,mode,cost:'',destinationId:undefined})
}
function openLink(){
 if(!location.hash.startsWith('#Metro?'))return
 const params=new URLSearchParams(location.hash.slice(7))
 const r=['from','to','mode'].map(k=>params.get(k))
 history.replaceState(null,'','#Metro')
 if(validRoute(r))restore(r)
 else notice('Invalid journey link. Choose stations below.')
}
async function sendRoute(){
 const url=location.origin+location.pathname+'#Metro?'+new URLSearchParams({from:s.from,to:s.to,mode:s.mode})
 try{
  if(navigator.share)return await navigator.share({title:'MetroMitra',text:s.from+' → '+s.to,url})
 }catch(err){if(err.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);notice('Route link copied')}
 catch{prompt('Copy this journey link',url)}
}
function routeTools(){
 const saved=db.routes.some(matches)
 return '<div class="filters">'+btn(saved?'Remove saved route':'Save route','bookmark',saved?'active':'')+btn('Share route','sendRoute')+'</div>'+
 (db.routes.length?'<details><summary>Saved on this browser ('+db.routes.length+')</summary>'+db.routes.map(([a,b,m],i)=>btn(a+' → '+b+' · '+m,'reopen:'+i,'text')).join('')+'</details>':'')
}
function metro(){
 const place=places[s.destinationId]
 const exit=(place?.station===s.to||place?.alternate===s.to)?gateGuide({...place,station:s.to}):''
 const path=paths(s.from,s.mode!=='Fewest segments')[s.to]
 return intro('Plan a journey',demo)+pair('from','to')+'<div class="filters">'+['Fewest segments','Fewest changes'].map(t=>btn(t,'mode:'+t,s.mode===t?'active':'')).join('')+'</div><div class="panel">'+trip(path)+exit+routeTools()+btn('Explore '+s.to,'guide:'+s.to,'primary')+'</div>'+(path.stops?budget():'')+'<details class="panel"><summary>Explore the network by line</summary>'+Object.entries(lines).map(([l,seq])=>'<div class="leg" style="border-color:'+lineColor(l)+'"><b>'+l+'</b><br>'+[...new Set(seq.split('|'))].map(n=>btn(n,'to:'+n,'text').replace('class="text"','style="display:inline;padding:5px" class="text"')).join(' · ')+'</div>').join('')+'</details>'
}
function together(){
 const choices=meet(s.a,s.b).slice(0,4),best=choices.find(x=>x.n===s.pick)||choices[0]
 return intro('Meet in the middle','Balance both journeys by counting metro stops and walking links. The two numbers show segments for A and B.')+pair('a','b')+'<div class="filters">'+choices.map(c=>btn(c.n+' · '+c.a.legs.length+' / '+c.b.legs.length+' segments','pick:'+c.n,c===best?'active':'')).join('')+'</div><div class="panel"><h2>'+best.n+'</h2>'+['a','b'].map(k=>'<b>From '+s[k]+'</b>'+trip(best[k])).join('')+btn('Find date spots','dates:'+best.n,'primary')+'</div><p>'+demo+'</p>'+split()
}
function split(){return '<div class="panel"><h3>Split a shared expense</h3><div class="row wrap"><label>Total ₹<input type="number" id="expense" min="0" step=".01" placeholder="Enter amount"></label><label>People<input type="number" min="2" max="100" value="2" id="people"></label></div><h3 id="share"></h3></div>'}
function day(){
 const items=itinerary(s.station,+s.visits,s.interest)
 return intro('Plan my day','Choose how many places to visit. Each step starts at the previous guide station. Budget separately for travel and walking.')+'<div class="row wrap"><label>Start'+select('station',stations,s.station,'Start')+'</label><label>Places'+select('visits',['2','3','4','5','6','8'],s.visits,'Places')+'</label><label>Interest'+select('interest',types,s.interest,'Interest')+'</label></div>'+items.map((p,i)=>'<div class="panel"><small>Stop 0'+(i+1)+' · '+p.station+'</small><h2>'+p.name+'</h2>'+trip(p.route)+gateGuide(p)+btn('View place','place:'+p.id)+'</div>').join('')+(items.length?'':'<p>Try another interest.</p>')
}
function passport(){
 return intro('My passport','Your collection stays in this browser.')+'<h2>Travel stamps · '+db.visited.length+'</h2>'+(db.visited.map(i=>btn(places[i].name,'place:'+i,'stamp')).join(' ')||'<p>Open a place and mark it visited to collect your first stamp.</p>')+'<h2>Saved places</h2>'+(db.saved.length?cards(db.saved.map(i=>places[i])):btn('Explore Delhi','nav:Discover','primary'))
}
function her(){
 return intro('MetroMitra Her','Delhi assistance only. Local numbers may differ in Noida and Gurugram. Call opens your device’s calling app where supported. Otherwise copy the number to your phone.')+[['Emergency','112'],['Women’s helpline','1091'],['Delhi Metro · charges apply','155370'],['CISF Metro security','155655']].map(([t,n])=>`<div class="row contact"><div>${t}<br><strong>${n}</strong></div>${btn('Copy','copy:'+n)}<a class="btn" href="tel:${n}" aria-label="Call ${n}">Call</a></div>`).join('')+'<p>Sources · <a href="https://112.gov.in/">112 India</a> · <a href="https://traffic.delhipolice.gov.in/en/helpline-number">Delhi Police</a> · <a href="https://delhimetrorail.com/emergency-helpline-numbers">DMRC</a></p><div class="panel"><h3>Journey Guardian</h3><p>Local check-in demo only. No tracking, notifications or contact sharing.</p>'+(s.guardian==='Active'?s.snapshot+'<p>Demo expires at '+new Date(s.expiry).toLocaleTimeString()+'</p><div class="row wrap">'+btn('Confirm arrival','guard:Arrived','primary')+btn('Revoke','guard:Revoked')+'</div>':'<p>'+s.guardian+'</p>'+pair('from','to')+'<br>'+btn('Start 60-minute demo','guard:Active','primary'))+'</div>'
}
function render(){
 const name=page()
 $('header').innerHTML=btn('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#164b3d"/><path d="M8 29V11L20 24L32 11V29" stroke="#fff6de" fill="none" stroke-width="3"/><circle cx="20" cy="24" r="3.5" fill="#ff975d"/></svg>MetroMitra','nav:Discover','brand')+'<button class="menu" aria-controls="navigation" aria-expanded="false" data-act="menu">Menu '+icon('down')+'</button><nav id="navigation">'+tabs.map(t=>btn((t==='Her'?icon(t):'')+t,'nav:'+t,name===t?'active':'')).join('')+'</nav><div class="tag">'+icon('pin')+' Delhi NCR</div>'
 $('main').innerHTML=name==='Discover'?home():'<section class="content narrow">'+[home,together,metro,day,passport,her][tabs.indexOf(name)]()+'</section>'
 if(name==='Metro'&&s.from!==s.to&&paths(s.from,s.mode==='Fewest changes')[s.to].stops)calculate()
}
const coffeeImage=$('.coffee img')
if(coffeeImage?.getAttribute?.('src')?.startsWith('https://')){
  const fallback=()=>{coffeeImage.src='coffee-yellow.png'}
  if(coffeeImage.complete && !coffeeImage.naturalWidth)fallback()
  else coffeeImage.addEventListener('error',fallback,{once:true})
}
const gallery=$('#photoList')
gallery.innerHTML=photos.map((p,i)=>'<li>'+p.alt+'<br>'+credit(i)+'</li>').join('')
document.onclick=async e=>{
 if(e.target.id==='sourceLink'){
   e.preventDefault()
   $('#sources').scrollIntoView({behavior:'smooth'})
   return
 }
 const act=e.target.closest('button')?.dataset.act
 if(!act)return
 const [k,v]=act.split(':')
 if(k==='menu'){
  const button=$('.menu')
  button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')==='true'?'false':'true')
  return
 }
 if(k==='sendRoute')return sendRoute()
 if(k==='bookmark'){
  const i=db.routes.findIndex(matches)
  if(i<0)db.routes.unshift(routeKey());else db.routes.splice(i,1)
  persist();return render()
 }
 if(k==='reopen'){restore(db.routes[+v]);render();return scrollTo(0,0)}
 if(k==='day'){s.reduced=v==='holiday';return render()}
 if(k==='quick'){s.filter=v;s.range='All';render();return $('#guide').scrollIntoView()}
 if(k==='nav')return go(v)
 if(k==='choose')return picker(v)
 if(k==='chooseStation'){
   modal.close()
   if(choosing==='guide'){
     s.filter='All';s.range='All';changeStation('station',v)
     return $('#guide').scrollIntoView({behavior:'smooth'})
   }
   changeStation(choosing,v)
   document.querySelector('[data-act="choose:'+choosing+'"]')?.focus?.({preventScroll:true})
   return
 }
 if(k==='close')return modal.close()
 if(k==='more'){const y=window.scrollY;s.limit+=12;render();scrollTo(0,y);return}
 if(k==='place')return detail(+v)
 if(k==='saved'||k==='visited'){
 const list=db[k],idx=list.indexOf(+v)
 if(idx<0)list.push(+v);else list.splice(idx,1)
 persist();if(modal.open)detail(+v);else notice(idx<0?'Saved to Passport':'Removed from Passport')
 }else if(['station','guide','dates','explore'].includes(k)){
 if(v){s.station=v;s.filter=k==='dates'?'Dates':'All';s.range='All'}
 if(page()!=='Discover')history.pushState(null,'','#Discover')
 modal.close();render();return $('#guide').scrollIntoView({behavior:'smooth'})
 }else if(k==='route'){s.destinationId=+v;s.from=s.station;s.to=discover(s.station).find(p=>p.id===s.destinationId).station;s.cost='';return go('Metro')}
 else if(k==='swap'){if(v==='from'){delete s.destinationId;s.cost=''};let y=v==='a'?'b':'to';[s[v],s[y]]=[s[y],s[v]];s.pick=''}
 else if(k==='copy'){try{await navigator.clipboard.writeText(v);e.target.textContent='Copied'}catch{prompt('Copy this number',v)}return}
 else if(k==='guard'){s.guardian=v;s.snapshot=s.from+' → '+s.to;s.expiry=Date.now()+3600000}
 else {if(k==='mode')s.cost='';s[k]=v;if(k==='to'){delete s.destinationId;s.cost='';scrollTo(0,0)}}
 render()
}
document.onchange=e=>{
 const k=e.target.dataset.key;if(!k)return
 if(['from','to','a','b','station'].includes(k))return changeStation(k,e.target.value)
 s[k]=e.target.value==='All distances'?'All':e.target.value
 render()
}
document.oninput=e=>{
 const k=e.target.id
 if(k==='card'){s.card=e.target.checked;return render()}
 if(['cost','count','round'].includes(k)){s[k]=k==='round'?e.target.checked:e.target.value;calculate()}
 if(['expense','people'].includes(k)){
 const a=$('#expense'),n=$('#people')
 $('#share').textContent=a.value&&n.value&&a.validity.valid&&n.validity.valid?'₹'+(a.value/n.value).toFixed(2)+' each (approx.)':'Enter an amount and 2–100 people'
 }
}
setInterval(()=>{if(s.guardian==='Active'&&Date.now()>=s.expiry){s.guardian='Expired';if(page()==='Her')render()}},1000)
openLink()
window.onhashchange=()=>{openLink();modal.close();render();scrollTo(0,0)}
render()
