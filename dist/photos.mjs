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
].map(([alt,author,year,file,license],id)=>({
 alt,author,year,src:'photos/'+id+'.webp',
 original:'https://commons.wikimedia.org/wiki/File:'+file,
 license:'https://creativecommons.org/licenses/'+license+'/',
 label:'CC '+license.replace('/',' ').toUpperCase()
}))

export function credit(id){
 const p=photos[id]
 return `<a href="${p.original}" target="_blank" rel="noopener noreferrer">${p.author} · ${p.year}</a> · <a href="${p.license}" target="_blank" rel="noopener noreferrer">${p.label}</a>`
}
