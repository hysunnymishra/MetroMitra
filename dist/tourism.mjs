// Delhi Tourism metro itinerary, retrieved 2026-12-30. Keep source labels for lookup.
export const sourceURL = 'https://www.delhitourism.gov.in/itinerary/metro_itinerary.html'
export const groups = [
  {"station": "Chandni Chowk", "sourceName": "Chandni Chowk", "sights": ["Digambar Jain Temple", "Fatehpuri Masjid", "Gauri Shankar Temple", "Jama Masjid", "Red Fort", "Sis Ganj Gurudwara", "Salim Garh Fort"]},
  {"station": "Rajiv Chowk", "sourceName": "Rajiv Chowk", "sights": ["Connaught Place", "Baba Kharak Singh Marg State Emporiums", "Bangla Sahib Gurudwara", "Hanuman Mandir", "Jantar Mantar", "Janpath", "Laxmi Narayan Mandir"]},
  {"station": "New Delhi", "sourceName": "New Delhi", "sights": ["Shankar’s International Dolls Museum"]},
  {"station": "Central Secretariat", "sourceName": "Central Secretariat", "sights": ["India Gate", "Rashtrapati Bhawan", "Parliament House", "Indira Gandhi Memorial", "Jawaharlal Nehru Memorial", "Lodhi Garden", "National Gallery of Modern Art", "National Museum", "National Zoological Park", "Nehru Planetarium", "Purana Qila", "Safdarjung's Tomb", "Sanskriti Museum", "National Rail Museum"]},
  {"station": "Qutub Minar", "sourceName": "Qutab Minar", "sights": ["Qutab Minar", "Garden of Five Senses"]},
  {"station": "Chhatarpur", "sourceName": "Chattarpur", "sights": ["Chattarpur Temple"]},
  {"station": "Nehru Place", "sourceName": "Nehru Place", "sights": ["ISKON Temple", "Kalkaji Temple", "Lotus Temple"]},
  {"station": "Tughlakabad", "sourceName": "Tughlakabad", "sights": ["Tughlaqabad Fort"]},
  {"station": "Patel Chowk", "sourceName": "Patel Chowk", "sights": ["National Philatelic Museum", "Metro Museum"]},
  {"station": "Khan Market", "sourceName": "Khan Market", "sights": ["India International Centre", "Khan Market"]},
  {"station": "Akshardham", "sourceName": "Akshardham", "sights": ["Akshardham Temple"]},
  {"station": "Supreme Court", "sourceName": "Pragati Maidan", "sights": ["Crafts Museum", "Humayun's Tomb", "National Science Centre"]},
  {"station": "Rithala", "sourceName": "Rithala", "sights": ["Adventure Island"]}
]

const names = {
  'ISKON Temple':'ISKCON Temple, East of Kailash',
  'Qutab Minar':'Qutub Minar',
  'Chattarpur Temple':'Chhatarpur Temple',
  'Hanuman Mandir':'Hanuman Mandir, Connaught Place',
  'Salim Garh Fort':'Salimgarh Fort',
  'Laxmi Narayan Mandir':'Laxmi Narayan Mandir (Birla Mandir)',
  'Sanskriti Museum':'Sanskriti Museums, Anandagram',
  'Digambar Jain Temple':'Shri Digambar Jain Lal Mandir'
}

const key = text => text.toLowerCase().replace(/[^a-z0-9]/g,'')
export const attractions = groups.flatMap(({station,sourceName,sights}) =>
  sights.map(title => {
    const name = names[title] || title
    const map = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+', Delhi, India')
    return {station,sourceName,title,name,map}
  })
)

export function findSights(query='',includeStations=true){
  const q=key(query)
  if(!q)return query.trim()?[]:attractions
  return attractions.filter(p=>[p.name,p.title,...(includeStations?[p.station,p.sourceName]:[])].some(v=>key(v).includes(q)))
}
