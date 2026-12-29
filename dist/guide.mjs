// Keep this order stable. Saved place IDs continue after the 13 original entries.
// Gate numbers are directional hints from independent station pages, not a measurement.
const nmrc='https://www.nmrcnoida.com/Passenger-Information/Places-of-Interest'
const guide=slug=>'https://metroyatra.com/delhi-metro/'+slug+'-metro-station-delhi'
const overrides={
 'Airport (T-3)':'airport-t3','Belvedere Towers':'belvedere-towers-gurugram',
 'Brig. Hoshiar Singh':'brigadier-hoshiar-singh','Cyber City':'cyber-city-gurugram',
 'Depot Station':'depot','Dr. Baba Saheb Ambedkar Hospital':'rohini-west',
 'East Vinod Nagar-Mayur Vihar-II':'east-vinod-nagar-mayur-vihar-phase-2',
 'I.P. Extension':'ip-extension','IIT':'iit-delhi','Knowledge Park II':'knowledge-park-2',
 'M.G. Road':'mg-road','Madhuban Chowk':'madhuban-chowk-pitampura',
 'Mayur Vihar-I':'mayur-vihar-phase-1','Millennium City Centre Gurugram':'millennium-city-centre-huda-city-centre-gurugram',
 'Moulsari Avenue':'moulsari-avenue-gurugram','Nanaksar - Sonia Vihar':'sonia-vihar',
 'Noida Sector 50':'rainbow-noida-sector-50','NSEZ':'nsez-noida-special-economic-zone',
 'Qutub Minar':'qutab-minar','R.K. Puram':'rk-puram','Rohini':'rohini-east',
 'Sarai Kale Khan - Nizamuddin':'sarai-kale-khan-hazrat-nizamuddin','Sector 28':'faridabad-sector-28',
 'Seva Teerth':'seva-teerth-udyog-bhawan','Shri Ram Mandir Mayur Vihar':'shree-ram-mayur-vihar-mandir-mayur-vihar-pocket-1',
 'Sikanderpur':'sikanderpur-gurugram','Tughlakabad':'tughlakabad-station'
}
export function stationGuide(station){
 if(['Haiderpur Village','Uttari Pitampura - Prashant Vihar'].includes(station))return null
 const suffix=/^Phase |^Sector (42|53|54|55)/.test(station)?'-gurugram':''
 return guide(overrides[station]||station.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+suffix)
}
export function locality(station){
 if(['Pari Chowk','Knowledge Park II','GNIDA Office','Alpha 1','Delta 1','Depot Station'].includes(station))return 'Greater Noida'
 if(/^Noida /.test(station)||['NSEZ','Okhla Bird Sanctuary','Botanical Garden','Golf Course'].includes(station))return 'Noida'
 if(/Gurugram|^Phase |^Sector (42|53|54|55)/.test(station)||['M.G. Road','IFFCO Chowk','Sikanderpur','Guru Dronacharya','Belvedere Towers','Cyber City','Moulsari Avenue'].includes(station))return 'Gurugram'
 if(['Sarai','NHPC Chowk','Mewala Maharajpur','Sector 28','Badkal Mor','Old Faridabad','Neelam Chowk Ajronda','Bata Chowk','Escorts Mujesar','Sant Surdas (Sihi)','Raja Nahar Singh (Ballabhgarh)'].includes(station))return 'Faridabad'
 if(['Kaushambi','Vaishali','Shaheed Nagar','Raj Bagh','Major Mohit Sharma Rajendra Nagar','Shyam Park','Mohan Nagar','Arthala','Hindon River','Shaheed Sthal (New Bus Adda)'].includes(station))return 'Ghaziabad'
 if(['Pandit Shree Ram Sharma','Bahadurgarh City','Brig. Hoshiar Singh'].includes(station))return 'Bahadurgarh'
 return 'Delhi'
}
export function nearbyLink(station,kind){
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(kind+' near '+station+' Metro Station, '+locality(station)+', India')
}
export function reference(p){
 const gate=p.gate||({'Ansal Crown Plaza':2,'Crown Interiorz Mall':3,'Lotus Temple':2,'Red Fort':4,'Hauz Khas Village':3,'India Gate':3,'Chandni Chowk':5})[p.name]
 return gate?{gate,side:p.side||p.name,source:stationGuide(p.station),independent:true,reviewed:'2026-12-29'}:null
}
export const additions=[
 ['Noida Sector 18','DLF Mall of India','Shopping',2,'DLF Mall'],
 ['Noida Sector 18','Atta Market','Shopping',1],
 ['Noida Sector 18','The Great India Place','Shopping',2,'GIP'],
 ['Cyber City','DLF CyberHub','Food',1,'Cyber Hub Road'],
 ['Noida Sector 50','Meghdootam Park','Nature',null,null,nmrc],
 ['Noida Sector 101','Ved Van Park','Nature',null,null,nmrc,'Noida Sector 76'],
 ['Noida Sector 137','Biodiversity Park','Nature',null,null,nmrc],
 ['Knowledge Park II','India Expo Centre & Mart','Art',null,null,nmrc],
 ['Pari Chowk','Ansal Plaza','Shopping',null,null,'https://yometro.com/metro-station-near-ansal-plaza-greater-noida'],
 ['IFFCO Chowk','Leisure Valley Park','Nature',null,null,'https://www.lonelyplanet.com/points-of-interest/leisure-valley-park/1614069'],
 ['IFFCO Chowk','Galleria Market','Shopping',null,null,'https://yometro.com/metro-station-near-galleria-market-gurgaon'],
 ['Sarai','Crown Interiorz Mall','Shopping',null,null,'https://yometro.com/metro-station-near-crown-interiorz-mall-faridabad'],
 ['Bata Chowk','Eldeco Mall','Shopping',1],
 ['Bhajanpura','Bhajanpura Market','Shopping',1],
 ['Bhalaswa','Bhalswa Lake','Nature',2],
 ['Brig. Hoshiar Singh','Chaudhary Devi Lal Park','Nature',1],
 ['Chandni Chowk','Town Hall','Heritage',1],
 ['Chandni Chowk','Khari Baoli','Shopping',5],
 ['Chirag Delhi','Jahanpanah City Forest','Nature',5],
 ['Deepali Chowk','Prachin Mahakali Mandir','Heritage',2],
 ['Delhi Gate','Arun Jaitley Stadium','Sports',5],
 ['Delhi Gate','Ambedkar Stadium','Sports',4],
 ['Dilli Haat INA','Dilli Haat INA','Shopping',1],
 ['Dilli Haat INA','INA Market','Shopping',2],
 ['Durgabai Deshmukh South Campus','San Martin Park','Nature',2],
 ['Dwarka Sector 12','City Centre Mall','Shopping',2],
 ['Dwarka Sector 13','Reliance Mall','Shopping',2],
 ['Ghevra','Shri Vaishno Devi Mandir, Neelwal','Heritage',1],
 ['Green Park','Deer Park, Hauz Khas','Nature',3],
 ['Green Park','Siri Fort Auditorium','Art',2],
 ['Green Park','Hauz Khas Market','Shopping',2],
 ['Hindon River','Sai Upvan Temple','Heritage',2],
 ['IIT','SDA Market','Food',2],
 ['IIT','Rose Garden, IIT Delhi','Nature',1],
 ['Lal Quila','Gauri Shankar Mandir','Heritage',1],
 ['Lal Quila','Old Lajpat Rai Market','Shopping',2],
 ['Jama Masjid','Jama Masjid','Heritage',2],
 ['Janpath','Janpath Market','Shopping',2],
 ['Janpath','Central Cottage Industries Emporium','Shopping',3],
 ['Jhandewalan','Jhandewalan Devi Mandir','Heritage',1],
 ['Jhandewalan','Hanuman Mandir, Jhandewalan','Heritage',3],
 ['JLN Stadium','Jawaharlal Nehru Stadium','Sports',3,'Stadium entrance 2'],
 ['Kalkaji Mandir','Kalkaji Mandir','Heritage',2],
 ['Kanhaiya Nagar','Tota Ram Bazaar','Shopping',1],
 ['Kirti Nagar','Kirti Nagar Furniture Market','Shopping',1],
 ['Krishna Nagar','Krishna Nagar Market','Shopping',1],
 ['Lajpat Nagar','Lajpat Nagar Central Market','Shopping',2],
 ['Maharaja Surajmal Stadium','Maharaja Surajmal Stadium','Sports',2],
 ['Malviya Nagar','Select CITYWALK','Shopping',3],
 ['M.G. Road','DT City Centre Mall','Shopping',1],
 ['M.G. Road','MGF Metropolitan Mall','Shopping',2],
 ['Mohan Nagar','World Square Mall','Shopping',1],
 ['Moti Nagar','Moti Nagar Market','Shopping',1],
 ['Munirka','Munirka Market','Shopping',3],
 ["Moulsari Avenue","Ambience Mall","Shopping",null,null,"https://ambiencegroup.in/mall/ambience-mall-gurugram"],
 ["JLN Stadium","Sunder Nursery","Nature",null,null,"https://www.delhitourism.gov.in/entertainment/sunder_nursery.html"],
 ["Supreme Court","National Crafts Museum","Art",null,null,"https://www.nationalcraftsmuseum.nic.in/plan-your-visit"],
 ["Sir M. Vishweshwaraiah Moti Bagh","National Rail Museum","Heritage",null,null,"https://delhigpt.in/blog/national-rail-museum-ticket-price-timings"],
 ["Akshardham","Swaminarayan Akshardham","Heritage",null,null,"https://delhitourism.gov.in/tourist_place/ak_visitors_info.html"],
 ["Khan Market","National Gallery of Modern Art","Art",null,null,"https://yometro.com/metro-station-near-national-gallery-of-modern-art-delhi"],
 ["Kaushambi","Pacific Mall, Sahibabad","Shopping",null,null,"https://yometro.com/metro-station-near-pacific-mall-ghaziabad"],
 ["Noida Sector 18","Worlds of Wonder","Sports",null,null,"https://trainlivestatus.com/near/worlds-of-wonder-noida"],
 ["Neelam Chowk Ajronda","Ansal Crown Plaza","Shopping",null,null,"https://yometro.com/metro-station-near-ansal-crown-plaza-faridabad"],
 ["Guru Dronacharya","Aravalli Biodiversity Park","Nature",null,null,"https://assets.magucho.com/company/cb6cc3a0-0f8d-4fc6-a25a-cbc8072b7fdf/asset-docs/aravalli-biodiversity-par-1742196087917.pdf#page=6"],
 ["Delhi Aerocity","Worldmark Aerocity","Food",null,null,"https://worldmarkdelhincr.com/"],
 ["Delhi Gate","Raj Ghat","Heritage",null,null,"https://rajghat.gov.in/contact-us"],
 ['Nehru Place','Nehru Place Market','Shopping',2],
 ['New Delhi','Kamla Market','Shopping',3],
 ['Nirman Vihar','V3S Mall','Shopping',1],
 ['Noida City Centre','Logix City Center Mall','Shopping',3],
 ['Noida Sector 52','VDS Market','Shopping',3],
 ['Okhla NSIC','NSIC Exhibition Complex','Art',2],
 ['Old Faridabad','EF3 Mall','Shopping',3],
 ['Patel Chowk','Jantar Mantar','Heritage',2],
 ['Punjabi Bagh West','ISKCON Punjabi Bagh','Heritage',1],
 ['Rajiv Chowk','Palika Bazaar','Shopping',6],
 ['Rajouri Garden','TDI Mall','Shopping',4],
 ['Rajouri Garden','Janta Market','Shopping',8],
 ['Ramakrishna Ashram Marg','Gole Market','Shopping',3],
 ['R.K. Puram','R.K. Khanna Tennis Stadium','Sports',1],
 ['Saket','Garden of Five Senses','Nature',2],
 ['Sarojini Nagar','Sarojini Nagar Market','Shopping',1],
 ['Shahdara','Parsvnath Mall','Shopping',1],
 ['Shaheed Nagar','Shani Dev Mandir','Heritage',1],
 ['Shastri Nagar','Shastri Nagar Market','Shopping',2],
 ['Shastri Park','Gandhi Nagar Market','Shopping',1],
 ['Sikanderpur','Sahara Mall','Shopping',1],
 ['Subhash Nagar','Pacific Mall, Tagore Garden','Shopping',2],
 ['Tikri Kalan','Shirdi Sai Temple, Tikri Kalan','Heritage',1],
 ['Tilak Nagar','Tilak Nagar Central Market','Shopping',1],
 ['Tis Hazari','Sadar Bazaar','Shopping',1],
 ['Trilokpuri-Sanjay Lake','Sanjay Lake','Nature',1],
 ['Vasant Vihar','Vasant Lok Market','Food',3],
 ['Yashobhoomi Dwarka Sector 25','Yashobhoomi Exhibition Hall','Art',1,'Exhibition hall subway']
].map(([station,name,type,gate,side,source,alternate])=>({
 station,name,type,gate,side,alternate,source:source||stationGuide(station),
 date:['Food','Nature','Art'].includes(type)||/Dilli Haat|Mall of India|Galleria/.test(name),
 desc:({
  Nature:'Check the entry point and daylight hours before planning a walk.',
  Shopping:'Check which shops are open before making a special trip.',
  Heritage:'Check visitor hours and any photography or dress restrictions.',
  Sports:'Check the event calendar, ticket and entrance before travelling.',
  Art:'Check the programme and admission requirements before visiting.',
  Food:'Choose a café or restaurant on the map and check opening hours.'
 })[type]
}))
