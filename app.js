const $=s=>document.querySelector(s),c=$('canvas').getContext('2d')
const names=['Aina','Ravi','Mei','Amir']
function button(parent,title,fn){const b=document.createElement('button');b.textContent=title;b.onclick=fn;parent.append(b);return b}
function row(title,desc,icon=''){
 const a=document.createElement('article');a.dataset.icon=icon
 const body=document.createElement('div'),b=document.createElement('b'),span=document.createElement('span')
 b.textContent=title;span.textContent=desc;body.append(b,span);a.append(body);$('#panel').append(a);return a
}
function purchase(cost,action){
 if(empire.cash<cost){say('You need '+rm(cost-empire.cash)+' more. All outlets are still earning.');hud();return}
 empire.cash-=cost;action();save();panel();outletBar();hud()
}
function buy(a,cost,action,label='Buy'){button(a,label+' · '+rm(cost),()=>purchase(cost,action))}
function selectOutlet(index){empire.selected=index;selectContext(empire.outlets[index]);panel();outletBar();hud();save()}
function outletBar(){
 const bar=$('#outletbar');bar.replaceChildren()
 empire.outlets.forEach((o,i)=>{const b=button(bar,concepts[o.type].icon+' '+o.name,()=>selectOutlet(i));b.dataset.outletBadge=i;b.className=i===empire.selected?'selected':'';b.setAttribute('aria-pressed',i===empire.selected)})
 button(bar,'＋ New outlet',()=>switchTab(3,true))
}
function hud(){
 document.body.dataset.concept=g.type
 const premium=Math.round((concepts[g.type].profile.upgrade-1)*100)
 $('#identity').textContent=interiors[g.type].tag+' · '+(premium?'Upgrades +'+premium+'%':'Everyday upgrade prices')
 $('#day').textContent='DAY '+gameDay()+' · 24/7'
 const minute=Math.floor((empire.elapsed%10)*6)
 $('#time').textContent=String(gameHour()).padStart(2,'0')+':'+String(minute).padStart(2,'0')
 $('#cash').textContent=rm(empire.cash);$('#rating').textContent='★ '+g.stars.toFixed(1);$('#served').textContent=g.total.toLocaleString()
 const hot=g.fever>0,feverReady=g.feverReady&&!hot;$('#rush').className=hot?'hot':feverReady?'ready':'';$('#heat').textContent=hot?'FEVER TIME':feverReady?'FEVER READY':'FEVER '+g.heat+'/6';$('#meter').max=hot?duration():6;$('#meter').value=hot?g.fever:g.heat
 $('#boost').textContent=hot?Math.ceil(g.fever)+'s extra traffic':feverReady?'Ready when you are':count(6-g.heat,'diner')+' until ready'
 $('#fever-start').hidden=!feverReady;$('#period').textContent=mealPeriod()+' · Next peak: '+nextPeak()+' · '+conceptNote()
 document.querySelectorAll('#floor button').forEach((b,i)=>{const o=g.orders[i];b.classList.toggle('priority',g.priorityTable===i&&!!o);b.title=o?(o.vip?'VIP · ':'')+(o.life<15?'Leaving soon · ':'')+o.stage+(o.vip||o.life<15?' · Tap to prioritize':''):seatName(i)})
 $('#msg').textContent=g.name+' · '+g.notice
 $('#operations').textContent=g.orders.filter(Boolean).length+'/'+g.tables+' tables occupied · '+count(g.queue.length,'party','parties')+' waiting'
 document.querySelectorAll('[data-outlet-badge]').forEach(b=>{const status=statusOf(empire.outlets[Number(b.dataset.outletBadge)]);b.dataset.status=status.text;b.dataset.tone=status.tone;b.title=status.text})
 const goal=currentGoal(),ready=goal.value()>=goal.target
 $('#goal-title').textContent=goal.title;$('#goal-progress').max=goal.target;$('#goal-progress').value=Math.min(goal.target,goal.value())
 $('#goal-detail').textContent=Math.min(goal.target,goal.value()).toLocaleString()+'/'+goal.target.toLocaleString()+' '+goal.unit
 $('#goal-claim').disabled=!ready;$('#goal-claim').textContent=ready?'Claim '+rm(goal.reward):'Reward '+rm(goal.reward)
 document.querySelectorAll('[data-goal-claim]').forEach(b=>b.disabled=!ready)
 document.querySelectorAll('[data-goal-progress]').forEach(el=>el.textContent=Math.min(goal.target,goal.value()).toLocaleString()+'/'+goal.target.toLocaleString()+' '+goal.unit+'. Reward '+rm(goal.reward)+'.')
 $('#event-strip').hidden=!g.event
 if(g.event){
  const kind=g.event.kind;$('#event-title').textContent=events[kind].title+' · '+Math.ceil(g.event.left)+'s'
  $('#event-detail').textContent=events[kind].detail;$('#event-action').hidden=kind==='blogger'
  $('#event-action').textContent=(kind==='equipment'?'Repair':'Buy stock')+' · '+rm(eventCost(g))
  $('#event-action').onclick=()=>{if(!g.event||g.event.kind!==kind)return;purchase(eventCost(g),()=>{g.event=null;g.eventIn=180+Math.random()*120;say('Issue resolved. Normal trading resumed.')})}
 }
 document.querySelectorAll('[data-staff-role]').forEach(el=>{
  const chef=el.dataset.staffRole==='cooks',n=Number(el.dataset.staffNumber)
  const job=g.orders.find(o=>o&&(chef?o.worker===n&&o.stage==='cooking':o.server===n&&o.stage==='delivering'))
  el.textContent=job?(chef?'Cooking ':'Delivering ')+count(job.items.length,'item')+' for '+seatName(g.orders.indexOf(job)):'On duty · Ready for the next order'
 })
 document.querySelectorAll('[data-outlet-status]').forEach(el=>{
  const o=empire.outlets[Number(el.dataset.outletStatus)]
  el.textContent=o.orders.filter(Boolean).length+' occupied · '+o.queue.length+' waiting · '+o.total+' served · '+rm(o.sales-o.cost-o.wages)+' net'
 })
}
function tap(i){
 i%=6
 if(i>=g.tables){switchTab(2,true);return}
 const o=g.orders[i]
 if(o&&(o.vip||o.life<15)&&prioritizeTable(i)){hud();return}
 say(o?seatName(i)+' · '+count(o.party,'guest')+' · '+o.items.map(k=>dishes[k][0]).join(', ')+' · '+o.stage+' · Bill '+rm(o.price):seatName(i)+' is ready for the next party.')
 hud()
}
for(let i=0;i<12;i++){const b=button($('#floor'),'',()=>tap(i));b.setAttribute('aria-label',seatName(i));b.style.gridColumn=1+2*(i%3)+(i>=6?1:0);b.style.gridRow=1+Math.floor(i%6/3)}
$('#fever-start').onclick=()=>{if(startFever()){save();hud()}}
function panel(){
 $('#panel').replaceChildren()
 if(tab===0)dishes.forEach(([name,cost,base,time,unlock],i)=>{
  if(i>g.menu)return
  const a=row(name+(i<g.menu?' · Quality '+g.quality[i]+'/5':''),'Food '+rm(cost)+' · Fair price '+rm(fair(i))+' · '+time+'s base cooking',concepts[g.type].icon)
  if(i===g.menu){buy(a,outletUpgradeCost(unlock),()=>{g.menu++;say(name+' added to this outlet’s menu.')},'Unlock');return}
  button(a,'−',()=>{g.prices[i]--;save();panel()}).disabled=g.prices[i]<=cost+1
  const price=document.createElement('b');price.textContent=rm(g.prices[i]);a.append(price)
  button(a,'+',()=>{g.prices[i]++;save();panel()}).disabled=g.prices[i]>=Math.ceil(fair(i)*1.6)
  const info=document.createElement('span');info.textContent=Math.round(rejection(i)*100)+'% price rejection · Staff share '+Math.round(wageShare(g)*100)+'% of sales';a.firstChild.append(info)
  if(g.quality[i]<5)buy(a,recipeCost(i),()=>{g.quality[i]++;g.prices[i]+=step(i);say(name+' improved. Fair price and selling price increased.')},'Improve recipe')
 })
 if(tab===1){
  row('A crew for every outlet','Chefs prepare one order each. Waiters deliver one order each. Payment is collected automatically after dining. Staff share '+Math.round(wageShare(g)*100)+'% of this outlet’s sales; no idle wage deductions.','👥')
  for(const [key,title,limit,base,role] of [['cooks','Chef',4,160,'Prepares another order in parallel'],['servers','Waiter',4,120,'Delivers another order in parallel']]){
   for(let n=0;n<g[key];n++){
    const job=g.orders.find(o=>o&&(key==='cooks'?o.worker===n&&o.stage==='cooking':o.server===n&&o.stage==='delivering'))
    const a=row(title+' '+names[n],job?(key==='cooks'?'Cooking ':'Delivering ')+count(job.items.length,'item')+' for '+seatName(g.orders.indexOf(job)):'On duty · Ready for the next order',key==='cooks'?'👨‍🍳':'🧑‍💼')
    const status=a.firstChild.lastChild;status.dataset.staffRole=key;status.dataset.staffNumber=n
    if(n===g[key]-1&&g[key]>1)empire.outlets.forEach((target,i)=>{if(i===empire.selected||target[key]>=4)return;const move=button(a,'Move to '+target.name,()=>{if(transferStaff(empire.selected,i,key)){save();panel();outletBar();hud()}else{say('That staff member is busy. Try again after the current job.');hud()}});move.title='Move an idle '+title.toLowerCase()+'; each outlet keeps at least one.'})
   }
   if(g[key]<limit)buy(row('Hire '+title+' '+names[g[key]],role+'. One-time hiring cost; staff share increases slightly.',key==='cooks'?'🍳':'🍽'),outletUpgradeCost(base*g[key]**2),()=>{g[key]++;say('A new '+title.toLowerCase()+' joined '+g.name+'.')},'Hire')
  }
 }
 if(tab===2)for(const [key,title,desc,limit,cost,icon] of [
  ['tables','Dining room','One more private table for singles, couples or friends.',6,100*(g.tables-1)**2,'🪑'],
  ['chef','Kitchen training','Increase each chef’s cooking speed by 40% of base speed.',6,110*2**g.chef,'🍳'],
  ['service','Service training','Increase delivery speed by 25% of base speed.',6,100*2**g.service,'👟'],
  ['rush','Fever Time','Six diners trigger a rush. Extend the rush by 3 seconds. Current '+duration()+' seconds.',5,100*(g.rush+1),'🔥'],
  ['brand','Local advertising','More passersby choose this outlet. Long queues reduce interest.',5,70+55*g.brand,'📣'],
  ['comfort','Guest comfort','Add 4 seconds of queue and table patience, plus 2% tips per level.',10,1000*2**g.comfort,'🛋'],
  ['supplier','Supplier contracts','Reduce this outlet’s ingredient costs by 3% of base cost per level. Applies to new orders.',10,1800*2**g.supplier,'📦']
 ]){const a=row(title+' · '+g[key]+'/'+limit,g[key]>=limit?'Fully upgraded':desc,icon);if(g[key]<limit)buy(a,outletUpgradeCost(cost),()=>{g[key]++;if(key==='rush'&&g.fever)g.fever+=3;say(title+' upgraded at '+g.name+'.')},'Upgrade')}
 if(tab===3){
  empire.outlets.forEach((o,i)=>{
   const a=row(o.name,count(o.tables,'table')+' · '+count(o.cooks,'chef')+' / '+count(o.servers,'waiter')+' · '+conceptNote(o.type),concepts[o.type].icon)
   const span=document.createElement('span');span.dataset.outletStatus=i;span.textContent=o.orders.filter(Boolean).length+' occupied · '+o.queue.length+' waiting · ★ '+o.stars.toFixed(1);a.firstChild.append(span)
   button(a,i===empire.selected?'You are here':'Visit outlet',()=>selectOutlet(i))
  })
  concepts.forEach((concept,type)=>buy(row('Open '+concept.name,concept.menu.slice(0,2).map(d=>d[0]).join(' + ')+'. Includes two tables, a chef and a waiter. Base '+rm(concept.openingPrice)+' x expansion '+empire.outlets.length**2+'.',concept.icon),openingCost(type),()=>{
   const outlet=newOutlet(type,empire.outlets.length);empire.outlets.push(outlet);empire.selected=empire.outlets.length-1;selectContext(outlet);say('Welcome to your new '+concept.name+'. Your crew is already working.')
  },'Open outlet'))
 }
 if(tab===4){
  row('Queue patience','Parties wait 30–45 seconds, plus 4 seconds per comfort level, before walking away. Green, amber and red bars show their remaining patience. Unserved departures at this outlet: '+count(g.lost,'guest')+'.','⏳')
  row(g.name+' accounts','Sales '+rm(g.sales)+' · Ingredients '+rm(g.cost)+' · Staff '+rm(g.wages)+' · Net '+rm(g.sales-g.cost-g.wages),'📒')
  row('Group overview',count(empire.outlets.length,'outlet')+' · '+count(empire.outlets.reduce((n,o)=>n+o.total,0),'guest')+' served · '+rm(empire.cash)+' shared funds','🏙')
  row('Continuous business','Every outlet runs while you visit others. Day and night change foot traffic. One game day takes four real minutes. VIPs are limited to one visit per outlet per game day.','🌙')
  row('While you are away','Offline trade is estimated from each outlet’s menu, prices, tables, staff, ratings and upgrades. It is credited on return with a report. Your browser does not run the game while closed.','🕒')
  row('Estimated background profit',rm(forecast(g).net*60)+' per real minute for this outlet. This is a forecast, not guaranteed live income. Current visible orders resume on return.','💰')
 }
 if(tab===5){
  const goal=currentGoal(),a=row(goal.title,Math.min(goal.target,goal.value()).toLocaleString()+'/'+goal.target.toLocaleString()+' '+goal.unit+'. Reward '+rm(goal.reward)+'.','🏆')
  a.firstChild.lastChild.dataset.goalProgress='true'
  const claim=button(a,'Claim reward',()=>{if(claimGoal()){save();panel();hud()}});claim.disabled=goal.value()<goal.target;claim.dataset.goalClaim='true'
  row('Milestone trail',empire.goalStage<goals.length?goals.map((x,i)=>(i<empire.goalStage?'✓ ':i===empire.goalStage?'→ ':'')+x.title).join(' · '):'Core milestones complete. Keep growing through repeatable contracts.','🗺')
  const research=row('Group operations · '+empire.research+'/5','Each level speeds up cooking and waiter travel by 8% across all outlets, including future locations.','🏢')
  if(empire.research<5)buy(research,5000*3**empire.research,()=>{empire.research++;say('Group operations upgraded across every outlet.')},'Invest')
  const offline=row('Offline capacity · '+(offlineCap()/3600)+' hours','Group-wide capacity for earnings while the game is closed or hidden. +2 hours per level, up to 16 hours.','🕒')
  if(empire.offlineLevel<4)buy(offline,1500*2**empire.offlineLevel,()=>{empire.offlineLevel++;say('Offline capacity extended to '+(offlineCap()/3600)+' hours.')},'Extend')
  const campaign=row('Local food festival','Buy 45 seconds of 50% extra foot traffic at this outlet. Reusable when there is no other event.','🎉')
  button(campaign,'Launch · '+rm(500*(1+g.type*.3)),()=>{if(g.event)return;purchase(500*(1+g.type*.3),()=>{g.event={kind:'blogger',left:45};say('Your food festival is live. Get ready for extra visitors.')})}).disabled=!!g.event
  row('Unexpected events','Food bloggers bring visitors. Kitchen faults slow cooking, and ingredient shortages raise new order costs. Negative events expire or can be resolved with a payment. New events only begin during live play.','⚡')
 }
}
function switchTab(i,force=false){const tray=$('#panel');if(tab===i&&tray.dataset.opened&&!force){tray.hidden=!tray.hidden;return}tray.hidden=false;tray.dataset.opened='yes';tab=i;Array.from($('nav').children).forEach((b,j)=>{b.className=i===j?'on':'';b.setAttribute('aria-pressed',i===j)});panel()}
;['Menu','Staff','Upgrades','Outlets','Accounts','Goals'].forEach((name,i)=>button($('nav'),name,()=>switchTab(i)))
$('#goal-claim').onclick=()=>{if(claimGoal()){save();panel();hud()}}
$('#goal-title').onclick=()=>switchTab(5,true)
$('#open').onclick=()=>switchTab(1,true)
$('#reset').onclick=()=>{if(confirm('Erase every outlet, staff member and all business progress?')){empire=freshEmpire();selectContext(empire.outlets[0]);outletBar();switchTab(1,true);hud();save()}}
function showOffline(report){
 if(!report)return
 $('#away').textContent='Your '+count(empire.outlets.length,'outlet')+' earned an estimated '+rm(report.total)+' over '+(report.seconds/3600).toFixed(1)+' credited hours'+(report.awaySeconds>report.seconds?' (reached your '+(offlineCap()/3600)+'-hour offline limit)':'')+'. Already added to group funds.'
 $('#awaylist').replaceChildren();for(const r of report.rows){const p=document.createElement('p');p.textContent=r.name+' · '+count(r.guests,'guest')+' · '+rm(r.net)+' net';$('#awaylist').append(p)}
 if(!$('#welcome').open)$('#welcome').showModal()
}
$('#dismiss').onclick=()=>$('#welcome').close()
const initialAway=Math.max(0,(Date.now()-empire.savedAt)/1000)
const initialReport=accrueOffline(initialAway)
outletBar();switchTab(1,true);hud();draw();save();showOffline(initialReport)
let previous=performance.now(),accumulator=0,lastSave=0,lastHUD=0
function animate(now){
 const delta=Math.max(0,(now-previous)/1000);previous=now
 if(!document.hidden){
  if(delta>5){const report=accrueOffline(delta);save();showOffline(report)}
  else{accumulator+=delta;while(accumulator>=1/60){simulate(1/60);accumulator-=1/60}}
  frame+=Math.min(delta,.1)/.12;draw()
  if(now-lastHUD>250){hud();lastHUD=now}
  if(now-lastSave>3000){save();lastSave=now}
 }
 requestAnimationFrame(animate)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){save();return}
 const report=accrueOffline(Math.max(0,(Date.now()-empire.savedAt)/1000));previous=performance.now();accumulator=0;save();hud();showOffline(report)
})
window.addEventListener('pagehide',save)
requestAnimationFrame(animate)
