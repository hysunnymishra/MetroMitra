import {interests} from './interests.mjs'
import {photos} from './photos.mjs'

const stations={
 'Kashmere Gate':103,'Noida Sector 18':104,'Millennium City Centre Gurugram':105,
 'Rithala':106,'Vasant Vihar':107,'Saket':108,'Nehru Place':109,'Rajouri Garden':110,
 'Noida City Centre':111,'Dwarka Sector 14':112,'Green Park':113,'Delhi Gate':116,
 'Mandi House':117,'Netaji Subhash Place':118,'Hauz Khas':119
}
// A photograph of an area or an activity must never imply it shows a branch.
export const covers={coffee:94,history:55,green:20,food:87,markets:66,street:99,
 art:24,movies:81,games:82,faith:10,shows:85,events:32}

const venue={
 1056:53,1057:54,1060:55,1061:56,1062:57,1063:58,1065:59,1067:60,
 1088:91,1091:62,1097:63,1098:64,1101:65,1104:66,1105:67,1111:68,
 1119:69,1136:70,1163:93,1164:75,1165:76,1169:77,1175:92,1176:78,
 1177:101,1179:79,1180:80,1223:83,1243:84
}
const area={
 1006:[2,'Khan Market'],1008:[2,'Khan Market'],1009:[21,'Crafts Museum'],
 1010:[4,'Connaught Place'],1014:[12,'Hauz Khas'],1020:[17,'Jama Masjid'],
 1026:[3,'Lodhi Colony'],1032:[16,'CyberHub'],1043:[4,'Connaught Place'],
 1048:[16,'CyberHub'],1064:[53,'Mehrauli'],1073:[4,'Connaught Place'],
 1075:[61,'Teen Murti'],1106:[8,'Red Fort'],1107:[67,'Karol Bagh'],
 1122:[17,'Jama Masjid'],1139:[7,'Old Delhi'],1157:[40,'Ambience Mall'],
 1158:[15,'DLF Mall of India'],1168:[75,'Triveni Kala Sangam'],
 1183:[19,'Select CityWalk'],1192:[15,'DLF Mall of India'],1195:[40,'Ambience Mall'],
 1206:[4,'Connaught Place'],1244:[12,'Hauz Khas']
}
const examples={
 1001:100,1002:94,1003:102,1005:95,1007:96,1012:102,1013:95,1016:94,
 1029:100,1039:96,1079:24,1086:0,1087:20,1089:91,1093:62,1094:44,
 1096:91,1138:73,1140:72,1142:70,1144:71,1145:74,1146:71,1147:89,
 1151:114,1153:82,1155:86,1167:98,1181:92
}
const samples={
 coffee:[94,95,102,100],food:[87,89,71],street:[88,99,72,74],
 movies:[81,97],markets:[14,28,66,45,67],green:[0,20,91],faith:[10,23,51],
 history:[8,55,58],art:[24,48,21],games:[82,86],shows:[90,85],events:[32,18]
}

const groupOf=new Map(interests.flatMap(g=>g.categories.map(c=>[c,g.key])))
export function cardImage(p){
 const exact=p.photo??venue[p.id]
 if(exact!=null)return {id:exact}
 if(area[p.id]){
  const [id,label]=area[p.id]
  return {id,context:'Area · '+label}
 }
 const group=groupOf.get(p.category)
 const station=stations[p.station]
 if(station&&!examples[p.id]&&['games','movies','faith','history','markets','art'].includes(group)){
  return {id:station,context:'Metro · '+p.station}
 }
 const pool=p.category==='Mall'?[15,19,40,83]:p.category==='Bakery'?[100]:
  ['Theatre','Auditorium'].includes(p.category)?[77,76]:
  p.category==='Live music'?[90]:p.category==='Nightclub'?[85]:
  p.category==='Cinema'&&!p.name.includes('PVR')?[115,97]:samples[group]
 const id=examples[p.id]??pool[p.id%pool.length]
 return {id,context:'Example · '+photos[id].alt}
}
