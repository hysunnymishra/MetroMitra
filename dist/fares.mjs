// NMRC published fare facts, observed in effect 2026-12-29.
// No separate start date or open data licence stated. No operator assets copied.
// Estimates only. Recheck the source before updating these thresholds.
export const fareSource='https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table'
export function reducedDay(date=new Date()){
 const india=new Date(date.getTime()+330*60000)
 return india.getUTCDay()===0||[126,815,1002].includes((india.getUTCMonth()+1)*100+india.getUTCDate())
}
export function aquaEstimate(legs,reduced=false,card=false){
 const stops=legs.filter(l=>l==='Aqua').length
 if(!stops||stops>20)return null
 const band=[1,2,6,9,16,20].findIndex(n=>stops<=n)
 const fare=(reduced?[10,10,15,20,30,40]:[10,15,20,30,40,50])[band]
 return {stops,price:fare*(card?9:10)/10,partial:legs.some(l=>l!=='Aqua'&&l!=='Noida skywalk')}
}
