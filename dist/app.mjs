import {exitFor,walkLink} from './exits.mjs'
import {lines,stations,paths,meet,places,discover,itinerary} from './core.mjs'
const $=q=>document.querySelector(q),modal=$('dialog')
const icons={pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',arrow:'M3 12H21M14 5L21 12L14 19',down:'M6 9L12 15L18 9',save:'M6 3H18V21L12 17L6 21Z',Dates:'M12 21L3 12C-3 3 8 0 12 7C16 0 27 3 21 12Z',Nature:'M3 21L15 10M6 18C-2 5 14 7 21 3Q21 23 6 18',Food:'M3 5H17V13Q17 18 12 18H8Q3 18 3 13ZM17 6Q25 6 20 12H17M3 21H19',Heritage:'M2 8L12 2L22 8ZM5 11V18M12 11V18M19 11V18M2 21H22',Art:'M3 3H21V21H3ZM3 18L10 10L21 21M17 7H16',All:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',Her:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',train:'M5 18V6Q5 3 9 3H15Q19 3 19 6V18ZM5 12H19M8 18L5 22M16 18L19 22M9 15H8M16 15H15',swap:'M3 8H21L16 3M21 16H3L8 21'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const btn=(label,action,cls='',aria='')=>`<button class="${cls}" data-act="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`
const select=(key,values,val,label)=>`<select aria-label="${label}" data-key="${key}">${values.map(n=>'<option '+(n===val?'selected':'')+'>'+n+'</option>').join('')}</select>`
const tabs=['Discover','Together','Metro','Plan My Day','Passport','Her'],types=['All','Dates','Nature','Heritage','Food','Art']
let s={station:'Jor Bagh',from:'Rajiv Chowk',to:'Jor Bagh',a:'Tughlakabad',b:'Rajiv Chowk',filter:'All',range:'All',hours:'4',interest:'All',mode:'Fastest',pick:'',cost:'',count:'2',round:false,guardian:'',expiry:0}
let db={saved:[],visited:[]},timer
try{Object.assign(db,JSON.parse(localStorage.getItem('mitra1')))}catch{}
function persist(){try{localStorage.setItem('mitra1',JSON.stringify(db))}catch{notice('Storage unavailable. Changes last this session.')}}
function notice(t){$('aside').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('aside').textContent='',2600)}
const page=()=>tabs.find(x=>encodeURIComponent(x)===location.hash.slice(1))||tabs[0]
function go(name){modal.close();location.hash=name;render();scrollTo(0,0)}
const intro=(title,line)=>'<div class="eyebrow">Delhi / '+page()+'</div><h1>'+title+'</h1><p>'+line+'</p>'
function gateHint(p){
 const exit=exitFor(p)
 return exit?'<span class="exitHint">Suggested exit · Gate '+exit.gate+'</span>':'<span class="exitHint unknown">Exit gate unconfirmed</span>'
}
function gateGuide(p){
 const exit=exitFor(p)
 const heading=exit?'Gate '+exit.gate+' · '+exit.side:'Exit gate unconfirmed'
 const note=exit?'Community suggestion. Check station signs for closures.':'Guides disagree. Check station signs or ask staff before exiting.'
 const source=exit?'<a href="'+exit.source+'" target="_blank" rel="noopener">Source · '+exit.reviewed+' ↗</a>':''
 return `<div class="exitGuide"><small>${p.station} · Metro exit</small>
 <strong>${heading}</strong><div>To ${p.name}</div><p>${note}</p>
 <div class="row wrap between"><a href="${walkLink(p)}" target="_blank" rel="noopener">Walking directions ↗</a>${source}</div></div>`
}
function cards(list){return '<div class="grid">'+list.map(p=>`<article>
${btn('<img alt="" src="'+p.id+'.webp"><small>'+p.type+'</small><h3>'+p.name+'</h3><div class="sub">'+icon('train')+' '+p.station+(p.route?' · '+(p.route.legs.length?p.route.legs.length+' stops':'Same station'):'')+'</div>'+gateHint(p),'place:'+p.id,'card')}
${btn(icon('save'),'saved:'+p.id,'save '+(db.saved.includes(p.id)?'saved':''),(db.saved.includes(p.id)?'Unsave ':'Save ')+p.name)}</article>`).join('')+'</div>'+(list.length?'':'<p>No matches here. Try another station or category.</p>')}
function home(){
 let range=['All distances','Nearby','Farther'],list=discover(s.station,s.filter,s.range)
 return `<div class="hero"><section><div class="eyebrow">Delhi city guide</div><h1>Explore Delhi,<br><i>station by station.</i></h1><p>Find date spots, heritage walks and cafés by metro.</p>
 <div class="field">${icon('train')}${btn(s.station+icon('down'),'choose','','Choose station, '+s.station)}${btn('Explore '+icon('arrow'),'explore','primary')}</div></section></div>
 <section class="content" id="guide"><div class="row between heading"><div><div class="eyebrow">Station guide</div><h2>Around ${s.station}</h2></div>${select('range',range,s.range==='All'?range[0]:s.range,'Distance')}</div>
 <div class="filters">${types.map((t,i)=>btn(icon(t)+['All places','Date spots','Nature','Heritage','Food & cafés','Art'][i],'filter:'+t,t===s.filter?'active':'')).join('')}</div>
 ${s.range!=='All'?'<p>Nearby includes guide stations up to two metro stops away. Farther starts at three stops.</p>':''}${cards(list)}</section>`
}
function picker(){
 modal.innerHTML=closeBar('Choose a station')+'<input autofocus placeholder="Search Delhi stations" aria-label="Search Delhi stations"><div id="options"></div>'
 const update=()=>{$('#options').innerHTML=stations.filter(n=>n.toLowerCase().includes($('dialog input').value.toLowerCase().trim())).map(n=>btn(n+icon('arrow'),'station:'+n,'option')).join('')||'<p>No match in this sample network.</p>'}
 $('dialog input').oninput=update;update();modal.showModal()
}
const closeBar=t=>'<div class="row between"><h3>'+t+'</h3>'+btn('✕','close','text','Close')+'</div>'
function detail(id){
 const p=places[id]
 modal.innerHTML=closeBar(p.name)+`<img alt="" src="${p.id}.webp"><small>${p.type} · ${p.station}</small><p>${p.desc}</p>${gateGuide(p)}<div class="row wrap">${btn('Metro route','route:'+p.id,'primary')}<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+', Delhi')}">Open map ↗</a></div><p class="sub">Suggested station only. Check the final walk, hours and entry fees before leaving. Image is illustrative.</p><div class="row wrap">${['saved','visited'].map((k,i)=>btn(db[k].includes(id)?['Unsave','Remove stamp'][i]:['Save place','Mark visited'][i],k+':'+id)).join('')}</div>`
 if(!modal.open)modal.showModal()
}
const colors={Yellow:'#dfaa05',Violet:'#854da3',Blue:'#2676b9',Pink:'#cc6a90',Magenta:'#bd3382'}
function trip(r){
 if(!r.legs.length)return '<p>Already at '+r.n+'. Check the last walk on a map.</p>'
 let legs=[]
 r.legs.forEach((l,i)=>{if(r.legs[i-1]!==l)legs.push({l,start:i});legs.at(-1).end=i+1})
 return `<h3>${r.minutes} min · ${r.legs.length} stops · ${legs.length-1} changes</h3>`+legs.map(({l,start,end})=>`<div class="leg" style="border-color:${colors[l]}"><b>${start?'Change to ':''}${l} Line</b> · ${r.path[start]} → ${r.path[end]}<details><summary>Show ${end-start} stops</summary>${r.path.slice(start+1,end+1).join(' → ')}</details></div>`).join('')
}
const pair=(x,y)=>'<div class="form"><label>'+(x==='a'?'Person A':'From')+select(x,stations,s[x],x==='a'?'Person A':'From')+'</label>'+btn(icon('swap'),'swap:'+x,'','Swap stations')+'<label>'+(x==='a'?'Person B':'To')+select(y,stations,s[y],x==='a'?'Person B':'To')+'</label></div>'
const demo='Demo only · 3 minutes per stop plus 5 per change. Partial network, no live service or fare data.'
function budget(){
 return `<div class="panel"><h3>Fare & group budget</h3><p>Enter a single ticket price from <a href="https://delhimetrorail.com/" target="_blank" rel="noopener">DMRC ↗</a> or a custom amount.</p><div class="row wrap"><label>One-way fare (₹)<input type="number" min="0" step=".01" id="cost" value="${s.cost}" placeholder="Enter fare"></label><label>Travellers<input id="count" type="number" min="1" max="100" value="${s.count}"></label><label><span><input id="round" type="checkbox" ${s.round?'checked':''}> Round trip</span></label></div><h3 id="total"></h3></div>`
}
function calculate(){
 const price=Number(s.cost),n=Number(s.count),total=price*(s.round?2:1)
 $('#total').textContent=!s.cost?'Fare unavailable':price<0||!Number.isInteger(n)||n<1||n>100||!$('#cost').validity.valid?'Check fare and number of travellers':'₹'+(total*n).toFixed(2)+' total · ₹'+total.toFixed(2)+' each'
}
function metro(){
 const place=places[s.destinationId]
 const exit=place?.station===s.to?gateGuide(place):''
 const path=paths(s.from,s.mode!=='Fastest')[s.to]
 return intro('Plan a journey',demo)+pair('from','to')+'<div class="filters">'+['Fastest','Fewest changes'].map(t=>btn(t,'mode:'+t,s.mode===t?'active':'')).join('')+'</div><div class="panel">'+trip(path)+exit+btn('Explore '+s.to,'guide:'+s.to,'primary')+'</div>'+budget()+'<details class="panel"><summary>Explore the demo network</summary>'+Object.entries(lines).map(([l,seq])=>'<div class="leg" style="border-color:'+colors[l]+'"><b>'+l+'</b><br>'+seq.split('|').map(n=>btn(n,'to:'+n,'text').replace('class="text"','style="display:inline;padding:5px" class="text"')).join(' · ')+'</div>').join('')+'</details>'
}
function together(){
 const choices=meet(s.a,s.b).slice(0,4),best=choices.find(x=>x.n===s.pick)||choices[0]
 return intro('Meet in the middle','Compare meeting stations by the longer ride and the gap between arrival times.')+pair('a','b')+'<div class="filters">'+choices.map(c=>btn(c.n+' · '+c.a.minutes+' / '+c.b.minutes+' min','pick:'+c.n,c===best?'active':'')).join('')+'</div><div class="panel"><h2>'+best.n+'</h2>'+['a','b'].map(k=>'<b>From '+s[k]+'</b>'+trip(best[k])).join('')+btn('Find date spots','dates:'+best.n,'primary')+'</div><p>'+demo+'</p>'+split()
}
function split(){return '<div class="panel"><h3>Split a shared expense</h3><div class="row wrap"><label>Total ₹<input type="number" id="expense" min="0" step=".01" placeholder="Enter amount"></label><label>People<input type="number" min="2" max="100" value="2" id="people"></label></div><h3 id="share"></h3></div>'}
function day(){
 const items=itinerary(s.station,+s.hours,s.interest)
 return intro('Plan my day','Each visit gets an hour including local travel. Metro estimates are illustrative. Allow extra time for your return.')+'<div class="row wrap"><label>Start'+select('station',stations,s.station,'Start')+'</label><label>Hours'+select('hours',['2','3','4','5','6','8'],s.hours,'Hours')+'</label><label>Interest'+select('interest',types,s.interest,'Interest')+'</label></div>'+items.map((p,i)=>'<div class="panel"><small>Stop 0'+(i+1)+' · '+p.station+'</small><h2>'+p.name+'</h2>'+trip(p.route)+gateGuide(p)+btn('View place','place:'+p.id)+'</div>').join('')+(items.length?'':'<p>Increase your time or try another interest.</p>')
}
function passport(){
 return intro('My passport','Your collection stays in this browser.')+'<h2>Travel stamps · '+db.visited.length+'</h2>'+(db.visited.map(i=>btn(places[i].name,'place:'+i,'stamp')).join(' ')||'<p>Open a place and mark it visited to collect your first stamp.</p>')+'<h2>Saved places</h2>'+(db.saved.length?cards(db.saved.map(i=>places[i])):btn('Explore Delhi','nav:Discover','primary'))
}
function her(){
 return intro('MetroMitra Her','Delhi assistance. Call opens your device’s calling app where supported. Otherwise copy the number to your phone.')+[['Emergency','112'],['Women’s helpline','1091'],['Delhi Metro · charges apply','155370'],['CISF Metro security','155655']].map(([t,n])=>`<div class="row contact"><div>${t}<br><strong>${n}</strong></div>${btn('Copy','copy:'+n)}<a class="btn" href="tel:${n}" aria-label="Call ${n}">Call</a></div>`).join('')+'<p>Sources · <a href="https://112.gov.in/">112 India</a> · <a href="https://traffic.delhipolice.gov.in/en/helpline-number">Delhi Police</a> · <a href="https://delhimetrorail.com/emergency-helpline-numbers">DMRC</a></p><div class="panel"><h3>Journey Guardian</h3><p>Local check-in demo only. No tracking, notifications or contact sharing.</p>'+(s.guardian==='Active'?s.snapshot+'<p>Demo expires at '+new Date(s.expiry).toLocaleTimeString()+'</p><div class="row wrap">'+btn('Confirm arrival','guard:Arrived','primary')+btn('Revoke','guard:Revoked')+'</div>':'<p>'+s.guardian+'</p>'+pair('from','to')+'<br>'+btn('Start 60-minute demo','guard:Active','primary'))+'</div>'
}
function render(){
 const name=page()
 $('header').innerHTML=btn('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#164b3d"/><path d="M8 29V11L20 24L32 11V29" stroke="#fff6de" fill="none" stroke-width="3"/><circle cx="20" cy="24" r="3.5" fill="#ff975d"/></svg>MetroMitra','nav:Discover','brand')+'<nav>'+tabs.map(t=>btn((t==='Her'?icon(t):'')+t,'nav:'+t,name===t?'active':'')).join('')+'</nav><div class="tag">'+icon('pin')+' Delhi NCR</div>'
 $('main').innerHTML=name==='Discover'?home():'<section class="content narrow">'+[home,together,metro,day,passport,her][tabs.indexOf(name)]()+'</section>'
 if($('#total'))calculate()
}
document.onclick=async e=>{
 const act=e.target.closest('button')?.dataset.act
 if(!act)return
 const [k,v]=act.split(':')
 if(k==='nav')return go(v)
 if(k==='choose')return picker()
 if(k==='close')return modal.close()
 if(k==='place')return detail(+v)
 if(k==='saved'||k==='visited'){
 const list=db[k],idx=list.indexOf(+v)
 if(idx<0)list.push(+v);else list.splice(idx,1)
 persist();if(modal.open)detail(+v);else notice(idx<0?'Saved to Passport':'Removed from Passport')
 }else if(['station','guide','dates','explore'].includes(k)){
 if(v){s.station=v;s.filter=k==='dates'?'Dates':'All';s.range='All'}
 if(page()!=='Discover')history.pushState(null,'','#Discover')
 modal.close();render();return $('#guide').scrollIntoView({behavior:'smooth'})
 }else if(k==='route'){s.destinationId=+v;s.from=s.station;s.to=places[s.destinationId].station;s.cost='';return go('Metro')}
 else if(k==='swap'){if(v==='from')delete s.destinationId;let y=v==='a'?'b':'to';[s[v],s[y]]=[s[y],s[v]];s.pick=''}
 else if(k==='copy'){try{await navigator.clipboard.writeText(v);e.target.textContent='Copied'}catch{prompt('Copy this number',v)}return}
 else if(k==='guard'){s.guardian=v;s.snapshot=s.from+' → '+s.to;s.expiry=Date.now()+3600000}
 else {s[k]=v;if(k==='to'){delete s.destinationId;s.cost='';scrollTo(0,0)}}
 render()
}
document.onchange=e=>{
 const k=e.target.dataset.key;if(!k)return
 s[k]=e.target.value==='All distances'?'All':e.target.value
 if(['a','b'].includes(k))s.pick=''
 if(k==='to')delete s.destinationId
 if(['from','to'].includes(k))s.cost=''
 render()
}
document.oninput=e=>{
 const k=e.target.id
 if(['cost','count','round'].includes(k)){s[k]=k==='round'?e.target.checked:e.target.value;calculate()}
 if(['expense','people'].includes(k)){
 const a=$('#expense'),n=$('#people')
 $('#share').textContent=a.value&&n.value&&a.validity.valid&&n.validity.valid?'₹'+(a.value/n.value).toFixed(2)+' each (approx.)':'Enter an amount and 2–100 people'
 }
}
setInterval(()=>{if(s.guardian==='Active'&&Date.now()>=s.expiry){s.guardian='Expired';if(page()==='Her')render()}},1000)
window.onhashchange=()=>{modal.close();render();scrollTo(0,0)}
render()
