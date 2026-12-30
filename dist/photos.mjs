import {additionalPhotos} from './additional-photos.mjs'
// Place IDs match core.mjs. Entry 13 is the cover photograph.
export const photos = [
 ['Garden tombs and lawns at Lodhi Garden','Amaninder',2013,'Lodhi_Gardens_on_a_sunny_day.jpg','by-sa/3.0'],
 ['Sandstone arches of Safdarjung’s Tomb','Anthropoligist',2012,'Tomb_of_Safdarjung.jpg','by-sa/3.0'],
 ['Middle Lane, Khan Market','Geoff Stearns',2011,'Middle_lane,_Khan_Market,_New_Delhi.jpg','by/2.0'],
 ['Dilliwale (People of Delhi), a mural by Bhajju Shyam, Lodhi Art District','PLConley',2024,'PLC3651.jpg','by-sa/4.0'],
 ['White colonnades at Connaught Place','Vladislav Bezrukov',2011,'Connaught_Place_New_Delhi.jpg','by/2.0'],
 ['Steps of Agrasen ki Baoli','Slyronit',2014,'Agrasen_ki_Baoli,_New_Delhi.jpg','by-sa/4.0'],
 ['India Gate war memorial','Quintin Soloviev',2026,'India_Gate_(All_India_War_Memorial).jpg','by/4.0'],
 ['A shop on Khari Baoli Road, Chandni Chowk','Bahnfrend',2008,'Chandni_Chowk,_2008_(18).JPG','by-sa/3.0'],
 ['The Red Fort from the plaza','PerSona77',2010,'Delhi_fort.jpg','by-sa/3.0'],
 ['Humayun’s Tomb through the palms','Harvinder Chandigarh',2017,'Tomb_of_Humayun_Delhi,_India_._01.jpg','by-sa/4.0'],
 ['The Lotus Temple lit at night','Vandelizer',2006,'LotusDelhi.jpg','by/2.0'],
 ['Qutub Minar seen from the grounds','Wasir kasab',2022,'Qutb_Minar_2022.jpg','by/4.0'],
 ['Walkway in the Hauz Khas Complex','Join2manish',2015,'Hauz_Khas_Complex.JPG','by-sa/4.0'],
 ['Delhi Metro Airport Express train','Delhi Metro Rail Corporation',2020,'Delhi_Metro_Airport_Express.jpg','by-sa/4.0']
,
 ...[["Dilli Haat INA", "JyotiPN", 2026, "Dilli_Haat_-_INA.jpg", "by-sa/4.0"],
 ["DLF Mall of India", "Kishy-edits", 2024, "DLF_Mall_of_India_%2841791%29.jpg", "by-sa/4.0"],
 ["DLF CyberHub", "Pithwilds", 2013, "Gurgaon_CyberHub.jpg", "by-sa/3.0"],
 ["Jama Masjid", "Bikashrd", 2008, "Jama_Masjid_-_In_the_Noon.jpg", "by-sa/4.0"],
 ["Jawaharlal Nehru Stadium", "null0", 2010, "Jawaharlal_Nehru_Stadium_CWG_opening_ceremony.jpg", "by/2.0"],
 ["Select CITYWALK", "KuwarOnline", 2013, "SelectCityWalkMall.jpg", "by-sa/3.0"],
 ["Sunder Nursery", "Gryffindor", 2019, "Sunder_Nursery_Sep-2019.jpg", "by-sa/4.0"],
 ["National Crafts Museum", "Anilbhardwajnoida", 2012, "%E0%A4%B6%E0%A4%BF%E0%A4%B2%E0%A5%8D%E0%A4%AA_%E0%A4%B8%E0%A4%82%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%B9%E0%A4%BE%E0%A4%B2%E0%A4%AF_%E0%A4%95%E0%A4%BE_%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%85%E0%A4%B6_%E0%A4%A6%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B0.jpg", "by-sa/3.0"],
 ["National Rail Museum", "Bruno Corpet (Quoique)", 2010, "National-Rail-Museum-Entr%C3%A9e.JPG", "by-sa/3.0"],
 ["Swaminarayan Akshardham", "Swaminarayan Sanstha", 2007, "New_Delhi_Temple.jpg", "by-sa/3.0"],
 ["National Gallery of Modern Art", "Pardeep", 2011, "Jaipur_House_Delhi.jpg", "by-sa/3.0"],
 ["Raj Ghat", "Humayunn Niaz Ahmed Peerzaada from Mumbai, India", 2008, "Gandhi_Memorial.jpg", "by-sa/2.0"],
 ["Jantar Mantar", "AKS.9955", 2016, "Jantar_Mantar%2C_New_Delhi_%28Misra_Yantra%29.jpg", "by-sa/4.0"],
 ["Garden of Five Senses", "Sanskari", 2015, "Sun_clock_inside_the_Garden_of_Five_Senses.jpg", "by-sa/4.0"],
 ["Sarojini Nagar Market", "Kishy-edits", 2025, "Sarojini_Nagar_Market.jpg", "by-sa/4.0"],
 ["Sanjay Lake", "ArmouredCyborg", 2016, "Sanjay_Lake.jpg", "by-sa/4.0"],
 ["Yashobhoomi Exhibition Hall", "Ayush Raj", 2025, "Yashobhoomi_%E2%80%93_India_International_Convention_and_Expo_Centre%2C_Delhi.jpg", "by-sa/4.0"],
 ["Deer Park, Hauz Khas", "Tarun4u", 2018, "Group_of_deer_in_the_deer_park.jpg", "by-sa/4.0"],
 ["Arun Jaitley Stadium", "Paramgoel", 2023, "Arun_Jaitley_Stadium_during_World_Cup_2023.jpg", "by-sa/4.0"],
 ["Gandhi Smriti", "Gaurav Vaidya (User:Gaurav)", 2009, "Birla_HouseGandhi_Smriti%2C_New_Delhi.jpg", "by/2.0"],
 ["Purana Qila", "Airknight at English Wikipedia", 2008, "Purana_Qila_01.jpg", "by/3.0"],
 ["National Zoological Park", "J. Miers - User: (WT-shared) Jtesla16 at wts wikivoyage", 2009, "NZP_Delhi.jpg", "by-sa/4.0"],
 ["National Science Center", "Biswarup Ganguly", 2014, "National_Science_Centre_-_New_Delhi_2014-05-06_0695-0700_Compress.JPG", "by/3.0"],
 ["National Charkha Museum", "Sushma_Sharma", 2019, "National_Charkha_mesusum_..jpg", "by-sa/3.0"],
 ["Shanker's International Doll Museum", "Shamikhfaraz", 2009, "ShankarsInternationalDollsMuseum.jpg", "by/3.0"],
 ["Imperial Hotel", "Boris Anthony", 2006, "Imperial_Hotel%2C_Delhi.jpg", "by/2.0"],
 ["Ambience Mall", "Manjeet SIngh", 2014, "Mango_atrium_at_Ambience_Mall%2C_Gurgaon.jpg", "by-sa/4.0"],
 ["Brown hawk-owl at Asola Bhatti Wildlife Sanctuary","Koshy Koshy",2018,"Brown_Hawk_Owl_%2840522136102%29.jpg","by/2.0"],
 ["Tughlaqabad Fort","Rangan Datta Wiki",2017,"Tuglagbad_Fort_Panorama.jpg","by-sa/4.0"],
 ["Chhatarpur Temple","Sujit kumar",2006,"Chattarpur_Temple.jpg","by-sa/4.0"],
 ["Yamuna at Okhla Bird Sanctuary","Amit.pratap1988",2014,"View_of_yamuna_from_okhla_bird_sanctuary.jpg","by-sa/3.0"],
 ["Janpath Market", "Wasted Time R", 2006, "CrossingJanpath.jpg", "Public domain"],
 ["Jhandewalan Devi Mandir", "Ashish Bhatnagar", 2009, "Jhandewali_Devi_Mandir%2C_Delhi_by_Ashish05.jpg", "Public domain"],
 ["Kalkaji Mandir", "Kalkama", "uploaded 2006", "Kalkaji-shrine.jpg", "Public domain"],
 ["National Museum", "Miya.m", 2009, "India_national_museum_01.jpg", "by-sa/3.0"],
 ["Nehru Planetarium", "Analizer", 2012, "Nehru_Planetarium_Entrance_Stone.jpg", "by-sa/3.0"],
 ["National War Memorial", "Ministry of Defence", 2020, "Amar_Chakra%2C_National_War_Memorial%2C_New_Delhi_%28cropped%29.jpg", "GODL-India"],
 ["Gurudwara Bangla Sahib", "Ken Wieland", 2009, "Front_view_of_Gurudwara_Bangla_Sahib%2C_Delhi.jpg", "by-sa/2.0"],
 ["National Gandhi Museum", "Shilpa Agarwal", 2009, "Entrance_of_National_Gandhi_Museum%2C_Raj_Ghat%2C_New_Delhi.jpg", "by/2.0"]]
, ...additionalPhotos
].map(([alt,author,year,file,license],id)=>({
 alt,author,year,src:'photos/'+id+'.webp',
 original:'https://commons.wikimedia.org/wiki/File:'+file,
 license:license==='FAL'?'https://artlibre.org/licence/lal/en/':
  license==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':
  license==='Public domain'?'https://commons.wikimedia.org/wiki/File:'+file:
  license==='GODL-India'?'https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf':
  'https://creativecommons.org/licenses/'+license+'/',
 label:!license.includes('/')?license:'CC '+license.replace('/',' ').toUpperCase()
}))

export function credit(id){
 const p=photos[id]
 return `<a href="${p.original}" target="_blank" rel="noopener noreferrer">${p.author} · ${p.year}</a> · <a href="${p.license}" target="_blank" rel="noopener noreferrer">${p.label}</a>`
}
