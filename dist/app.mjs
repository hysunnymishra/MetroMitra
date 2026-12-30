import {interestFor,interests} from './interests.mjs'
import {cardImage,covers} from './imagery.mjs'
import {normalizePlace,matchesPlace} from './catalog.mjs'
import {readPassport,storageKey,validRoute,validPlace,modes as preferences} from './passport.mjs'
import {cities,searchTrips} from './getaways.mjs'
import {sourceURL,groups,attractions,findSights} from './tourism.mjs'
import {catalog,byId,fromStation,matchesTheme,themes,allowance,schedule} from './catalog.mjs'
import {mapLink} from './pins.mjs'
import {quests,seal,progress} from './journal.mjs'
import {locality} from './guide.mjs'
import {aquaEstimate,reducedDay,fareSource} from './fares.mjs'
import {photos,credit} from './photos.mjs'
import {exitFor,walkLink} from './exits.mjs'
import {searchStations} from './search.mjs'
import {stationLines} from './network.mjs'
import {isWalk,lines,stations,paths} from './core.mjs'
const $=q=>document.querySelector(q),modal=$('dialog')
const icons={pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',arrow:'M3 12H21M14 5L21 12L14 19',down:'M6 9L12 15L18 9',save:'M6 3H18V21L12 17L6 21Z',Dates:'M12 21L3 12C-3 3 8 0 12 7C16 0 27 3 21 12Z',Nature:'M3 21L15 10M6 18C-2 5 14 7 21 3Q21 23 6 18',Food:'M3 5H17V13Q17 18 12 18H8Q3 18 3 13ZM17 6Q25 6 20 12H17M3 21H19',Heritage:'M2 8L12 2L22 8ZM5 11V18M12 11V18M19 11V18M2 21H22',Art:'M3 3H21V21H3ZM3 18L10 10L21 21M17 7H16',All:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',Her:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',train:'M5 18V6Q5 3 9 3H15Q19 3 19 6V18ZM5 12H19M8 18L5 22M16 18L19 22M9 15H8M16 15H15',swap:'M3 8H21L16 3M21 16H3L8 21'}
icons.Shopping='M4 7H20L21 21H3ZM8 10V6A4 4 0 0 1 16 6V10';icons.Sports='M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M2 12H22M12 2V22'
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const btn=(label,action,cls='',aria='')=>`<button type="button" class="${cls}" data-act="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`
const select=(key,values,val,label)=>values===stations?
 btn('<span>'+val+'</span>'+icon('down'),'choose:'+key,'stationTrigger',label+' · '+val+' · Search stations'):`<select aria-label="${label}" data-key="${key}">${values.map(n=>'<option '+(n===val?'selected':'')+'>'+n+'</option>').join('')}</select>`
const tabs=['Discover','Together','Metro','Plan My Day','Passport','Her'],types=['All','Dates','Nature','Heritage','Food','Art','Shopping','Sports']
let s={station:'Jor Bagh',from:'Rajiv Chowk',to:'Jor Bagh',a:'Tughlakabad',b:'Rajiv Chowk',filter:'All',range:'All',visits:'4',interest:'All',mode:'Fewest segments',pick:'',cost:'',count:'2',round:false}
s.friends=[];s.questLimit=3;s.hours='6';s.limit=6;s.reduced=reducedDay();s.card=false
let db=readPassport(null),timer,storageWarning=false
try{db=readPassport(localStorage.getItem(storageKey))}catch{storageWarning=true}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(db));storageWarning=false}
 catch{storageWarning=true;notice('Storage unavailable. Changes last this session.')}
}
function clearPassport(){
 try{localStorage.removeItem(storageKey);storageWarning=false}
 catch{
   db=readPassport(null)
   modal.close();render()
   notice('Session cleared. Clear site data in browser settings to remove any older saves.')
   return
 }
 db=readPassport(null)
 modal.close()
 render()
 notice('Passport cleared on this device.')
}
function notice(t){$('aside').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('aside').textContent='',2600)}
function page(){
 if(interestFor(location.hash)||['#Delhi','#New'].includes(location.hash))return 'Getaways'
 if(location.hash.startsWith('#Together?'))return 'Together'
 if(location.hash.startsWith('#Metro?'))return 'Metro'
 return [...tabs,'Getaways','Tourism'].find(x=>encodeURIComponent(x)===location.hash.slice(1))||tabs[0]
}
function go(name){
 modal.close()
 if(location.hash==='#'+encodeURIComponent(name)){render();scrollTo(0,0);return}
 history.pushState(null,'','#'+encodeURIComponent(name))
 render()
 scrollTo(0,0)
 $('main').focus?.({preventScroll:true})
}

function gateGuide(p){
 const exit=exitFor(p)
 const heading=exit?'Gate '+exit.gate+' · '+exit.side:'Exit gate unconfirmed'
 const note=exit?.estimated?'Closest of the mapped gates by straight-line distance. Check station signs and pedestrian access before exiting.':exit?(exit.independent?'Independent guide suggestion. Confirm the exit on station signs. The shortest walk and gate availability may change.':'DMRC lists this landmark. Check signs for temporary closures.'):'No confirmed operator gate for this place. Check signs or ask station staff.'
 const link=walkLink(p)
 return `<div class="exitGuide"><small>${p.station} · Metro exit</small>
 <strong>${heading}</strong><div>To ${p.name}</div><p>${note}</p>
 <div class="row wrap between">${link?'<a href="'+link+'" target="_blank" rel="noopener noreferrer">Walking directions ↗</a>':'Pin pending review'}</div></div>`
}
const photoCredit=id=>'<div class="photoCredit">'+credit(id)+'</div>'
function photo(p,large=false){
 const {id,context}=cardImage(p)
 const alt=context?.startsWith("Example")?context:[context,photos[id].alt].filter(Boolean).join(" · ")
 return '<img loading="lazy" decoding="async" class="'+(large?'placePhoto':'')+'" alt="'+alt+'" src="'+photos[id].src+'">'+
  '<div class="photoCredit">'+(context?'<strong>'+context+'</strong> · ':'')+credit(id)+'</div>'
}
function mapAction(p){
 const link=mapLink(p.id)
 return link?'<a href="'+link+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+p.name+' area in Google Maps">Map ↗</a>':'<small>Pin pending review</small>'
}
function addAction(p){
 const added=db.picks.includes(p.id)
 return btn(added?'✓ In my day':'+ Add to day','add:'+p.id,'text',(added?'Remove from day · ':'Add to day · ')+p.name)
}
function cards(list){
 return '<div class="grid curated">'+list.map(p=>{
  const saved=db.saved.includes(p.id)
  return '<article class="picture">'+photo(p)+
   btn('<small>'+p.category+' · '+p.area+', '+p.city+'</small><h3>'+p.name+'</h3><div class="sub">'+icon('train')+' '+p.station+(p.transfer?' · Plan an onward ride':'')+'</div><span class="blurb">'+p.desc+'</span>','place:'+p.id,'card')+
   btn(icon('save'),'saved:'+p.id,'save '+(saved?'saved':''),(saved?'Unsave ':'Save ')+p.name)+
   '<div class="row between cardActions">'+mapAction(p)+addAction(p)+'</div></article>'
 }).join('')+'</div>'
}
const venue=id=>byId.get(id)
function banner(title,line){
 const id=({'Together':0,'Metro':13,'Plan My Day':9,'Passport':4,'Tourism':9})[page()]
 return `<div class="lead" style="--cover:url(${photos[id].src})"><div class="eyebrow">Delhi NCR · ${page()}</div><h1>${title}</h1><p>${line}</p></div>${photoCredit(id)}`
}
const tripFilters={query:'',city:'All',line:'All',theme:'All',category:'All',limit:6}
function tripResults(){
 const {city,line,theme,category,query,limit}=tripFilters
 const group=interestFor(location.hash)
 const word=normalizePlace(query)
 const photos=new Set(searchTrips(query).map(p=>p.photo))
 const stationHits=new Set(query.trim()?searchStations(query):[])
 const list=catalog.filter(p=>(!group||group.categories.includes(p.category))&&(location.hash!=='#New'||p.id>=1000)&&(city==='All'||city===p.city)&&(line==='All'||p.lines.includes(line))&&
  (category==='All'||p.category===category)&&matchesTheme(p,theme)&&
  (photos.has(p.photo)||matchesPlace(p,word)||
  stationHits.has(p.station))).sort((a,b)=>Number(normalizePlace(b.name)===word)-Number(normalizePlace(a.name)===word))
 return '<p role="status">'+(list.length?list.length+(list.length===1?' place':' places')+' · Grouped by station':'No matches. Try another line or clear filters.')+'</p>'+
  [...new Set(list.slice(0,limit).map(p=>p.station))].map(n=>'<div class="tripStation" data-count="'+list.slice(0,limit).filter(p=>p.station===n).length+'"><div class="row wrap between"><div><h2>'+n+'</h2><div class="lineInfo">'+lineInfo(n)+'</div></div>'+btn('Plan route','tourRoute:'+n)+'</div>'+cards(list.slice(0,limit).filter(p=>p.station===n))+'</div>').join('')+
  (list.length>limit?btn('More places','moreTrips','expand'):'')
}
function trips(){
 const group=interestFor(location.hash)
 const categories=group?group.categories:catalog.map(p=>p.category)
 const field=(key,label,values)=>'<label>'+label+select('browse-'+key,values,tripFilters[key],label)+'</label>'
 return '<div class="cityGuide">'+(group?'<a class="backInterests" href="#Interests">← All interests</a><h1>'+group.label+'</h1>':'<h1>Places by station</h1>')+'<p class="sub">Search by name, area or station. Stations are suggested connections. Check entry and hours before leaving.</p><input id="tripQuery" type="search" placeholder="Search stations or places" aria-label="Search stations or places" maxlength="80">'+
 '<div class="fields">'+field('city','City',['All',...cities])+field('line','Metro line',['All',...new Set(catalog.flatMap(p=>p.lines).sort())])+field('category','Category',['All',...new Set([...categories].sort())])+field('theme','Experience',themes)+
 (group?'':location.hash==='#New'?'<a class="latest" href="#Getaways">New places only ×</a>':'<a class="latest" href="#New">New places</a>')+btn('Clear filters','resetTrips','text')+(db.picks.length?btn('My day ('+db.picks.length+')','nav:Plan My Day','primary'):'')+'</div><div id="tripResults">'+tripResults()+'</div></div>'
}
function tourismLink(station){
 const count=groups.find(g=>g.station===station)?.sights.length
 return '<div class="row wrap tripLinks">'+btn(count?'Delhi Tourism ('+count+') →':'Delhi Tourism →','tour:'+(count?station:''),'tourLink')+btn('Places by station →','openTrips','tourLink')+'</div>'
}

const tourAliases={'Bangla Sahib Gurudwara':121,'Shankar’s International Dolls Museum':116,'National Zoological Park':113,'Qutub Minar':11,'Lodhi Garden':0,'Chhatarpur Temple':109,'Crafts Museum':69,'Akshardham Temple':71,'Janpath':50}
const tourPlace=h=>venue(tourAliases[h.name])||catalog.find(p=>p.name.replaceAll('’',"'")===h.name.replaceAll('’',"'"))
function tourList(query){
 const results=findSights(query)
 const sections=groups.map(({station,sourceName})=>{
   const sights=results.filter(p=>p.station===station)
   if(!sights.length)return ''
   const alias=sourceName===station?'':' · Listed as '+sourceName
   return `<details class="tourGroup" ${query.trim()?'open':''}>
     <summary>${station} <small>· ${sights.length}</small></summary>
     <div class="lineInfo">${lineInfo(station)}${alias}</div>
     <div class="row wrap">${btn('Route to station','tourRoute:'+station,'primary')}${btn('Station guide','guide:'+station)}</div>
     <ul>${sights.map(p=>{
        const pick=tourPlace(p)
        return `<li><div>${p.name}${pick?' '+btn('View guide','place:'+pick.id,'text'):''}</div>
          ${pick?mapAction(pick):"<small>Awaiting review</small>"}</li>`
     }).join('')}</ul>
   </details>`
 }).join('')
 return '<p role="status">'+(results.length?results.length+' '+(results.length===1?'sight':'sights')+' · Select a station to see places':'No results. Try a shorter name or clear the search.')+'</p>'+sections
}

let tourQuery=''
function tourism(){
 return banner('Delhi by metro',groups.length+' stations · '+attractions.length+' sights')+
 `<div class="tour">
 <p>Station suggestions from <a href="${sourceURL}" target="_blank" rel="noopener noreferrer">Delhi Tourism ↗</a>. A closer stop may exist. Check the onward journey and visitor access before you leave.</p>
 <div class="row wrap">${btn('← Discover','nav:Discover')}${btn('Places by station','openTrips')}<a href="https://www.delhitourism.gov.in/transport/metro_rail.html" target="_blank" rel="noopener noreferrer">Metro information ↗</a></div>
 <div class="row tourSearch"><input type="search" aria-label="Search the Delhi Tourism itinerary" placeholder="Station or sight" maxlength="80" id="tourSearch">${btn('Show all','tourClear')}</div>
 <div id="tourResults">${tourList(tourQuery)}</div></div>`
}

function browseInterests(){
 return `<section class="interests" aria-labelledby="interestTitle">
 <div class="row between"><h2 id="interestTitle">Explore by interest</h2><a href="#Getaways">All ${catalog.length} ${icon('arrow')}</a></div>
 <div class="interestGrid">${interests.map(({key,label,categories})=>{
  const total=catalog.filter(p=>categories.includes(p.category)).length
  return `<a class="interest" href="#Explore/${key}">
   <img alt="" loading="lazy" decoding="async" src="${photos[covers[key]].src}">
   <span>${label}<small>${total} places</small></span></a>`
 }).join('')}</div>
 <details><summary>Photo credits</summary>${interests.map(g=>'<div>'+g.label+' · '+credit(covers[g.key])+'</div>').join('')}</details>
 </section>`
}
function home(){
 const range=['All distances','At station','Nearby','Farther']
 const list=fromStation(s.station,s.filter,s.range)
 const here=list.filter(p=>!p.route.legs.length)
 const other=s.range==='At station'?[]:list.filter(p=>p.route.legs.length)
 return `<div class="hero"><section>
 <div class="eyebrow">Delhi NCR · Metro guide</div><h1>Explore Delhi NCR<br><i>by metro.</i></h1>
 <p>Find a route, a place to visit or an exit guide.</p>
 <div class="field">${icon('pin')}${btn('Search stations or places…','choose','','Search stations and places')}${btn(icon('arrow'),'choose:guide','primary','Open search')}</div>
 <div class="shortcuts">${btn(icon('train')+'Plan route','nav:Metro','routeFirst')}${btn(icon('Dates')+'Date spots','quick:Dates')}${btn(icon('pin')+'All places','openTrips')}</div></section></div><div class="covercredit">${photoCredit(13)}</div><div class="covercredit mobileCredit">${photoCredit(6)}</div>
 <div class="content discovery">${browseInterests()}<section id="guide"><a class="delhiGuide" href="#Delhi"><span>Explore Delhi · ${catalog.filter(p=>p.city==='Delhi').length} places</span> ${icon('arrow')}</a><div class="row between heading"><div><div class="eyebrow">${locality(s.station)} · Station guide</div>
 <h2>Explore from ${s.station}</h2><div class="lineInfo">${lineInfo(s.station)}</div></div>
 <div class="row wrap tools">${btn('Plan route here','tourRoute:'+s.station,'primary')}${btn('Change station '+icon('down'),'choose:guide')}${select('range',range,s.range==='All'?range[0]:s.range,'Distance')}</div></div>
 <div class="filters">${types.map((t,i)=>btn(icon(t)+['All places','Date spots','Nature','Heritage','Food trails','Art','Shopping','Sports'][i],'filter:'+t,t===s.filter?'active':'')).join('')}</div>
 ${here.length?cards(here.slice(0,s.limit))+(here.length>s.limit?btn('More at this station','more','expand'):''):s.range==='Farther'?'':'<p>No matching picks for this station.</p>'}
 ${s.range==='At station'?'':'<h2>Beyond this station</h2><p class="sub">Nearby includes up to two metro stops or walking transfers. Final walks are separate. Gate suggestions are directional, not live.</p>'+(other.length?cards(other.slice(0,s.limit)):'<p>No matches at this distance.</p>')}
 ${other.length>s.limit?btn('Show more places '+icon('down'),'more','expand'):''}${tourismLink(s.station)}</section></div>`
}
const colors={Yellow:'#bf8600',Violet:'#854da3',Blue:'#2676b9',Pink:'#cc6a90',Magenta:'#bd3382',Red:'#c73834',Grey:'#646b71',Green:'#338342','Airport Express':'#dc6415','Rapid Metro':'#173d77',Aqua:'#008c92'}
const lineColor=l=>colors[l.split(' · ')[0]]||'#65736c'
const lineInfo=n=>stationLines[n].map(l=>'<span><i style="background:'+lineColor(l)+'"></i>'+l+'</span>').join('')
let choosing
function picker(key='guide'){
 choosing=key
 const labels={guide:'Explore from',from:'From',to:'To',a:'Person A',b:'Person B',station:'Start'}
 modal.innerHTML=closeBar(key==='from'?'Start your trip to '+s.to:(labels[key]||'Friend’s starting station')+' · Delhi NCR')+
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
   let optionsMarkup=matches.map((n,i)=>'<button type="button" role="option" tabindex="-1" aria-selected="false" id="result-'+i+'" class="option" data-act="chooseStation:'+n+'"><span>'+n+'<span class="lineInfo">'+lineInfo(n)+'</span></span>'+icon('arrow')+'</button>').join('')
   const query=input.value.trim().toLowerCase()
   const normalize=normalizePlace
   const word=normalize(query)
   const hitsByName=new Set(key==='guide'&&word?searchTrips(query,'',true).map(p=>p.photo):[])
   const results=key==='guide'&&word?catalog.filter(p=>hitsByName.has(p.photo)||matchesPlace(p,word)):[]
   if(results.length>=1&&matches.length===1&&normalize(matches[0])!==word&&normalize(results[0].name).endsWith(word)&&word.length>=5){
    matches=[]
    optionsMarkup=''
   }
   if(results.length){
     optionsMarkup+=results.map((p,i)=>'<button class="option" role="option" tabindex="-1" id="result-'+(matches.length+i)+'" data-act="place:'+p.id+'"><span>'+p.name+'<span class="lineInfo">'+p.station+' · '+locality(p.station)+'</span></span>'+icon('pin')+'</button>').join('')
     matches=matches.concat(results)
   }
   if(key==='guide'&&word.length>=3){
     const hits=findSights(query,false).filter(h=>!results.includes(tourPlace(h)))
     for(const hit of hits){
       optionsMarkup+='<button class="option" role="option" tabindex="-1" id="result-'+matches.length+'" data-act="tourSight:'+attractions.indexOf(hit)+'"><span>'+hit.name+'<span class="lineInfo">Delhi Tourism · '+hit.station+'</span></span>'+icon('arrow')+'</button>'
       matches.push(hit)
     }
   }
   list.innerHTML=optionsMarkup
   $('#matches').textContent=results.length||matches.some(m=>typeof m==='object')?matches.length+' results':matches.length?matches.length+' station'+(matches.length===1?'':'s')+' · Delhi NCR':'No station found. Try a shorter name or sector number.'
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
function unlinkRoute(){
 if(location.hash.startsWith('#Metro?'))history.replaceState(null,'','#Metro')
}
function changeStation(key,name){
 if(!stations.includes(name))return
 if(key==='a'||key==='b')s.pick=''
 if(key==='to')delete s.destinationId
 if(key==='from'||key==='to'){unlinkRoute();if(s[key]!==name)s.cost=''}
 s[key]=name
 render()
}
const closeBar=t=>'<div class="row between"><h3>'+t+'</h3>'+btn('✕','close','text','Close')+'</div>'
function detail(id){
 const p=venue(id)
 if(!p)return
 modal.innerHTML=closeBar(p.name)+photo(p,true)+'<small>'+p.category+' · '+p.area+', '+p.city+'</small><p>'+p.desc+'</p>'+
  '<div class="lineInfo">'+lineInfo(p.station)+'</div>'+gateGuide(p)+
  '<p class="sub">'+(p.transfer?'Plan an onward ride. ':'')+(p.pin?'Approximate area pin. Confirm the visitor entrance.':'Location pin awaiting verification.')+' Check access and hours before leaving.</p>'+
  '<div class="row wrap">'+btn('Metro route','route:'+id,'primary')+mapAction(p)+btn(db.saved.includes(id)?'Unsave':'Save place','saved:'+id)+addAction(p)+btn('Share place','sharePlace:'+id)+
  btn(db.visited.includes(id)?'Remove stamp':'Mark visited','visited:'+id)+'</div>'
 modal.scrollTop=0
 if(!modal.open)modal.showModal();else $('dialog button')?.focus?.({preventScroll:true})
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
 <p>${q.stops} stops · ${q.partial?'Aqua portion only. Add the remaining fares below.':'One-way estimate.'} <a href="${fareSource}" target="_blank" rel="noopener noreferrer">NMRC fare table ↗</a></p>
 <div class="filters">${btn('Mon–Sat','day:normal',!s.reduced?'active':'')}${btn('Sun & national holidays','day:holiday',s.reduced?'active':'')}</div>
 <label><span><input type="checkbox" id="card" ${s.card?'checked':''}> NMRC Smart Card (10% off)</span></label>
 <p>Day defaults to today in India. Holiday fares apply on 26 Jan, 15 Aug and 2 Oct. Rates checked 29 Dec 2026.</p>`:''
 const manual=q&&!q.partial?'':`<p>Check the operator’s fare before entering it. <a href="https://delhimetrorail.com/" target="_blank" rel="noopener noreferrer">DMRC ↗</a></p><label>${q?'Other lines only':'One-way fare'} per person (₹)<input type="number" min="0.01" step=".01" id="cost" value="${s.cost}" placeholder="Enter fare"></label>`
 return `<div class="panel"><h3>Fare & group budget</h3>${auto}${manual}<div class="row wrap"><label>Travellers<input id="count" type="number" min="1" max="100" value="${s.count}"></label><label><span><input id="round" type="checkbox" ${s.round?'checked':''}> Round trip at same rate</span></label></div><h3 id="total" aria-live="polite"></h3></div>`
}
function calculate(){
 const q=estimate(),manual=!q||q.partial,n=Number(s.count)
 const total=Math.round(((q?.price||0)+(manual?Number(s.cost):0))*100)*(s.round?2:1)
 $('#total').textContent=manual&&!s.cost?'Enter '+(q?'remaining ':'')+'fare to see total':(manual&&!$('#cost').validity.valid)||!Number.isInteger(n)||n<1||n>100||!Number.isSafeInteger(total*n)?'Check fare and number of travellers':'₹'+(total*n/100).toFixed(2)+' total · ₹'+(total/100).toFixed(2)+' each'
}
const routeKey=()=>[s.from,s.to,s.mode]
const matches=r=>routeKey().every((x,i)=>x===r[i])

function restore([from,to,mode]){
 Object.assign(s,{from,to,mode,cost:'',destinationId:undefined})
}
function openLink(){
 if(interestFor(location.hash)||['#Delhi','#Getaways','#New'].includes(location.hash))Object.assign(tripFilters,{city:location.hash==='#Delhi'?'Delhi':'All',query:'',category:'All',theme:'All',line:'All',limit:6})
 if(location.hash.startsWith('#Together?')){
  const params=new URLSearchParams(location.hash.split('?')[1])
  const [a,b,n]=['a','b','meet'].map(k=>params.get(k))
  const friends=params.getAll('friend'),starts=[a,b,...friends]
  if(starts.length<=5&&starts.every(x=>stations.includes(x))&&meetings(starts).some(x=>x.n===n))Object.assign(s,{a,b,friends,pick:n})
  else notice('Invalid meeting link. Choose your stations.')
  history.replaceState(null,'','#Together')
  return
 }
 if(!location.hash.startsWith('#Metro?'))return
 const params=new URLSearchParams(location.hash.slice(7))
 const r=['from','to','mode'].map(k=>params.get(k))
 if(validRoute(r))restore(r)
 else {history.replaceState(null,'','#Metro');notice('Invalid journey link. Choose stations below.')}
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
 const place=venue(s.destinationId)
 const exit=(place?.station===s.to||place?.alternate===s.to)?gateGuide({...place,station:s.to}):''
 const path=paths(s.from,s.mode!=='Fewest segments')[s.to]
 const modes=preferences.map((t,i)=>btn(i?'Fewest changes':'Fewest stops & walks','mode:'+t,s.mode===t?'active':'')).join('')
 return banner('Plan a journey','Compare routes, follow the stops and plan your group fare.')+
  '<div class="panel controls">'+pair('from','to')+'<div class="filters">'+modes+'</div></div>'+
  '<div class="columns"><div class="panel journey"><small>Your route</small>'+trip(path)+(path.legs.length?'<details><summary>Allow about '+allowance(path)+' min · estimate</summary>3 min per rail stop, 7 per change and 12 per walking link. Excludes waiting and final walks.</details>':'')+exit+routeTools()+btn('Explore '+s.to,'guide:'+s.to,'primary')+'</div><div>'+(path.stops?budget():'')+'<p class="sub">'+demo+'</p></div></div>'+
  '<details class="panel"><summary>Explore the network by line</summary>'+Object.entries(lines).map(([l,seq])=>'<div class="leg" style="border-color:'+lineColor(l)+'"><b>'+l+'</b><br>'+[...new Set(seq.split('|'))].map(n=>btn(n,'to:'+n,'text').replace('class="text"','style="display:inline;padding:5px" class="text"')).join(' · ')+'</div>').join('')+'</details>'
}
const groupStarts=()=>[s.a,s.b,...s.friends]
function meetings(starts){
 const routes=starts.map(n=>paths(n))
 return stations.filter(n=>n!=='Shankar Vihar').map(n=>{
  const trips=routes.map(r=>r[n])
  const lengths=trips.map(t=>t.legs.length),max=Math.max(...lengths)
  return {n,trips,lengths,score:3*max-Math.min(...lengths)}
 }).sort((a,b)=>a.score-b.score).slice(0,4)
}
function together(){
 const starts=groupStarts(),choices=meetings(starts),best=choices.find(x=>x.n===s.pick)||choices[0]
 const label=i=>'Person '+String.fromCharCode(65+i)
 return banner('Meet in the middle','Compare meeting stations for two to five friends.')+
  '<div class="panel controls">'+pair('a','b')+s.friends.map((n,i)=>'<div class="row wrap"><label>'+label(i+2)+select('friend'+i,stations,n,label(i+2))+'</label>'+btn('Remove','drop:'+i,'text','Remove '+label(i+2))+'</div>').join('')+
  (starts.length<5?btn('+ Add person','choose:newFriend','text'):'')+
  '<p>Stops and walking links per person, in order</p><div class="filters">'+choices.map(c=>btn(c.n+' · '+c.lengths.join(' / '),'pick:'+c.n,c===best?'active':'')).join('')+'</div></div>'+
  '<div class="panel"><small>Meet at</small><h2>'+best.n+'</h2>'+btn('Invite friends','invite:'+best.n,'primary')+
  '<p class="sub">The link includes all starts and the meeting station. Friends can edit their copy and share it back.</p>'+
  '<div class="duo">'+best.trips.map((t,i)=>'<details '+(i<2?'open':'')+'><summary>'+label(i)+' · '+starts[i]+'</summary>'+trip(t)+'</details>').join('')+'</div><div class="row wrap">'+btn('Find date spots','dates:'+best.n)+btn('Browse nearby','guide:'+best.n)+'</div></div><p class="sub">'+demo+'</p>'+split()
}
function split(){return '<div class="panel"><h3>Split a shared expense</h3><div class="row wrap"><label>Total ₹<input type="number" id="expense" min="0" step=".01" placeholder="Enter amount"></label><label>People<input type="number" min="2" max="100" value="'+groupStarts().length+'" id="people"></label></div><h3 id="share" aria-live="polite"></h3></div>'}
function proposed(){
 return schedule(s.station,s.interest,db.picks.length||+s.visits,+s.hours,db.picks)
}
function day(){
 const items=proposed(),custom=db.picks.length
 const omitted=db.picks.map(venue).filter(p=>!items.some(x=>x.id===p.id))
 return banner('Plan my day','Pick your own stops or let the nearest metro connections guide you.')+
 '<div class="panel"><div class="fields"><label>Start'+select('station',stations,s.station,'Start')+'</label>'+
 '<label>Hours'+select('hours',['3','4','6','8','10','12'],s.hours,'Hours')+'</label>'+
 '<label>Budget goal ₹<input id="goal" type="number" min="0" max="100000" step="1" value="'+(s.goal??'')+'" placeholder="Optional"></label>'+
 (custom?'':'<label>Up to'+select('visits',['2','3','4','5','6','8'],s.visits,'Places')+'</label><label>Interest'+select('interest',themes,s.interest,'Interest')+'</label>')+
 '</div><div class="row wrap">'+btn('Choose places','openTrips','primary')+db.picks.map(id=>btn(venue(id).name+' ×','add:'+id,'','Remove '+venue(id).name)).join('')+'</div></div>'+
 '<div class="row wrap between"><h2>'+items.length+(items.length===1?' stop · ':' stops · ')+(items.at(-1)?.used||0)+' min planned</h2><div class="row wrap">'+(items.length?btn(db.plan?'Update saved day':'Save itinerary','savePlan','primary')+btn('Share itinerary','sharePlan'):'')+'</div></div>'+
 '<p id="goalHint" role="status">'+goalText(items.length)+'</p>'+
 '<details class="panel"><summary>How time is estimated</summary>Allow 60 minutes per visit, 30 minutes for getting to and from the venue, 3 minutes per rail stop, 7 per change and 12 per walking transfer. An onward ride adds 30 minutes. These are planning buffers. Actual walks, waiting, opening hours and your return trip are not calculated.</details>'+
 (omitted.length?'<p role="status">Left out · '+omitted.map(p=>p.name+' (increase duration)').join(', ')+'</p>':'')+
 '<div class="timeline">'+items.map((p,i)=>'<div class="panel visit"><div><small>Stop '+(i+1)+' · '+p.station+'</small><h2>'+p.name+'</h2>'+trip(p.route)+
 '<details><summary>Last mile</summary>'+gateGuide(p)+'</details><div class="row wrap">'+btn('View place','place:'+p.id,'primary')+mapAction(p)+'</div></div><div>'+photo(p,true)+'</div></div>').join('')+'</div>'+(items.length?'':'<p>Try more time, a closer start or another interest.</p>')
}
function goalText(n){
 return s.goal!=null&&n?'₹'+Math.floor(s.goal/n)+' per stop if divided equally, including transport. A spending goal only.':'Fares and admission costs are not included.'
}
function questCard(q,visited){
 const stops=q.ids.map(venue),p=stops[0],count=q.ids.filter(id=>visited.includes(id)).length
 const done=count===stops.length,started=db.started.includes(q.id)
 return '<article class="quest">'+photo(p)+'<div><small>'+(done?'Completed · ':started?'In progress · ':'')+(stops.length===2?'Easy':'Moderate')+' · Est. '+q.time+'</small><h3>'+q.name+'</h3><p>'+q.desc+'</p>'+
 '<div class="sub">'+[...new Set(stops.flatMap(p=>p.lines))].join(' · ')+'</div><progress max="'+stops.length+'" value="'+count+'"></progress>'+
 '<div>'+count+' / '+stops.length+' destinations · '+(done?'Badge earned':'Earn a badge')+'</div>'+
 '<div class="row wrap">'+btn(done?'View badge':started?'Continue':'Start quest','quest:'+q.id,'primary')+
 (done?btn('Share','shareQuest:'+q.id):btn(db.later.includes(q.id)?'Unsave':'Save for later','later:'+q.id,'text'))+'</div></div></article>'
}
function showQuest(q){
 const done=q.ids.every(id=>db.visited.includes(id))
 modal.innerHTML=closeBar(q.name)+(done?'<div class="medal">'+seal(venue(q.ids[0]))+q.name+' · Earned</div>':'')+
 '<p>'+q.desc+'</p>'+q.ids.map(id=>{
  const p=venue(id)
  return '<div class="row wrap between questStop"><div><b>'+(db.visited.includes(id)?'✓ ':'')+p.name+'</b><div class="sub">'+p.station+' · '+p.lines.join(' / ')+'</div></div><div class="row">'+mapAction(p)+btn('Open','place:'+id,'','Open '+p.name)+'</div></div>'
 }).join('')+(done?btn('Share achievement','shareQuest:'+q.id,'primary'):btn('Plan these stops','questDay:'+q.id,'primary'))
 if(!modal.open)modal.showModal()
}
function stamp(p){
 const date=db.dates[p.id]
 modal.innerHTML=closeBar(p.name)+'<div class="medal">'+seal(p)+p.city+'</div><h3>'+p.station+'</h3><div class="lineInfo">'+lineInfo(p.station)+'</div><p>Collected · '+(date?new Date(date).toLocaleDateString('en-IN',{dateStyle:'long'}):'Date unavailable')+'</p><p>Self-reported visit · Location not verified</p>'+btn('View place','place:'+p.id,'primary')
 modal.showModal()
}
function passport(){
 const saved=db.saved.map(venue),visited=db.visited.map(venue)
 const {rank,stops,lines,complete}=progress(visited)
 const archive=db.archived.saved.length+db.archived.visited.length
 const order=q=>db.started.includes(q.id)?0:db.later.includes(q.id)?1:2
 const sorted=quests.slice().sort((a,b)=>order(a)-order(b))
 return banner('My passport',rank+' · '+stops.size+' stations · '+complete.length+' badges')+
 (storageWarning?'<p role="status">Storage unavailable. Saves may last only this session.</p>':'')+
 '<div class="passportTools row wrap between">'+btn('Privacy & data','privacy','text')+(archive||db.saved.length||db.visited.length||db.routes.length||db.picks.length||db.plan||db.started.length||db.later.length?btn('Clear Passport','clearPassport','text'):'')+'</div>'+
 (archive?'<p>'+archive+' previous saves or visits are archived on this device pending review.</p>':'')+
 (db.plan?'<div class="panel"><h3>Saved day from '+db.plan.start+'</h3><p>'+db.plan.ids.map(id=>venue(id).name).join(' → ')+'</p>'+btn('Open saved day','restorePlan')+'</div>':'')+
 '<div class="stats">'+[[saved.length,'Saved places'],[visited.length,'Visits'],[db.routes.length,'Routes']].map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div>'+
 '<details class="panel"><summary>Station collection · '+lines.size+' lines connected</summary><p>Based on the suggested stations of your self-reported visits. Levels at 1, 4, 10 and 20 distinct stations.</p>'+
 cities.map(c=>'<p>'+c+' · '+visited.filter(p=>p.city===c).length+' / '+catalog.filter(p=>p.city===c).length+' places</p>').join('')+
 [...lines].map(l=>'<p><b>'+l+'</b> · '+[...stops].filter(n=>stationLines[n].includes(l)).join(', ')+'</p>').join('')+'</details>'+
 '<h2>Travel stamps</h2><div class="stamps">'+(visited.map(p=>btn(seal(p)+'<b>'+p.name+'</b><small>'+p.city+'</small>','stamp:'+p.id,'souvenir')).join('')||'<p>Open a place and tap Mark visited for your first stamp.</p>')+'</div>'+
 (complete.length?'<h2>Achievements</h2><div class="stamps">'+complete.map(q=>btn(seal(venue(q.ids[0]))+q.name,'quest:'+q.id,'medal')).join('')+'</div>':'')+
 '<h2>City quests</h2><div class="grid curated">'+sorted.slice(0,s.questLimit).map(q=>questCard(q,db.visited)).join('')+'</div>'+
 (s.questLimit<quests.length?btn('All quests','allQuests','expand'):'')+
 (db.routes.length?'<div class="panel"><h3>My routes</h3>'+db.routes.map(([a,b,m],i)=>'<div class="row between savedRoute">'+btn(a+' → '+b+' · '+m,'passportRoute:'+i,'text')+btn('Remove','removeRoute:'+i,'text','Remove '+a+' to '+b)+'</div>').join('')+'</div>':'')+
 '<h2>Saved places</h2>'+(saved.length?cards(saved):btn('Explore Delhi NCR','nav:Discover','primary'))
}
async function share(text){
 try{if(navigator.share)return await navigator.share({title:'MetroMitra',text})}
 catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);notice('Copied to clipboard')}
 catch{prompt('Copy to share',text)}
}
function her(){
 const contacts=[['Emergency · India','112'],['Women’s helpline · Delhi','1091'],['Delhi Metro · charges apply','155370'],['CISF Metro security','155655']]
 return '<div class="assistance"><div class="eyebrow">'+icon('Her')+' Delhi NCR</div><h1>MetroMitra Her</h1><p>Call opens your device’s calling app where supported. You can also copy a number.</p></div><div class="helplines">'+contacts.map(([t,n])=>`<div class="contact"><div>${t}<strong>${n}</strong></div><div class="row">${btn('Copy','copy:'+n,'','Copy '+n)}<a class="btn" href="tel:${n}" aria-label="Call ${t} on ${n}">Call</a></div></div>`).join('')+'</div><p>Local services may differ in Noida and Gurugram.</p><div class="row wrap"><a href="https://112.gov.in/">112 India ↗</a><a href="https://traffic.delhipolice.gov.in/en/helpline-number">Delhi Police ↗</a><a href="https://delhimetrorail.com/emergency-helpline-numbers">DMRC ↗</a></div>'
}
function render(){
 const name=page()
 document.title=(name==='Getaways'?'Places by station':name==='Tourism'?'Delhi by metro':name)+' · MetroMitra'
 $('header').innerHTML=btn('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#164b3d"/><path d="M8 29V11L20 24L32 11V29" stroke="#fff6de" fill="none" stroke-width="3"/><circle cx="20" cy="24" r="3.5" fill="#ff975d"/></svg>MetroMitra','nav:Discover','brand')+'<button class="menu" aria-controls="navigation" aria-expanded="false" data-act="menu">Menu '+icon('down')+'</button><nav id="navigation">'+tabs.map(t=>btn((t==='Her'?icon(t):'')+(t==='Passport'?'My Passport':t),'nav:'+t,name===t?'active':'')).join('')+'</nav><div class="tag">'+icon('pin')+' Delhi NCR</div>'
 $('main').innerHTML=name==='Discover'?home():'<section class="content narrow">'+(name==='Getaways'?trips:name==='Tourism'?tourism:[home,together,metro,day,passport,her][tabs.indexOf(name)])()+'</section>'
 $('nav .active')?.setAttribute?.('aria-current','page')
 for(const button of document.querySelectorAll?.('.filters button:is([data-act^=mode],[data-act^=filter],[data-act^=kind],[data-act^=pick],[data-act^=day]),.switcher button')||[]){
   button.setAttribute('aria-pressed',String(button.matches('.active,.on')))
 }
 if(name==='Getaways')$('#tripQuery').value=tripFilters.query
 if(name==='Tourism')$('#tourSearch').value=tourQuery
 if(name==='Metro'&&s.from!==s.to&&paths(s.from,s.mode==='Fewest changes')[s.to].stops)calculate()
}
const gallery=$('#photoList')
gallery.innerHTML=photos.map((p,i)=>'<li>'+p.alt+'<br>'+credit(i)+'</li>').join('')
document.onclick=async e=>{
 if(e.target.classList?.contains('skip')){
   e.preventDefault();$('main').focus();return
 }
 if(e.target.id==='sourceLink'){
   e.preventDefault()
   $('#sources').scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   return
 }
 const act=e.target.closest('button')?.dataset.act
 if(!act){
   if(!e.target.closest('header'))$('.menu')?.setAttribute?.('aria-expanded','false')
   return
 }
 const [k,v]=act.split(':')
 const id=Number(v),q=quests[id]
 if(k==='allQuests'){s.questLimit=quests.length;return render()}
 if(k==='quest'&&q){
  if(!db.started.includes(id)){db.started.push(id);persist();render()}
  return showQuest(q)
 }
 if(k==='questDay'&&q){
  db.picks=[...q.ids];s.hours='12';persist();return go('Plan My Day')
 }
 if(k==='later'&&q){
  db.later=db.later.includes(id)?db.later.filter(i=>i!==id):db.later.concat(id)
  persist();return render()
 }
 if(k==='shareQuest'&&q&&q.ids.every(i=>db.visited.includes(i)))return share('I completed '+q.name+' on MetroMitra! '+q.ids.map(i=>venue(i).name).join(' → '))
 if(k==='stamp'&&db.visited.includes(id))return stamp(venue(id))
 if(k==='sharePlace'&&validPlace(id)){
  const p=venue(id)
  return share(p.name+' · '+p.city+' via '+p.station+' Metro '+(mapLink(id)||''))
 }
 if(k==='add'&&validPlace(id)){
  const remove=db.picks.includes(id)
  if(!remove&&db.picks.length>=8){
   if(modal.open)modal.close()
   return notice('Your day has eight places. Remove one first.')
  }
  db.picks=remove?db.picks.filter(i=>i!==id):db.picks.concat(id)
  persist();render()
  if(modal.open)detail(id)
  if(!storageWarning)notice(remove?'Removed from your day':'Added to Plan My Day')
  return
 }
 if(k==='savePlan'){
  const items=proposed()
  if(!items.length)return
  db.plan={start:s.station,ids:items.map(p=>p.id),hours:+s.hours,budget:s.goal??null}
  persist();render();if(!storageWarning)notice('Day saved in My Passport');return
 }
 if(k==='restorePlan'&&db.plan){
  s.station=db.plan.start;s.hours=String(db.plan.hours);s.goal=db.plan.budget
  db.picks=[...db.plan.ids];persist();return go('Plan My Day')
 }
 if(k==='sharePlan')return share('MetroMitra · From '+s.station+' · '+s.hours+' h'+(s.goal!=null?' · Budget goal ₹'+s.goal:'')+'\n'+proposed().map(p=>p.name+' via '+p.station+' '+(mapLink(p.id)||'(pin pending review)')).join('\n'))
 if(k==='resetTrips'){if(!interestFor(location.hash))history.replaceState(null,'','#Getaways');Object.assign(tripFilters,{city:'All',line:'All',theme:'All',category:'All',query:'',limit:6});return render()}
 if(k==='moreTrips'){tripFilters.limit+=6;$('#tripResults').innerHTML=tripResults();return}
 if(k==='drop'&&s.friends[id]){s.friends.splice(id,1);s.pick='';return render()}
 if(k==='invite'){
  const params=new URLSearchParams({a:s.a,b:s.b,meet:v})
  for(const friend of s.friends)params.append('friend',friend)
  return share('Meet at '+v+' · Edit starts and share an updated link\n'+location.origin+location.pathname+'#Together?'+params)
 }

 if(k==='menu'){
  const button=$('.menu')
  button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')==='true'?'false':'true')
  return
 }
 if(k==='openTrips'){
   Object.assign(tripFilters,{query:'',city:'All',line:'All',category:'All',theme:'All',limit:6})
   return go('Getaways')
 }
 if(k==='tour'||k==='tourSight'){
   tourQuery=k==='tour'?v:attractions[+v].name
   return go('Tourism')
 }
 if(k==='tourClear'){
   tourQuery=$('#tourSearch').value=''
   $('#tourResults').innerHTML=tourList('')
   return $('#tourSearch').focus()
 }
 if(k==='tourRoute'&&stations.includes(v)){
   s.to=v;s.cost='';delete s.destinationId
   go('Metro')
   return picker('from')
 }
 if(k==='privacy'){
   const panel=$('#privacy')
   panel.open=true
   panel.scrollIntoView()
   panel.querySelector('summary').focus({preventScroll:true})
   return
 }
 if(k==='clearPassport'){
   modal.innerHTML=closeBar('Clear Passport?')+'<p>Remove all places, visits, archived records, quests, plans and routes from this browser? This cannot be undone.</p><div class="row wrap">'+btn('Cancel','close')+btn('Clear all','confirmClear','danger')+'</div>'
   modal.showModal()
   return
 }
 if(k==='confirmClear'&&modal.open&&page()==='Passport')return clearPassport()
 if(k==='removeRoute'){
   if(!db.routes[+v])return
   db.routes.splice(+v,1);persist();return render()
 }
 if(k==='sendRoute')return sendRoute()
 if(k==='bookmark'){
  const i=db.routes.findIndex(matches)
  if(i<0)db.routes.unshift(routeKey());else db.routes.splice(i,1)
  persist();return render()
 }
 if(['reopen','mode','to','swap'].includes(k))unlinkRoute()
 if(k==='reopen'){restore(db.routes[+v]);render();return scrollTo(0,0)}
 if(k==='day'){s.reduced=v==='holiday';return render()}
 if(k==='quick'){s.limit=6;s.filter=v;s.range='All';render();return $('#guide').scrollIntoView()}
 if(k==='passportRoute'){restore(db.routes[+v]);return go('Metro')}
 if(k==='nav'&&tabs.includes(v))return go(v)
 if(k==='choose')return picker(v)
 if(k==='chooseStation'){
   modal.close()
   if(choosing==='newFriend'||choosing.startsWith('friend')){
     if(!stations.includes(v))return
     if(choosing==='newFriend'&&s.friends.length<3)s.friends.push(v)
     else if(choosing!=='newFriend')s.friends[Number(choosing.slice(6))]=v
     s.pick='';return render()
   }
   if(choosing==='guide'){
     s.limit=6
     s.filter='All';s.range='All';changeStation('station',v)
     return $('#guide').scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   }
   changeStation(choosing,v)
   document.querySelector('[data-act="choose:'+choosing+'"]')?.focus?.({preventScroll:true})
   return
 }
 if(k==='close')return modal.close()
 if(k==='more'){const y=window.scrollY;s.limit+=6;render();scrollTo(0,y);return}
 const placeKey=Number(v)
 if(['saved','visited','place','route'].includes(k)&&!validPlace(placeKey))return
 if(k==='place')return detail(placeKey)
 if(k==='saved'||k==='visited'){
 const list=db[k],idx=list.indexOf(placeKey)
 if(idx<0)list.push(placeKey);else list.splice(idx,1)
 if(k==='saved')persist()
 if(k==='visited'){
  if(idx<0)db.dates[placeKey]=new Date().toISOString()
  else delete db.dates[placeKey]
  persist()
  const earned=idx<0&&quests.filter(q=>q.ids.includes(placeKey)&&q.ids.every(i=>db.visited.includes(i)))
  modal.close();render()
  if(!storageWarning)notice(idx>=0?'Stamp removed':earned.length?'Badge unlocked · '+earned.map(q=>q.name).join(', '):'Stamp collected · '+venue(placeKey).name)
  return
 }
 render()
 if(modal.open)detail(placeKey)
 else if(!storageWarning)notice(idx<0?'Saved to Passport':'Removed from Passport')
 return
 }else if(['station','guide','dates','explore'].includes(k)){
 if(v){s.limit=6;s.station=v;s.filter=k==='dates'?'Dates':'All';s.range='All'}
 if(page()!=='Discover')history.pushState(null,'','#Discover')
 modal.close();render();return $('#guide').scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }else if(k==='route'){
   s.destinationId=placeKey
   s.from=s.station
   s.to=venue(placeKey).station
   s.cost=''
   go('Metro')
   if(s.from===s.to)return picker('from')
   return
 }
 else if(k==='swap'&&['a','from'].includes(v)){
   if(v==='from'){delete s.destinationId;s.cost=''}
   const y=v==='a'?'b':'to'
   ;[s[v],s[y]]=[s[y],s[v]]
   s.pick=''
 }
 else if(k==='copy'){try{await navigator.clipboard.writeText(v);e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy',1800)}catch{prompt('Copy this number',v)}return}
 else if(k==='mode'&&preferences.includes(v)){
   const before=paths(s.from,s.mode===preferences[1])[s.to]
   const after=paths(s.from,v===preferences[1])[s.to]
   if(JSON.stringify([before.path,before.legs])!==JSON.stringify([after.path,after.legs]))s.cost=''
   s.mode=v
 }
 else if(k==='to'&&stations.includes(v)){delete s.destinationId;s.to=v;s.cost='';scrollTo(0,0)}
 else if(k==='pick'&&stations.includes(v))s.pick=v
 else if(k==='filter'&&types.includes(v)){s.filter=v;s.limit=6}
 else return
 render()
}
document.onchange=e=>{
 const k=e.target.dataset.key;if(!k)return
 if(['from','to','a','b','station'].includes(k))return changeStation(k,e.target.value)
 if(k.startsWith('browse-')){
  const key=k.slice(7)
  if(['city','line','category','theme'].includes(key)){if(key==='city'&&!interestFor(location.hash)&&location.hash!=='#New')history.replaceState(null,'',e.target.value==='Delhi'?'#Delhi':'#Getaways');tripFilters[key]=e.target.value;tripFilters.limit=6;$('#tripResults').innerHTML=tripResults()}
  return
 }
 const choices={hours:['3','4','6','8','10','12'],range:['All distances','At station','Nearby','Farther'],visits:['2','3','4','5','6','8'],interest:themes}
 if(!Object.hasOwn(choices,k)||!choices[k].includes(e.target.value))return
 s[k]=e.target.value==='All distances'?'All':e.target.value
 render()
}
document.oninput=e=>{
 const k=e.target.id
 if(k==='goal'){
  s.goal=e.target.value&&e.target.validity.valid?+e.target.value:null
  $('#goalHint').textContent=e.target.validity.valid?goalText(proposed().length):'Enter a whole amount from ₹0 to ₹100,000.'
  return
 }
 if(k==='tripQuery'){tripFilters.limit=6;tripFilters.query=e.target.value;$('#tripResults').innerHTML=tripResults();return}
 if(k==='tourSearch'){tourQuery=e.target.value;$('#tourResults').innerHTML=tourList(tourQuery);return}
 if(k==='card'){s.card=e.target.checked;return render()}
 if(['cost','count','round'].includes(k)){s[k]=k==='round'?e.target.checked:e.target.value;calculate()}
 if(['expense','people'].includes(k)){
 const a=$('#expense'),n=$('#people')
 $('#share').textContent=a.value&&n.value&&a.validity.valid&&n.validity.valid?'₹'+(a.value/n.value).toFixed(2)+' each (approx.)':'Enter an amount and 2–100 people'
 }
}
window.onstorage=e=>{
 if(e.key!==storageKey&&e.key!==null)return
 db=readPassport(e.newValue)
 if(page()==='Plan My Day'||page()==='Passport'||page()==='Getaways'||page()==='Metro'||page()==='Discover'){
   modal.close()
   render()
 }
}
document.onkeydown=e=>{
 if(e.key==='Escape'&&!modal.open&&$('.menu')?.getAttribute('aria-expanded')==='true'){
   $('.menu').setAttribute('aria-expanded','false')
   $('.menu').focus()
 }
}
document.addEventListener?.('error',e=>{
 if(e.target.matches?.('main img,dialog img')){
  const fallback=document.createElement('div')
  fallback.className='missingPhoto';fallback.textContent='Photo unavailable'
  e.target.replaceWith(fallback)
 }
},true)
openLink()
function scrollToPage(){
 if(location.hash==='#Interests')$('.interests')?.scrollIntoView()
 else scrollTo(0,0)
}
window.onhashchange=()=>{openLink();modal.close();render();scrollToPage()}
render()
if(location.hash==='#Interests')scrollToPage()
