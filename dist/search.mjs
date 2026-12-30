import { stations, stationLines } from './network.mjs'

const aliases = {
  'Supreme Court':['Pragati Maidan'],
  'Millennium City Centre Gurugram':['HUDA City Centre','HUDA City Center','Gurgaon','Gurugram','Millennium City Center'],
  'Seva Teerth':['Udyog Bhawan','Udyog Bhavan'],
  'Dr. Baba Saheb Ambedkar Hospital':['Rohini West','BSA Hospital'],
  'Rohini':['Rohini East'],
  'Madhuban Chowk':['Pitampura','Pitampura metro'],
  'Haiderpur Village':['North Pitampura'],
  'Haiderpur Badli Mor':['Haiderpur Badli Mod'],
  'Dwarka-Kakrola':['Dwarka'],
  'Shri Ram Mandir Mayur Vihar':['Mayur Vihar Pocket 1','Mayur Vihar Pocket I','Shree Ram Mayur Vihar Mandir'],
  'Mayur Vihar-I':['Mayur Vihar 1','Mayur Vihar Phase 1'],
  'Sarai Kale Khan - Nizamuddin':['Hazrat Nizamuddin','NZM'],
  'Qutub Minar':['Qutab Minar','Qutb Minar'],
  'Jharoda Majra':['Jharoda Manjra'],
  'Jagatpur-Wazirabad':['Jagatpur Village'],
  'Kashmere Gate':['Kashmiri Gate','Kashmere','ISBT Kashmere Gate'],
  'Rajiv Chowk':['Rajeev Chowk','Connaught Place','CP','राजीव चौक'],
  'Barakhamba Road':['Barakhamba'],
  'Tughlakabad':['Tughlaqabad','Tuglakabad'],
  'Sikanderpur':['Sikandarpur'],
  'Karkarduma':['Karkardooma'],
  'Chhatarpur':['Chhattarpur','Chatarpur','Chattarpur'],
  'Guru Teg Bahadur Nagar':['GTB Nagar'],
  'Ramakrishna Ashram Marg':['RK Ashram Marg'],
  'JLN Stadium':['Jawaharlal Nehru Stadium'],
  'New Delhi':['NDLS','नई दिल्ली'],
  'Lal Quila':['Lal Qila','Red Fort'],
  'Airport (T-3)':['IGI Airport','Terminal 3','IGI T3','T3'],
  'Terminal 1-IGI Airport':['T1','Airport Terminal 1'],
  'Durgabai Deshmukh South Campus':['Durgabai South Campus','DU South Campus'],
  'Noida City Centre':['Noida City Center','Noida Sector 32'],
  'Botanical Garden':['Botanical','Botanical Garden Noida'],
  'Cyber City':['Cyber Hub','DLF Cyber City'],
  'Moulsari Avenue':['Maulsari','Moulsari Avenue Gurugram'],
  'Knowledge Park II':['Knowledge Park 2'],
  'GNIDA Office':['Greater Noida Authority'],
  'Sector 55-56':['Sector 55 56 Gurugram','Sector 55 Gurgaon'],
  'Chandni Chowk':['Chandani Chowk'],
  'Peeragarhi':['Peera Garhi'],
  'M.G. Road':['MG Road Gurgaon'],
  'Phase 1':['DLF Phase I','DLF Phase 1'],
  'Phase 2':['DLF Phase II','DLF Phase 2'],
  'Phase 3':['DLF Phase III','DLF Phase 3']
}
const normalize = text => text.toLowerCase().replace(/[^\p{L}\p{M}\d]+/gu,' ').trim()
  .replace(/\bsec(?:tor)?(?=\s*\d)/g,'sector ').replace(/\s+/g,' ').trim()
const compact = text => text.replaceAll(' ','')
const index = stations.map(name=>{
  const variants=[name,...(aliases[name]||[])]
  if(stationLines[name].includes('Rapid Metro')||['Guru Dronacharya','M.G. Road','IFFCO Chowk'].includes(name)){
    for(const city of ['Gurgaon','Gurugram'])variants.push(city+' '+name)
  }
  if(stationLines[name].includes('Aqua'))variants.push('Aqua '+name)
  const forms=variants.map(normalize)
  const tokens=forms.map(f=>f.split(' '))
  const initials=tokens.map(words=>words.map(w=>/^\d/.test(w)?w:w[0]).join(''))
  return {name,forms:forms.map(compact),tokens,initials,lines:stationLines[name].map(normalize)}
})
export function searchStations(query){
  const q=normalize(query)
  if(!q)return stations
  const key=compact(q),words=q.split(' ')
  function score({forms,tokens,initials,lines}){
    if(forms[0]===key)return 0
    if(forms.some(v=>v===key))return 1
    if(initials.includes(key))return 2
    if(forms[0].startsWith(key))return 3
    if(tokens.some(t=>words.every(w=>t.some(part=>part.startsWith(w)))))return 4
    if(forms.some(v=>v.includes(key)))return 5
    if(lines.some(l=>l.startsWith(q)))return 6
    return 7
  }
  return index.map(entry=>[entry.name,score(entry)]).filter(([,s])=>s<7)
    .sort((a,b)=>a[1]-b[1]||stationLines[b[0]].length-stationLines[a[0]].length).map(([name])=>name)
}
