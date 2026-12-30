import {readPassport,storageKey,validRoute,validPlace,modes as preferences} from './passport.mjs'
import {cities,getaways,searchTrips} from './getaways.mjs'
import {sourceURL,groups,attractions,findSights} from './tourism.mjs'
import {categories,around,nearest,points,km} from './local.mjs'
import {locality,stationGuide} from './guide.mjs'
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
const btn=(label,action,cls='',aria='')=>`<button type="button" class="${cls}" data-act="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`
const select=(key,values,val,label)=>values===stations?
 btn('<span>'+val+'</span>'+icon('down'),'choose:'+key,'stationTrigger',label+' · '+val+' · Search stations'):`<select aria-label="${label}" data-key="${key}">${values.map(n=>'<option '+(n===val?'selected':'')+'>'+n+'</option>').join('')}</select>`
const tabs=['Discover','Together','Metro','Plan My Day','Passport','Her'],types=['All','Dates','Nature','Heritage','Food','Art','Shopping','Sports']
let s={station:'Jor Bagh',from:'Rajiv Chowk',to:'Jor Bagh',a:'Tughlakabad',b:'Rajiv Chowk',filter:'All',range:'All',visits:'4',interest:'All',mode:'Fewest segments',pick:'',cost:'',count:'2',round:false,kind:'All',localLimit:8}
s.limit=12;s.reduced=reducedDay();s.card=false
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

function gateHint(p){
 const exit=exitFor(p)
 return exit?'<span class="exitHint">'+(exit.estimated?'Map estimate':exit.independent?'Guide':'DMRC')+' · Gate '+exit.gate+'</span>':'<span class="exitHint unknown">Walking directions ↗</span>'
}
function gateGuide(p){
 const exit=exitFor(p)
 const heading=exit?'Gate '+exit.gate+' · '+exit.side:'Exit gate unconfirmed'
 const note=exit?.estimated?'Closest of the mapped gates by straight-line distance. Check station signs and pedestrian access before exiting.':exit?(exit.independent?'Independent guide suggestion. Confirm the exit on station signs. The shortest walk and gate availability may change.':'DMRC lists this landmark. Check signs for temporary closures.'):'No confirmed operator gate for this place. Check signs or ask station staff.'
 const source=exit?'<a href="'+exit.source+'" target="_blank" rel="noopener noreferrer">'+(exit.estimated?'OpenStreetMap':exit.publisher||'MetroYatra')+' · '+(exit.reviewed||'map')+' ↗</a>':p.source?'<a href="'+p.source+'" target="_blank" rel="noopener noreferrer">'+(p.lat?'Place source':'Station source')+' ↗</a>':''
 return `<div class="exitGuide"><small>${p.station} · Metro exit</small>
 <strong>${heading}</strong><div>To ${p.name}</div><p>${note}</p>
 <div class="row wrap between"><a href="${walkLink(p)}" target="_blank" rel="noopener noreferrer">Walking directions ↗</a>${source}</div></div>`
}
const knownPhotos={w80442502:0,w361709652:6,w223456559:photos.findIndex(p=>p.alt==='Jantar Mantar')}
const photoId=p=>p.id<13?p.id:knownPhotos[p.id]??photos.findIndex((pic,i)=>i>13&&pic.alt===p.name)
const photoCredit=id=>'<div class="photoCredit">'+credit(id)+'</div>'
function photo(p,large=false){
 const id=photoId(p)
 if(id<0)return large?'':'<span class="tile '+p.type+'">'+icon(icons[p.type]?p.type:'pin')+'</span>'
 return '<img loading="lazy" class="'+(large?'placePhoto':'')+'" alt="'+photos[id].alt+'" src="'+photos[id].src+'">'+photoCredit(id)
}
function cards(list){
 return '<div class="grid">'+list.map(p=>{
  const saved=db.saved.includes(p.id)
  const distance=p.route?.legs.length
  const stop=p.station+(p.metres!=null?' · '+km(p.metres):distance?' · '+distance+(distance===1?' segment':' segments'):'')
  return '<article class="'+(photoId(p)>=0?'picture':'compact')+'">'+photo(p)+
   btn('<small>'+p.type+' · '+locality(p.station)+'</small><h3>'+p.name+'</h3><div class="sub">'+icon('train')+' '+stop+'</div>'+gateHint(p),'place:'+p.id,'card')+
   btn(icon('save'),'saved:'+p.id,'save '+(saved?'saved':''),(saved?'Unsave ':'Save ')+p.name)+'</article>'
 }).join('')+'</div>'
}
function venue(id){
 if(id==null)return null
 if(typeof id==='number')return places[id]
 return around(s.station).find(p=>p.id===id)||nearest(id)
}
const inCity=p=>cities.includes(locality(p.station))
const localIds=new Map()
function cityListing(p){
 if(!localIds.has(p.id))localIds.set(p.id,inCity(nearest(p.id)))
 return localIds.get(p.id)
}
function directory(){
 if(!cities.includes(locality(s.station)))return ''
 const all=around(s.station).filter(cityListing)
 const rows=all.filter(p=>s.kind==='All'||p.type===s.kind)
 const limit=s.localLimit
 const choices=categories.map(k=>btn(k,'kind:'+k,s.kind===k?'active':'')).join('')
 return `<div class="directory" id="near"><h2>Local directory</h2>
 <p>From ${s.station} · Straight-line distances up to 6 km. Check opening hours and access before you go.</p>
 <div class="filters">${choices}</div>
 <div class="row wrap between"><b aria-live="polite">${rows.length} ${rows.length===1?'place':'places'} · Closest first</b><span class="attribution">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></span></div>
 ${rows.length?cards(rows.slice(0,limit)):'<p>No mapped places in this category within 6 km. Try a nearby station or Google Maps.</p>'}
 ${rows.length>limit?btn('Show more nearby','localMore','expand'):''}</div>`
}
function banner(title,line){
 const id=({'Together':0,'Metro':13,'Plan My Day':9,'Passport':4,'Tourism':9})[page()]
 return `<div class="lead" style="--cover:url(${photos[id].src})"><div class="eyebrow">Delhi NCR · ${page()}</div><h1>${title}</h1><p>${line}</p></div>${photoCredit(id)}`
}
const tripFilters={query:'',city:''}
function tripCard(p){
 const saved=p.id?db.trips.includes(p.id):db.saved.includes(p.placeId)
 const action=p.id?'saveTrip:'+p.id:'saved:'+p.placeId
 return `<article class="tripCard">
   <img loading="lazy" src="${photos[p.photo].src}" alt="${photos[p.photo].alt}">
   ${photoCredit(p.photo)}
   <h3>${p.name}</h3>
   ${p.onward?'<span class="sub">Onward ride needed</span>':''}
   <div class="row between">
     <a href="${p.map}" target="_blank" rel="noopener noreferrer" aria-label="Find ${p.name} on Google Maps">Map ↗</a>
     <button data-act="${action}" aria-pressed="${saved}" aria-label="Save ${p.name} to Passport">${saved?'✓ Saved':'Save'}</button>
   </div>
 </article>`
}
function stationCards(list){
 const groups=new Map()
 for(const p of list){
   if(!groups.has(p.station))groups.set(p.station,[])
   groups.get(p.station).push(p)
 }
 return [...groups].map(([station,picks])=>`<div class="tripStation" data-count="${picks.length}">
   <div class="row wrap between"><div><small>${locality(station)}</small>
   <h2>${station}</h2><div class="lineInfo">${lineInfo(station)}</div></div>
   ${btn('Plan route','tourRoute:'+station,'primary','Plan route to '+station)}</div>
   <div class="tripGrid">${picks.map(tripCard).join('')}</div></div>`).join('')
}
function tripResults(){
 return stationCards(searchTrips(tripFilters.query,tripFilters.city))||
   '<p role="status">No matches. Try another place or station.</p>'
}
function trips(){
 return `<div class="cityGuide"><h1>Places by station</h1>
 <div class="tripTools"><input id="tripQuery" type="search" placeholder="Search stations or places" aria-label="Search stations or places" maxlength="80">
 <select id="trip-city" aria-label="City"><option value="">All cities</option>${cities.map(c=>'<option '+(c===tripFilters.city?'selected':'')+'>'+c+'</option>').join('')}</select></div>
 <div id="tripResults">${tripResults()}</div></div>`
}
function tourismLink(station){
 const count=groups.find(g=>g.station===station)?.sights.length
 return '<div class="row wrap tripLinks">'+btn(count?'Delhi Tourism ('+count+') →':'Delhi Tourism →','tour:'+(count?station:''),'tourLink')+btn('Places by station →','openTrips','tourLink')+'</div>'
}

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
        const pick=places.find(place=>place.name.replaceAll('’',"'")===p.name.replaceAll('’',"'"))
        return `<li><div>${p.name}${pick?' '+btn('View guide','place:'+pick.id,'text'):''}</div>
          <a href="${p.map}" target="_blank" rel="noopener noreferrer" aria-label="Find ${p.name} on Google Maps">Map ↗</a></li>`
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

function home(){
 const range=['All distances','At station','Nearby','Farther']
 const list=discover(s.station,s.filter,s.range==='At station'?'All':s.range).filter(inCity)
 const here=list.filter(p=>!p.route.legs.length)
 const other=s.range==='At station'?[]:list.filter(p=>p.route.legs.length)
 const extra=getaways.filter(p=>p.id&&p.station===s.station&&s.range!=='Farther'&&
   (s.filter==='All'||s.filter===([6,9].includes(p.id)?'Nature':'Heritage')))
 const guideURL=stationGuide(s.station)
 return `<div class="hero"><section>
 <div class="eyebrow">Delhi NCR · Metro guide</div><h1>Explore Delhi NCR<br><i>by metro.</i></h1>
 <p>Find a route, a place to visit or an exit guide.</p>
 <div class="field">${icon('pin')}${btn('Search stations or places…','choose','','Search stations and places')}${btn(icon('arrow'),'choose:guide','primary','Open search')}</div>
 <div class="shortcuts">${btn(icon('train')+'Plan route','nav:Metro','routeFirst')}${btn(icon('Dates')+'Date spots','quick:Dates')}${btn(icon('Nature')+'Parks','quick:Nature')}</div></section></div><div class="covercredit">${photoCredit(13)}</div><div class="covercredit mobileCredit">${photoCredit(6)}</div>
 <section class="content" id="guide"><div class="row between heading"><div><div class="eyebrow">${locality(s.station)} · Station guide</div>
 <h2>Explore from ${s.station}</h2><div class="lineInfo">${lineInfo(s.station)}${guideURL?'<a href="'+guideURL+'" target="_blank" rel="noopener noreferrer">Station details · MetroYatra ↗</a>':''}</div></div>
 <div class="row wrap tools">${btn('Plan route here','tourRoute:'+s.station,'primary')}${btn('Change station '+icon('down'),'choose:guide')}${s.area==='near'?'':select('range',range,s.range==='All'?range[0]:s.range,'Distance')}</div></div>
 ${tourismLink(s.station)}
 <div class="switcher">${btn('Station picks','tab:picks',s.area==='near'?'':'on')}${btn('Food, hotels & more','tab:near',s.area==='near'?'on':'')}</div>
 ${s.area==='near'?directory()||'<p>Choose a station in Delhi, Noida or Gurugram.</p>':`<div class="filters">${types.map((t,i)=>btn(icon(t)+['All places','Date spots','Nature','Heritage','Food & cafés','Art','Shopping','Sports'][i],'filter:'+t,t===s.filter?'active':'')).join('')}</div>
 ${extra.length?'<div class="tripGrid">'+extra.map(tripCard).join('')+'</div>':''}
 ${s.range==='Farther'?'':here.length?cards(here):extra.length?'':'<p>No matching station picks.</p>'}
 ${s.range!=='Farther'?directory():''}`}

 ${s.area==='near'||s.range==='At station'?'':'<h2>Beyond this station</h2><p class="sub">Nearby includes up to two metro stops or walking transfers. Final walks are separate. Gate suggestions are directional, not live.</p>'+(other.length?cards(other.slice(0,s.limit)):'<p>No matches at this distance.</p>')}
 ${s.area!=='near'&&other.length>s.limit?btn('Show more places '+icon('down'),'more','expand'):''}</section>`
}
const colors={Yellow:'#bf8600',Violet:'#854da3',Blue:'#2676b9',Pink:'#cc6a90',Magenta:'#bd3382',Red:'#c73834',Grey:'#646b71',Green:'#338342','Airport Express':'#dc6415','Rapid Metro':'#173d77',Aqua:'#008c92'}
const lineColor=l=>colors[l.split(' · ')[0]]||'#65736c'
const lineInfo=n=>stationLines[n].map(l=>'<span><i style="background:'+lineColor(l)+'"></i>'+l+'</span>').join('')
let choosing
function picker(key='guide'){
 choosing=key
 const labels={guide:'Explore from',from:'From',to:'To',a:'Person A',b:'Person B',station:'Start'}
 modal.innerHTML=closeBar(key==='from'?'Start your trip to '+s.to:labels[key]+' · Delhi NCR')+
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
   const normalize=t=>t.toLowerCase().replace(/[^\p{L}\p{M}\d]/gu,'')
   const word=normalize(query)
   const results=key==='guide'&&word?places.filter(p=>inCity(p)&&normalize(p.name).includes(word)):[]
   if(key==='guide'&&word.length>=3){
    const localHits=[...points.values()].filter(p=>normalize(p.name).includes(word)&&cityListing(p)).sort((a,b)=>normalize(a.name).indexOf(word)-normalize(b.name).indexOf(word)).slice(0,24)
    const existing=new Set(results.map(p=>normalize(p.name)))
    results.push(...localHits.filter(p=>!existing.has(normalize(p.name))).map(p=>nearest(p.id)))
   }
   if(results.length>=1&&matches.length===1&&normalize(matches[0])!==word&&normalize(results[0].name).endsWith(word)&&word.length>=5){
    matches=[]
    optionsMarkup=''
   }
   if(results.length){
     optionsMarkup+=results.map((p,i)=>'<button class="option" role="option" tabindex="-1" id="result-'+(matches.length+i)+'" data-act="place:'+p.id+'"><span>'+p.name+'<span class="lineInfo">'+p.station+' · '+locality(p.station)+'</span></span>'+icon('pin')+'</button>').join('')
     matches=matches.concat(results)
   }
   if(key==='guide'&&word.length>=3){
     for(const hit of searchTrips(query,'',true).filter(p=>p.id)){
       optionsMarkup+='<button class="option" role="option" tabindex="-1" id="result-'+matches.length+'" data-act="openTrips:'+hit.id+'"><span>'+hit.name+'<span class="lineInfo">Station guide · '+hit.station+'</span></span>'+icon('arrow')+'</button>'
       matches.push(hit)
     }
     const hits=findSights(query,false)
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
 const p=typeof id==='number'?discover(s.station).find(x=>x.id===id):s.searchPlace===id?nearest(id):venue(id)
 if(!p)return
 const desc=p.lat?km(p.metres)+' straight line from '+p.station+' · <a target="_blank" rel="noopener noreferrer" href="'+p.source+'">OpenStreetMap listing ↗</a>':p.desc
 const query=p.lat?p.lat+','+p.lon:p.name+', '+locality(p.station)+', India'
 const closest=p.lat?nearest(id):null
 const alternative=closest&&closest.station!==p.station?`<div class="closeStation">Closest mapped station · <b>${closest.station}</b> (${km(closest.metres)} straight line)${btn('Use this station','closest:'+id)}</div>`:''
 const imageQuery=encodeURIComponent(p.name+' '+locality(closest?.station||p.station)+' India')
 const exitQuery=encodeURIComponent(p.station+' metro station exit gate for '+p.name+' '+locality(p.station))
 const research=`<div class="venueLinks">${photoId(p)<0?'<a href="https://www.google.com/search?tbm=isch&amp;q='+imageQuery+'" target="_blank" rel="noopener noreferrer">Photos on Google ↗</a>':''}<a href="https://www.google.com/search?q=${exitQuery}" target="_blank" rel="noopener noreferrer">Check exit on Google ↗</a></div>`
 modal.scrollTop=0
 modal.innerHTML=closeBar(p.name)+photo(p,true)+`<small>${p.type} · ${p.station}</small><p>${desc}</p>${gateGuide(p)}${alternative}${research}<div class="row wrap">${btn('Metro route','route:'+p.id,'primary')}<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}">Open map ↗</a></div><p class="sub">Suggested station only. Check the final walk, hours and entry fees before leaving.</p><div class="row wrap">${['saved','visited'].map((k,i)=>btn(db[k].includes(id)?['Unsave','Remove stamp'][i]:['Save place','Mark visited'][i],k+':'+id)).join('')}</div>`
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
 const place=points.has(s.destinationId)?around(s.to).find(p=>p.id===s.destinationId):venue(s.destinationId)
 const exit=(place?.station===s.to||place?.alternate===s.to)?gateGuide({...place,station:s.to}):''
 const path=paths(s.from,s.mode!=='Fewest segments')[s.to]
 const modes=preferences.map((t,i)=>btn(i?'Fewest changes':'Fewest stops & walks','mode:'+t,s.mode===t?'active':'')).join('')
 return banner('Plan a journey','Compare routes, follow the stops and plan your group fare.')+
  '<div class="panel controls">'+pair('from','to')+'<div class="filters">'+modes+'</div></div>'+
  '<div class="columns"><div class="panel journey"><small>Your route</small>'+trip(path)+exit+routeTools()+btn('Explore '+s.to,'guide:'+s.to,'primary')+'</div><div>'+(path.stops?budget():'')+'<p class="sub">'+demo+'</p></div></div>'+
  '<details class="panel"><summary>Explore the network by line</summary>'+Object.entries(lines).map(([l,seq])=>'<div class="leg" style="border-color:'+lineColor(l)+'"><b>'+l+'</b><br>'+[...new Set(seq.split('|'))].map(n=>btn(n,'to:'+n,'text').replace('class="text"','style="display:inline;padding:5px" class="text"')).join(' · ')+'</div>').join('')+'</details>'
}
function together(){
 const choices=meet(s.a,s.b).slice(0,4),best=choices.find(x=>x.n===s.pick)||choices[0]
 return banner('Meet in the middle','Choose two starting stations to compare meeting points.')+
  '<div class="panel controls">'+pair('a','b')+'<p>Stops and walking links for A / B</p><div class="filters">'+choices.map(c=>btn(c.n+' · '+c.a.legs.length+' / '+c.b.legs.length,'pick:'+c.n,c===best?'active':'')).join('')+'</div></div>'+
  '<div class="panel"><small>Meet at</small><h2>'+best.n+'</h2><div class="duo">'+['a','b'].map(k=>'<div><b>'+k.toUpperCase()+' · '+s[k]+'</b>'+trip(best[k])).join('')+'</div><div class="row wrap">'+btn('Find date spots','dates:'+best.n,'primary')+btn('Browse nearby','guide:'+best.n)+'</div></div><p class="sub">'+demo+'</p>'+split()
}
function split(){return '<div class="panel"><h3>Split a shared expense</h3><div class="row wrap"><label>Total ₹<input type="number" id="expense" min="0" step=".01" placeholder="Enter amount"></label><label>People<input type="number" min="2" max="100" value="2" id="people"></label></div><h3 id="share" aria-live="polite"></h3></div>'}
function day(){
 const local=categories.includes(s.interest)&&!types.includes(s.interest)
 const items=local?around(s.station).filter(p=>p.type===s.interest&&cityListing(p)).slice(0,+s.visits):itinerary(s.station,+s.visits,s.interest,inCity)
 return banner('Plan my day','Build a shortlist from your starting station.')+
 tourismLink('')+
 '<div class="panel controls dayControls"><label>Start'+select('station',stations,s.station,'Start')+'</label><label>Places'+select('visits',['2','3','4','5','6','8'],s.visits,'Places')+'</label><label>Interest'+select('interest',[...new Set([...types,...categories])],s.interest,'Interest')+'</label></div>'+
 '<p class="sub">'+(local?'Local picks sorted by distance from the station. Directions start at the station for each visit.':'Each leg starts at the previous station. Allow time for the final walk and return.')+'</p>'+
 '<div class="timeline">'+items.map((p,i)=>'<div class="panel visit"><div><small>Stop 0'+(i+1)+' · '+p.station+'</small><h2>'+p.name+'</h2>'+(local?km(p.metres)+' straight line':trip(p.route))+gateGuide(p)+btn('View place','place:'+p.id,'primary')+'</div>'+(photoId(p)>=0?'<div>'+photo(p,true)+'</div>':'')+'</div>').join('')+'</div>'+(items.length?'':'<p>Try another interest or starting station.</p>')
}
function passport(){
 const saved=db.saved.map(venue).filter(Boolean),visited=db.visited.map(venue).filter(Boolean)
 const tripsSaved=getaways.filter(p=>p.id&&db.trips.includes(p.id))
 return banner('My passport','Your collection stays in this browser.')+
 (storageWarning?'<p role="status">Storage unavailable. Saves may last only this session.</p>':'')+
 '<div class="passportTools row wrap between">'+btn('Privacy & data','privacy','text')+(saved.length+visited.length+tripsSaved.length+db.routes.length?btn('Clear Passport','clearPassport','text'):'')+'</div>'+
 '<div class="stats">'+[[saved.length+tripsSaved.length,'Saved places'],[visited.length,'Visited'],[db.routes.length,'Routes']].map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div>'+
 (tripsSaved.length?stationCards(tripsSaved):'')+
 '<div class="panel"><h3>Travel stamps · '+visited.length+'</h3>'+(visited.map(p=>btn(p.name,'place:'+p.id,'stamp')).join(' ')||'<p>Open a place and mark it visited to collect your first stamp.</p>')+'</div>'+
 (db.routes.length?'<div class="panel"><h3>My routes</h3>'+db.routes.map(([a,b,m],i)=>'<div class="row between savedRoute">'+btn(a+' → '+b+' · '+m,'passportRoute:'+i,'text')+btn('Remove','removeRoute:'+i,'text','Remove '+a+' to '+b)+'</div>').join('')+'</div>':'')+
 '<h2>Saved places</h2>'+(saved.length?cards(saved):btn('Explore Delhi NCR','nav:Discover','primary'))
}
function her(){
 const contacts=[['Emergency · India','112'],['Women’s helpline · Delhi','1091'],['Delhi Metro · charges apply','155370'],['CISF Metro security','155655']]
 return '<div class="assistance"><div class="eyebrow">'+icon('Her')+' Delhi NCR</div><h1>MetroMitra Her</h1><p>Call opens your device’s calling app where supported. You can also copy a number.</p></div><div class="helplines">'+contacts.map(([t,n])=>`<div class="contact"><div>${t}<strong>${n}</strong></div><div class="row">${btn('Copy','copy:'+n,'','Copy '+n)}<a class="btn" href="tel:${n}" aria-label="Call ${n}">Call</a></div></div>`).join('')+'</div><p>Local services may differ in Noida and Gurugram.</p><div class="row wrap"><a href="https://112.gov.in/">112 India ↗</a><a href="https://traffic.delhipolice.gov.in/en/helpline-number">Delhi Police ↗</a><a href="https://delhimetrorail.com/emergency-helpline-numbers">DMRC ↗</a></div>'
}
function render(){
 const name=page()
 document.title=(name==='Getaways'?'Places by station':name==='Tourism'?'Delhi by metro':name)+' · MetroMitra'
 $('header').innerHTML=btn('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#164b3d"/><path d="M8 29V11L20 24L32 11V29" stroke="#fff6de" fill="none" stroke-width="3"/><circle cx="20" cy="24" r="3.5" fill="#ff975d"/></svg>MetroMitra','nav:Discover','brand')+'<button class="menu" aria-controls="navigation" aria-expanded="false" data-act="menu">Menu '+icon('down')+'</button><nav id="navigation">'+tabs.map(t=>btn((t==='Her'?icon(t):'')+t,'nav:'+t,name===t?'active':'')).join('')+'</nav><div class="tag">'+icon('pin')+' Delhi NCR</div>'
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
 if(k==='menu'){
  const button=$('.menu')
  button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')==='true'?'false':'true')
  return
 }
 if(k==='openTrips'){
   Object.assign(tripFilters,{query:getaways.find(p=>p.id===+v)?.name||'',city:''})
   return go('Getaways')
 }
 if(k==='saveTrip'&&getaways.some(p=>p.id===+v)){
   const index=db.trips.indexOf(+v)
   if(index<0)db.trips.push(+v)
   else db.trips.splice(index,1)
   persist()
   if(page()==='Passport')return render()
   const button=e.target.closest('button')
   button.textContent=index<0?'✓ Saved':'Save'
   button.setAttribute('aria-pressed',String(index<0))
   return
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
   modal.innerHTML=closeBar('Clear Passport?')+'<p>Remove all saved places, visits and routes from this browser? This cannot be undone.</p><div class="row wrap">'+btn('Cancel','close')+btn('Clear all','confirmClear','danger')+'</div>'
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
 if(k==='quick'){s.area='picks';s.filter=v;s.range='All';render();return $('#guide').scrollIntoView()}
 if(k==='passportRoute'){restore(db.routes[+v]);return go('Metro')}
 if(k==='kind'&&!categories.includes(v))return
 if(k==='kind'||k==='localMore'){
  if(k==='kind'){s.kind=v;s.localLimit=8}else s.localLimit+=8
  const y=window.scrollY
  render()
  if(k==='kind')$('#near')?.scrollIntoView()
  else scrollTo(0,y)
  return
 }
 if(k==='tab'){s.area=v;render();return $('#guide').scrollIntoView()}
 if(k==='nav'&&tabs.includes(v))return go(v)
 if(k==='choose')return picker(v)
 if(k==='chooseStation'){
   modal.close()
   if(choosing==='guide'){
     s.localLimit=8;s.kind='All';s.area='picks'
     s.filter='All';s.range='All';changeStation('station',v)
     return $('#guide').scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   }
   changeStation(choosing,v)
   document.querySelector('[data-act="choose:'+choosing+'"]')?.focus?.({preventScroll:true})
   return
 }
 if(k==='close')return modal.close()
 if(k==='more'){const y=window.scrollY;s.limit+=12;render();scrollTo(0,y);return}
 const placeKey=points.has(v)?v:Number(v)
 if(['saved','visited','place','route'].includes(k)&&!validPlace(placeKey))return
 if(k==='closest'&&points.has(v)){s.searchPlace=v;return detail(v)}
 if(k==='place'){
   s.searchPlace=points.has(v)&&modal.open&&$('dialog input')?v:null
   return detail(placeKey)
 }
 if(k==='saved'||k==='visited'){
 const list=db[k],idx=list.indexOf(placeKey)
 if(idx<0)list.push(placeKey);else list.splice(idx,1)
 persist()
 if(page()==='Getaways'&&k==='saved'){
   const button=e.target.closest('button')
   button.textContent=idx<0?'✓ Saved':'Save'
   button.setAttribute('aria-pressed',String(idx<0))
   return
 }
 if(modal.open)detail(placeKey)
 else if(!storageWarning)notice(idx<0?'Saved to Passport':'Removed from Passport')
 }else if(['station','guide','dates','explore'].includes(k)){
 if(v){s.localLimit=8;s.kind='All';s.area='picks';s.station=v;s.filter=k==='dates'?'Dates':'All';s.range='All'}
 if(page()!=='Discover')history.pushState(null,'','#Discover')
 modal.close();render();return $('#guide').scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }else if(k==='route'){
   s.destinationId=placeKey
   s.from=s.station
   s.to=points.has(v)?(s.searchPlace===v?nearest(v):venue(v)).station:discover(s.station).find(p=>p.id===placeKey).station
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
 else if(k==='filter'&&types.includes(v)){s.filter=v;s.limit=12}
 else return
 render()
}
document.onchange=e=>{
 if(e.target.id==='trip-city'){
   tripFilters.city=e.target.value
   $('#tripResults').innerHTML=tripResults()
   return
 }
 const k=e.target.dataset.key;if(!k)return
 if(['from','to','a','b','station'].includes(k))return changeStation(k,e.target.value)
 const choices={range:['All distances','At station','Nearby','Farther'],visits:['2','3','4','5','6','8'],interest:[...types,...categories]}
 if(!Object.hasOwn(choices,k)||!choices[k].includes(e.target.value))return
 s[k]=e.target.value==='All distances'?'All':e.target.value
 render()
}
document.oninput=e=>{
 const k=e.target.id
 if(k==='tripQuery'){tripFilters.query=e.target.value;$('#tripResults').innerHTML=tripResults();return}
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
 if(page()==='Passport'||page()==='Getaways'||page()==='Metro'||page()==='Discover'){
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
openLink()
window.onhashchange=()=>{openLink();modal.close();render();scrollTo(0,0)}
render()
