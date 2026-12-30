// Continuous outlet simulation. Shared funds, independent restaurant state.
const concepts=[
 {name:'Mamak',openingPrice:1500,sign:'KEDAI KITA',color:'#ef5b40',dark:'#772d29',icon:'☕',menu:[['Teh tarik',1,4,2,0],['Roti canai',2,6,3,0],['Mee goreng',3,9,4,60],['Nasi lemak',4,12,5,140],['Ayam goreng',6,17,6,320],['Tandoori set',9,25,7,750]]},
 {name:'Kopitiam',openingPrice:2200,sign:'KOPI & KAWAN',color:'#538d79',dark:'#244d40',icon:'🍞',menu:[['Kopi O',1,5,2,0],['Kaya toast',2,8,3,0],['Soft boiled eggs',2,9,3,90],['White coffee',3,12,4,180],['Chicken rice',5,18,5,360],['Breakfast set',7,26,6,700]]},
 {name:'Noodle House',openingPrice:3000,sign:'MI HOUSE',color:'#cb8b30',dark:'#704818',icon:'🍜',menu:[['Iced barley',1,4,2,0],['Wantan mee',4,12,4,0],['Curry mee',5,15,5,100],['Pan mee',5,17,5,220],['Laksa',6,21,6,450],['Seafood noodles',10,32,7,850]]},
 {name:'Grill',openingPrice:4200,sign:'BARA GRILL',color:'#a34d62',dark:'#613448',icon:'🍢',menu:[['Limau ice',1,5,2,0],['Chicken satay',4,14,4,0],['Grilled corn',3,11,3,120],['Beef satay',7,23,5,250],['Ikan bakar',10,34,7,500],['Mixed platter',14,46,8,1000]]}
]
// Small concept premiums. Everyday drinks remain inexpensive.
const priceProfiles=[
 {label:'Everyday value',menu:0,upgrade:1},
 {label:'Heritage cafe',menu:.06,upgrade:1.06},
 {label:'Specialist kitchen',menu:.08,upgrade:1.10},
 {label:'Premium casual',menu:.10,upgrade:1.15}
]
concepts.forEach((concept,i)=>{
 concept.profile=priceProfiles[i]
 concept.originalMenu=concept.menu.map(d=>[...d])
 concept.menu=concept.menu.map((d,index)=>{const next=[...d];if(index>0)next[2]+=Math.min(3,Math.round(d[2]*concept.profile.menu));return next})
})
const outletUpgradeCost=(base,o=g)=>Math.round(base*concepts[o.type].profile.upgrade)
const recipeCost=(i,o=g)=>outletUpgradeCost(concepts[o.type].originalMenu[i][2]*5*o.quality[i]**2,o)
const openingCost=type=>concepts[type].openingPrice*empire.outlets.length**2
const SAVE='kedaiEmpire2',LEGACY='kedaiKita1'
function newOutlet(type=0,index=0){return {pricingRevision:1,name:concepts[type].name+' '+(index+1),type,menu:2,prices:concepts[type].menu.map(d=>d[2]),quality:Array(6).fill(1),tables:2,cooks:1,servers:1,chef:0,service:0,brand:0,rush:0,stars:4,heat:0,fever:0,feverReady:false,priorityTable:null,total:0,sales:0,cost:0,wages:0,lost:0,vipDay:-1,orders:Array(12).fill(null),queue:[],street:[],departures:[],comfort:0,supplier:0,floaters:[],event:null,eventIn:180,footTimer:0,notice:'Your starter chef and waiter are on duty.'}}
function freshEmpire(){return {version:2,cash:50,elapsed:0,selected:0,outlets:[newOutlet()],savedAt:Date.now(),offline:null}}
function migrateLegacy(old){
 const e=freshEmpire(),o=e.outlets[0]
 e.cash=Math.max(0,Number(old.cash)||0);e.elapsed=Math.max(0,(old.day||1)-1)*240
 for(const k of ['menu','prices','quality','tables','chef','brand','rush','heat','fever','stars','total','sales','cost','lost'])if(old[k]!=null)o[k]=old[k]
 o.servers=Math.max(1,Math.min(4,old.waiter||1));o.cooks=Math.max(1,Math.min(4,Math.ceil((old.waiter||1)/2)))
 for(let i=1;i<(old.chain||1);i++)e.outlets.push(newOutlet(i%4,i))
 // Retain seated diners and queues, converting manual orders to staff jobs.
 if(Array.isArray(old.orders))old.orders.forEach((order,i)=>{if(!order)return;o.orders[i]={...order,party:order.party||1,items:order.items||[order.k],stage:order.cook===0?'ready':order.cook>0?'cooking':'waiting',life:60,worker:order.cook>0?0:undefined}})
 o.pricingRevision=0;o.queue=old.queue||[];o.notice='Your restaurant is now open 24 hours. A starter crew is included.'
 return e
}
let empire
try{const current=JSON.parse(localStorage.getItem(SAVE));const old=JSON.parse(localStorage.getItem(LEGACY));empire=current?.version===2?current:old?migrateLegacy(old):freshEmpire()}catch{empire=freshEmpire()}
let g,dishes,street,departures,tab=0,frame=0
function ensureProgress(o){
 if(o.pricingRevision!==1){
  const concept=concepts[o.type]
  o.prices=o.prices.map((price,i)=>{
   const previous=concept.originalMenu[i][2],current=concept.menu[i][2],level=o.quality[i]-1
   return price+current-previous+level*(Math.ceil(current/5)-Math.ceil(previous/5))
  })
  o.pricingRevision=1
 }
 o.comfort??=0;o.supplier??=0;o.floaters??=[];o.event??=null;o.eventIn??=120+Math.random()*120;o.feverReady??=false;o.priorityTable??=null
 empire.goalStage??=0;empire.research??=0;empire.offlineLevel??=0
}
function selectContext(o){ensureProgress(o);g=o;dishes=concepts[o.type].menu;street=o.street;departures=o.departures}
selectContext(empire.outlets[empire.selected]||empire.outlets[0])
const gameDay=()=>1+Math.floor(empire.elapsed/240)
const gameHour=()=>Math.floor((empire.elapsed%240)/10)
function mealPeriod(){const h=gameHour();if(g.type===0&&gameDay()%3===0&&h>=20)return'Football night';if(g.type===0&&(h>=21||h<2))return'Late-night rush';if(g.type===1&&h>=6&&h<11)return'Breakfast rush';if(g.type===2&&h>=11&&h<14)return'Lunch rush';if(g.type===3&&h>=18&&h<23)return'Dinner rush';return h<6?'Quiet night':'Regular hours'}
function nextPeak(){const h=gameHour(),start=[21,6,11,18][g.type],label=['Late night','Breakfast','Lunch','Dinner'][g.type];return label+(h<start?' at ':' tomorrow at ')+String(start).padStart(2,'0')+':00'}
function conceptTraffic(type,h=gameHour(),day=gameDay()){
 const base=h<6?.52:h>=11&&h<14||h>=18&&h<21?1.3:1
 if(type===0)return base*(h>=21||h<2?1.7:1)*(day%3===0&&h>=20?1.6:1)
 if(type===1)return base*(h>=6&&h<11?1.85:1)
 if(type===2)return base*(h>=11&&h<14?2.05:1)
 return base*(h>=18&&h<23?1.55:1)
}
const traffic=()=>conceptTraffic(g.type)*(g.event?.kind==='blogger'?1.5:1)
function conceptNote(type=g.type){return ['Late-night crowds; every third game day has a football-night surge after 20:00.','Breakfast crowds from 06:00–11:00; diners turn tables faster.','The lunch rush from 11:00–14:00 brings the biggest crowd.','Dinner from 18:00–23:00 pays 25% more but orders take longer.'][type]}
const count=(n,one,many=one+'s')=>n+' '+(n===1?one:many)
const rm=n=>'RM '+Math.floor(n).toLocaleString('en-MY')
const freeSeat=()=>g.orders.findIndex((o,i)=>i<g.tables&&!o&&!g.orders[i+6])
const seatName=i=>'Table '+(i%6+1)
const duration=()=>10+3*g.rush
const step=i=>Math.ceil(dishes[i][2]/5)
const fair=i=>dishes[i][2]+(g.quality[i]-1)*step(i)
const rejection=i=>Math.min(.9,Math.max(0,(g.prices[i]-fair(i))/fair(i)*1.3))
const wageShare=o=>Math.min(.22,.07+.008*(o.cooks+o.servers))
const say=m=>g.notice=m
const events={
 blogger:{title:'Food blogger visit',detail:'A local food blogger brings 50% more foot traffic for 45 seconds.',duration:45},
 equipment:{title:'Kitchen fault',detail:'Cooking runs at half speed for 60 seconds. Repair now or wait for recovery.',duration:60},
 shortage:{title:'Ingredient shortage',detail:'New orders cost 25% more in ingredients for 60 seconds. Buy emergency stock or wait.',duration:60}
}
function eventCost(o){return Math.round((o.event?.kind==='equipment'?180:240)*(1+o.type*.25)*(1+o.tables*.15))}
function progressionStep(dt){
 for(let i=g.floaters.length-1;i>=0;i--){g.floaters[i].life-=dt;if(g.floaters[i].life<=0)g.floaters.splice(i,1)}
 if(g.event){g.event.left-=dt;if(g.event.left<=0){say(events[g.event.kind].title+' ended. Normal trading resumed.');g.event=null;g.eventIn=180+Math.random()*120}}
 else if(g.total>=20){g.eventIn-=dt;if(g.eventIn<=0){const keys=Object.keys(events),kind=keys[Math.floor(Math.random()*keys.length)];g.event={kind,left:events[kind].duration};say(events[kind].detail)}}
}
function statusOf(o){
 if(o.event)return {text:events[o.event.kind].title,tone:o.event.kind==='blogger'?'good':'alert'}
 if(o.queue.some(w=>(w.patience??40)<10))return {text:'Queue impatient',tone:'alert'}
 if(o.orders.filter(w=>w?.stage==='ready').length>=o.servers+1)return {text:'Service backlog',tone:'warn'}
 if(o.fever>0)return {text:'Fever rush',tone:'good'}
 return {text:'Trading normally',tone:'normal'}
}
const totalGuests=()=>empire.outlets.reduce((n,o)=>n+o.total,0)
const goals=[
 {title:'Neighbourhood favourite',target:100,value:()=>totalGuests(),unit:'guests served',reward:300},
 {title:'A second address',target:2,value:()=>empire.outlets.length,unit:'outlets open',reward:1200},
 {title:'A thousand welcomes',target:1000,value:()=>totalGuests(),unit:'guests served',reward:3000},
 {title:'Taste of Malaysia',target:4,value:()=>new Set(empire.outlets.map(o=>o.type)).size,unit:'different concepts',reward:7000},
 {title:'Regional favourite',target:10000,value:()=>totalGuests(),unit:'guests served',reward:15000},
 {title:'Restaurant group',target:10,value:()=>empire.outlets.length,unit:'outlets open',reward:30000}
]
function currentGoal(){
 if(empire.goalStage<goals.length)return goals[empire.goalStage]
 const round=empire.goalStage-goals.length+1,target=5000*round
 empire.contractBase??=totalGuests()
 return {title:'Growth contract '+round,target,value:()=>Math.max(0,totalGuests()-empire.contractBase),unit:'additional guests',reward:5000*round}
}
function claimGoal(){const goal=currentGoal();if(goal.value()<goal.target)return false;empire.cash+=goal.reward;empire.goalStage++;if(empire.goalStage>=goals.length)empire.contractBase=totalGuests();say(goal.title+' complete! '+rm(goal.reward)+' credited.');return true}
function charge(){if(g.fever>0||g.feverReady)return;g.heat=Math.min(6,g.heat+1);if(g.heat>=6)g.feverReady=true}
function startFever(){if(!g.feverReady||g.fever>0)return false;g.feverReady=false;g.heat=0;g.fever=duration();g.footTimer=0;say('Fever started! Extra guests are on their way.');window.playGameSound?.('fever');return true}
function prioritizeTable(i){const o=g.orders[i];if(!o||!['waiting','cooking','ready'].includes(o.stage))return false;g.priorityTable=i;say(seatName(i)+' is now the kitchen priority.');return true}
function transferStaff(from,to,role){
 if(from===to||!['cooks','servers'].includes(role))return false
 const source=empire.outlets[from],target=empire.outlets[to]
 if(!source||!target||source[role]<=1||target[role]>=4)return false
 const n=source[role]-1
 if(role==='cooks'&&source.orders.some(o=>o?.stage==='cooking'&&o.worker===n))return false
 if(role==='servers'&&(source.serverTrips?.[n]||source.orders.some(o=>o?.stage==='delivering'&&o.server===n)))return false
 source[role]--;target[role]++;if(role==='servers')source.serverTrips?.splice(n,1)
 source.notice='A '+(role==='cooks'?'chef':'waiter')+' moved to '+target.name+'.'
 target.notice='A '+(role==='cooks'?'chef':'waiter')+' arrived from '+source.name+'.'
 return true
}
function seat(w){
 const i=freeSeat();if(i<0)return false
 const k=Math.floor(Math.random()*g.menu)
 if(Math.random()<rejection(k))return false
 const party=w.party||1,vip=party===1&&g.vipDay!==gameDay()&&Math.random()<.012
 if(vip)g.vipDay=gameDay()
 const items=[]
 for(let guest=0;guest<party;guest++){let r=Math.random(),count=vip?4:r<.55?1:r<.87?2:3;for(let n=0;n<count;n++)items.push(items.length?Math.floor(Math.random()*g.menu):k)}
 const sum=fn=>items.reduce((n,j)=>n+fn(j),0)
 const dinner=g.type===3&&gameHour()>=18&&gameHour()<23
 g.orders[i]={k,party,companion:w.companion??w.id+1,items,vip,price:sum(j=>g.prices[j])*(vip?2:1)*(dinner?1.25:1),cost:sum(j=>dishes[j][1])*(1-.03*g.supplier)*(g.event?.kind==='shortage'?1.25:1),seconds:(sum(j=>dishes[j][3])*.65+dishes[k][3]*.35)*(dinner?1.35:1),quality:sum(j=>g.quality[j])/items.length,life:60+4*g.comfort,cook:null,stage:'waiting',id:w.id,arrive:0}
 if(vip)say('A VIP is visiting '+seatName(i)+'. Your staff will handle the order.')
 return true
}
function settle(i,o){
 const tips=o.price*.02*g.comfort,cost=o.cost??dishes[o.k][1],wages=o.price*wageShare(g),profit=o.price+tips-cost-wages
 empire.cash+=profit;g.sales+=o.price+tips;g.cost+=cost;g.wages+=wages;g.total+=o.party
 g.floaters.push({table:i,text:'+'+rm(profit),life:2.2})
 for(let n=0;n<o.party;n++)charge()
 g.stars=Math.min(5,g.stars+.018+.005*(o.quality||1));leave(i,o,1)
 say((o.vip?'VIP party':seatName(i))+' paid '+rm(o.price)+' · '+rm(profit)+' net after food and staff.')
 window.playGameSound?.('cash')
}
function staffStep(dt){
 g.fever=Math.max(0,g.fever-dt)
 g.serverTrips??=[]
 for(let i=0;i<g.orders.length;i++){
  const o=g.orders[i];if(!o)continue
  if(o.arrive<1){o.arrive=Math.min(1,o.arrive+dt/1.8);continue}
  if(o.stage==='eating'){o.eat-=dt;if(o.eat<=0)settle(i,o);continue}
  o.life-=dt
  if(o.life<=0){g.lost+=o.party;g.stars=Math.max(1,g.stars-.08);leave(i,o,-1);say('A party left after waiting. Hire staff or train the kitchen.');continue}
  if(o.stage==='cooking'){o.cook=Math.max(0,o.cook-dt*(g.event?.kind==='equipment'?.5:1));if(o.cook===0){o.stage='ready';delete o.worker;window.playGameSound?.('wok')}}
  // Delivery is completed by the waiter arriving at the table, below.
 }
 for(let n=0;n<g.cooks;n++){
  if(g.orders.some(o=>o?.stage==='cooking'&&o.worker===n))continue
  const o=g.orders.filter(o=>o&&o.arrive>=1&&o.stage==='waiting').sort((a,b)=>(g.orders.indexOf(a)===g.priorityTable?0:1)-(g.orders.indexOf(b)===g.priorityTable?0:1)||a.life-b.life)[0]
  if(o){o.stage='cooking';o.worker=n;o.cook=(o.seconds||4)/((1+g.chef*.4)*(1+empire.research*.08))}
 }
 for(let n=0;n<g.servers;n++){
  let trip=g.serverTrips[n]
  if(trip){
   const speed=150*(1+g.service*.25)*(1+empire.research*.08)
   trip.distance=Math.min(trip.length,trip.distance+dt*speed)
   if(trip.distance>=trip.length){
    if(trip.returning){g.serverTrips[n]=null;continue}
    const o=g.orders[trip.table]
    if(o&&o.server===n&&o.stage==='delivering'){o.stage='eating';o.eat=(3+o.party)*(g.type===1?.6:1);delete o.server}
    trip.returning=true;trip.distance=0
   }
   continue
  }
  // Recover deliveries from saves made before aisle routes were introduced.
  const interrupted=g.orders.find(o=>o?.stage==='delivering'&&o.server===n)
  if(interrupted){interrupted.stage='ready';delete interrupted.server}
  const o=g.orders.filter(o=>o?.stage==='ready').sort((a,b)=>(g.orders.indexOf(a)===g.priorityTable?0:1)-(g.orders.indexOf(b)===g.priorityTable?0:1)||a.life-b.life)[0]
  if(o){
   const i=g.orders.indexOf(o),route=serverRoute(i,n)
   o.stage='delivering';o.server=n
   g.serverTrips[n]={table:i,distance:0,length:route.length,returning:false}
  }
 }
}
function serverRoute(table,server){
 const row=Math.floor(table%6/3),side=493+table%3*243
 const points=[[254,164+server*36],[254,164+row*153],[side,164+row*153],[side,259+row*153]]
 const segments=[];let length=0
 for(let n=1;n<points.length;n++){
  const start=points[n-1],end=points[n],size=Math.hypot(end[0]-start[0],end[1]-start[1])
  if(size){segments.push({start,end,size,at:length});length+=size}
 }
 return {segments,length}
}
function simulate(dt){
 empire.elapsed+=dt
 for(const outlet of empire.outlets){selectContext(outlet);progressionStep(dt);sidewalk(dt);staffStep(dt)
  for(let j=departures.length-1;j>=0;j--){const d=departures[j];d.progress+=dt/1.35;if(d.progress>=1){street.push({x:1070,y:d.i%6<3?153:306,id:d.id,dir:d.i%6<3?-1:1,speed:125});departures.splice(j,1)}}
 }
 selectContext(empire.outlets[empire.selected])
}
function forecast(o){
 const menu=concepts[o.type].menu.slice(0,o.menu),avg=fn=>menu.reduce((a,d,i)=>a+fn(d,i),0)/menu.length
 const guests=1.45,items=1.58*guests
 const cook=avg(d=>d[3])*items*.65/((1+o.chef*.4)*(1+empire.research*.08))+1
 const acceptance=avg((d,i)=>{const value=d[2]+(o.quality[i]-1)*Math.ceil(d[2]/5);return 1-Math.min(.9,Math.max(0,(o.prices[i]-value)/value*1.3))})
 const demand=(.18+.03*o.stars+.085*o.brand)*.55*acceptance*(1+.12+o.rush*.025)
 const roundTrip=Array.from({length:o.tables},(_,i)=>serverRoute(i,0).length*2/(150*(1+o.service*.25)*(1+empire.research*.08))).reduce((n,t)=>n+t,0)/o.tables
 const parties=Math.min(demand,o.tables/(cook+9),o.cooks/cook,o.servers/roundTrip)*.8
 const bill=avg((d,i)=>o.prices[i])*items,revenue=bill*(1+.02*o.comfort),cost=avg(d=>d[1])*items*(1-.03*o.supplier),wages=bill*wageShare(o)
 return {parties,guests,revenue,cost,wages,net:parties*(revenue-cost-wages)}
}
const OFFLINE_CAP=8*3600
const offlineCap=()=>OFFLINE_CAP+(empire.offlineLevel||0)*2*3600
function accrueOffline(seconds){
 const awaySeconds=seconds;seconds=Math.min(seconds,offlineCap())
 if(seconds<10){for(let left=seconds;left>0;left-=.05)simulate(Math.min(.05,left));return null}
 const report={seconds,awaySeconds,rows:[],total:0}
 for(const o of empire.outlets){ensureProgress(o);const f=forecast(o),parties=Math.floor(f.parties*seconds),net=parties*(f.revenue-f.cost-f.wages)
  if(o.event){o.event.left-=seconds;if(o.event.left<=0)o.event=null}o.floaters=[]
  o.sales+=parties*f.revenue;o.cost+=parties*f.cost;o.wages+=parties*f.wages;o.total+=Math.round(parties*f.guests)
  empire.cash+=net;report.total+=net;report.rows.push({name:o.name,net,guests:Math.round(parties*f.guests)})
  // Visible diners and their orders remain as they were. This report covers estimated background trade.
 }
 empire.elapsed+=seconds;return report
}
function save(){empire.savedAt=Date.now();try{localStorage.setItem(SAVE,JSON.stringify(empire))}catch{document.querySelector('#save').textContent='Saving unavailable. Keep this tab open to retain progress.'}}
