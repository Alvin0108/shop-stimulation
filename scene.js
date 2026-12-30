function box(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function label(s,x,y,size,color='#fff5d8'){c.fillStyle=color;c.textAlign='center';c.font='900 '+size+'px system-ui';c.fillText(s,x,y)}

const interiors=[
 {floor:['#a6c6bc','#e3e7cb'],wall:'#267b76',counter:'#336963',wood:'#cad9d5',seat:'#e05d37',edge:'#687b79',top:'#e8eeea',kitchen:'ROTI & TEH',tag:'Street-side mamak · Steel tables · Fresh roti',apron:'#ed6b38'},
 {floor:['#516958','#f1ead7'],wall:'#b1c3a1',counter:'#604533',wood:'#67432d',seat:'#b8864c',edge:'#624631',top:'#fff5dc',kitchen:'KOPI BAR',tag:'Heritage kopitiam · Marble tops · Slow-brewed kopi',apron:'#487b63'},
 {floor:['#c69558','#d9b375'],wall:'#713d31',counter:'#853d2e',wood:'#7c3b25',seat:'#ad4832',edge:'#63301e',top:'#f4d39b',kitchen:'NOODLE WOK',tag:'Noodle kitchen · Bamboo screens · Steaming bowls',apron:'#c33530'},
 {floor:['#3f4246','#4b4e50'],wall:'#50332f',counter:'#303d40',wood:'#49312b',seat:'#a85439',edge:'#312c29',top:'#d6a079',kitchen:'CHARCOAL PIT',tag:'Charcoal grill · Brick walls · Fire and smoke',apron:'#303a42'}
]
function restaurantBackdrop(){
 const t=interiors[g.type]
 box(0,0,1000,480,t.wall)
 for(let y=126;y<480;y+=40)for(let x=245;x<1000;x+=50){
  box(x,y,49,39,t.floor[((x-245)/50+(y-126)/40)%2])
  if(g.type===2)box(x+3,y+12,44,1,'#b58149')
  if(g.type===3)box(x+7,y+4,22,1,'#6c6a63')
 }
 if(g.type===0){
  for(let x=260;x<990;x+=110){box(x,50,92,70,'#163e46',3);box(x+4,54,84,62,'#448896');box(x+44,54,3,62,'#eff0c8')}
  box(738,52,119,62,'#263a43',5);box(744,57,107,48,'#62a68d');box(796,57,2,48,'#d7ecd7');dot(797,81,10,'#e6eecb');label('LIVE FOOTBALL',798,116,10)
  for(let x of [285,944]){dot(x,80,22,'#d2ded3');dot(x,80,4,'#355e63');for(let i=0;i<3;i++){c.save();c.translate(x,80);c.rotate(frame*.035+i*2.094);box(0,-5,17,10,'#718f86',5);c.restore()}}
 }else if(g.type===1){
  for(let x of [266,732]){box(x,48,240,73,'#4d6d55',4);for(let i=0;i<7;i++)box(x+5+i*33,53,27,63,'#83a382');for(let y=58;y<110;y+=8)box(x+7,y,225,2,'#aec4a1')}
  dot(860,82,25,'#704b32');dot(860,82,21,'#fff1cd');box(859,66,3,18,'#684a38');box(860,81,12,3,'#684a38')
  for(let x of [284,947]){box(x-13,101,26,23,'#bf714b',3);for(let a of [-1,0,1]){box(x+a*6,79,2,27,'#507348');dot(x+a*10,80+Math.abs(a)*7,9,'#729052')}}
 }else if(g.type===2){
  for(let x=252;x<1000;x+=15){box(x,43,11,83,'#cd9d58');for(let y=50;y<125;y+=25)box(x,y,11,2,'#966b3c')}
  for(let x of [282,752,947]){box(x,39,2,20,'#422e2b');dot(x,82,23,'#c84630');box(x-16,64,32,35,'#e76635',12);box(x-2,62,4,38,'#efac56');box(x-7,105,14,9,'#f0bb68')}
 }else{
  for(let y=43;y<126;y+=20)for(let x=248;x<1000;x+=66)box(x+(y%40?0:30),y,62,17,(x%3)?'#8d5140':'#a2674b',2)
  for(let x of [290,750,950]){box(x-2,40,4,26,'#252f35');box(x-22,62,44,10,'#202d32',6);dot(x,78,6,'#ffcf76')}
  box(777,52,116,65,'#222e34',6);label('SMOKE',835,78,18,'#f39e57');label('& FIRE',835,101,18,'#f39e57')
 }
 if(g.type===0){for(let i=0;i<25;i++)box(i*40,-12,40,55,i%2?'#ffebbe':'#e4643d',10)}
 else if(g.type===1){box(0,0,1000,42,'#345747');box(0,34,1000,7,'#bd9e6b');for(let x=0;x<1000;x+=35)box(x,5,3,26,'#65826a')}
 else if(g.type===2){box(0,0,1000,40,'#873b2f');for(let x=260;x<1000;x+=53)box(x,32,48,28,'#af4c36',3)}
 else{box(0,0,1000,43,'#26373b');for(let x=0;x<1000;x+=70){box(x,0,3,43,'#526062');dot(x+12,13,3,'#9b9b86')}}
 box(330,10,340,83,t.edge,12);box(336,16,328,71,g.type===3?'#26373b':g.type===1?'#f2e9cb':'#ffce79',9)
 label(concepts[g.type].sign,500,60,30,g.type===3?'#ffa16d':concepts[g.type].dark)
 label(['ROTI  •  TEH  •  NASI','KOPI  •  KAYA  •  TOAST','HANDMADE  •  WOK FRESH','SATAY  •  BAKAR  •  GRILL'][g.type],500,79,11,g.type===3?'#f2ce9c':concepts[g.type].dark)
 if(g.brand>0){box(690,10,Math.min(220,45+g.brand*35),37,'#ffe1a1',8);label('★ LOCAL FAVOURITE',790,34,13,'#633c2a')}
 if(g.stars>=4.5){box(902,8,82,44,'#f5e5a4',8);label('★ 4.5+',943,36,15,'#6b3e2d')}
}
function kitchenEquipment(){
 const t=interiors[g.type]
 box(0,238,240,218,t.counter);box(0,233,245,26,t.wood,5)
 if(g.type===0){
  box(12,216,100,21,'#344e52',7);dot(41,223,14,'#e9c06e');dot(81,224,13,'#f2ce88');dot(40,221,2,'#ad7c41')
  box(143,198,30,37,'#d6dcd1',5);box(151,191,14,7,'#7f9691',3);box(174,208,12,16,'#81958e',3)
  for(let x of [196,220]){box(x,215,16,21,'#f2cc90',3);box(x+2,218,12,6,'#a97542')}
 }else if(g.type===1){
  box(14,192,96,42,'#c2d4c3',5);box(20,197,84,12,'#415f58',3);dot(33,202,3,'#e5a657');box(35,209,4,12,'#415f58');box(75,209,4,12,'#415f58')
  for(let x of [25,65]){box(x,220,25,14,'#fff7dc',4);box(x+4,218,17,4,'#644738')}
  for(let x of [142,177]){box(x,210,28,24,'#ad6c39',4);box(x+3,212,22,18,'#efc785',3);box(x+5,219,18,3,'#799c52')}
 }else if(g.type===2){
  for(let x of [55,163]){box(x-33,224,66,11,'#293738',4);dot(x,217,27,'#263b3c');box(x-22,204,44,13,'#d99f4e',7);for(let a=0;a<5;a++)box(x-15+a*7,204,3,12,'#f5d887');box(x+23,214,28,6,'#382d28',3)}
 }else{
  box(10,204,219,29,'#1f2e32',5)
  for(let x=18;x<225;x+=15){dot(x,223,4,'#ed642b');box(x,205,3,21,'#8a9390')}
  for(let x=25;x<220;x+=32){box(x,198,3,26,'#e5b974');for(let y=202;y<219;y+=6)box(x-4,y,11,5,'#c37e44',2)}
 }
 if(g.orders.some(o=>o?.stage==='cooking'))for(let n=0;n<3;n++){const y=190-(frame*1.7+n*13)%35;dot(55+n*60+Math.sin(frame*.2+n)*5,y,4+n,'#fff2cf55')}
 if(g.chef>0){for(let n=0;n<Math.min(4,g.chef);n++){box(14+n*53,268,40,20,'#aabdc0',5);dot(34+n*53,276,5,'#ed9852')}label('KITCHEN LV '+g.chef,120,321,13,'#ffe9ac')}
}
function diningChair(x,y){
 const t=interiors[g.type]
 if(g.type===0){box(x-29,y-41,58,62,t.edge,5);box(x-24,y-37,48,38,t.seat,4);box(x-27,y+2,54,12,t.seat,4)}
 else if(g.type===1){box(x-31,y-46,62,64,t.wood,22);box(x-25,y-40,50,48,t.seat,18);for(let n=-16;n<=16;n+=8)box(x+n,y-35,3,35,'#e5c382');box(x-31,y+4,62,11,t.wood,5)}
 else if(g.type===2){box(x-31,y-12,62,28,t.wood,5);box(x-34,y-17,68,12,t.seat,4);for(let a of [-23,23])box(x+a,y+8,6,17,'#542b21')}
 else{box(x-38,y-47,76,65,'#302a28',10);box(x-33,y-43,66,56,t.seat,7);for(let a of [-16,16])for(let b of [-27,-9])dot(x+a,y+b,2,'#e1ad79')}
}
function diningTable(x,y){
 const t=interiors[g.type]
 for(let a of [-80,80])box(x+a,y+26,10,21,t.edge,2)
 box(x-99,y-2,198,46,t.edge,g.type===1?22:8);box(x-99,y-9,198,45,t.wood,g.type===1?22:8);box(x-95,y-6,190,38,t.top,g.type===1?20:6)
 if(g.type===0){box(x-90,y-2,180,2,'#ffffff88');box(x-1,y-4,2,34,'#9cacaa')}
 if(g.type===1){for(let n=0;n<5;n++){c.strokeStyle='#b5b3a355';c.lineWidth=1;c.beginPath();c.moveTo(x-85+n*36,y-5);c.lineTo(x-72+n*36,y+11);c.lineTo(x-80+n*36,y+29);c.stroke()}}
 if(g.type===2){box(x-21,y-5,42,36,'#bd4b33');box(x-12,y+4,24,4,'#f4bd6c')}
 if(g.type===3){for(let n=0;n<3;n++)box(x-91,y+n*11,182,1,'#9a7053');box(x-21,y-5,42,36,'#3a4341');box(x-4,y+2,8,10,'#aa4e36',2)}
}




function pedestrian(y,dir){
 const x=(dir>0?1120:1170)+Math.random()*10,speed=86+Math.random()*44
 street.push({party:Math.random()<.55?1:2,companion:Math.floor(Math.random()*84),y,dir,x,id:Math.floor(Math.random()*84),speed,pace:speed,
  lane:x,target:x,turn:1+Math.random()*2,step:Math.random()*5+.01,rest:0,
  notice:145+Math.random()*260})
}

function interestChance(brand=g.brand){
 const busy=freeSeat()<0
 const waiting=g.queue.length+street.filter(w=>w.interest>0).length
 if(g.fever>0)return (.80+.02*g.stars+.014*brand)*(busy ? .92 : 1)*.83**waiting
 return (.18+.03*g.stars+.085*brand)*(busy ? .72 : 1)*.63**waiting
}
function sidewalk(dt){
 g.footTimer-=dt
 if(g.footTimer<=0){
  const down=Math.random()<.5
  pedestrian(down?-50:540,down?1:-1)
  // Vary the gaps without increasing average foot traffic.
  g.footTimer=((g.fever ? .58 : 1)/traffic())*(.3+1.96*Math.random()**2)
 }
 for(let n=g.queue.length-1;n>=0;n--){
  const w=g.queue[n]
  w.patienceMax??=30+4*g.comfort+Math.random()*15
  w.patience??=w.patienceMax
  w.patience=Math.max(0,w.patience-dt)
  if(w.patience===0){
   g.queue.splice(n,1)
   street.push({...w,dir:w.y<240?-1:1,speed:100,leaving:true,mood:-1})
   g.lost+=w.party||1
   say('A party left the queue after waiting too long. More tables and faster staff can help.')
  }
 }
 g.queue.forEach((w,n)=>{
  const beforeX=w.x??1070,beforeY=w.y
  const target=153+n*68
  w.x=Math.max(1070,(w.x??1070)-dt*145)
  const destination=n?Math.max(target,g.queue[n-1].y+68):target
  w.y+=Math.sign(destination-w.y)*Math.min(Math.abs(destination-w.y),dt*205)
  const distance=Math.hypot(w.x-beforeX,w.y-beforeY)
  w.queueStep=(w.queueStep||.01)+distance/120;w.queueMoving=distance>.01
 })
 if(g.queue[0]?.y===153&&g.queue[0].x===1070&&freeSeat()>=0){
  const w=g.queue.shift()
  if(!seat(w))street.push({...w,x:1070,dir:-1,speed:130})
 }
 for(let n=street.length-1;n>=0;n--){
  const w=street[n]
  if(w.leaving)w.x+=Math.sign(1120-w.x)*Math.min(Math.abs(1120-w.x),dt*55)
  if(w.interest>0){
   w.interest-=dt
   if(w.interest<=0&&g.queue.length<5){
    const patience=30+Math.random()*15
    g.queue.push({id:w.id,party:w.party||1,companion:w.companion,x:w.x,y:w.y,patienceMax:patience,patience})
    street.splice(n,1)
   }
   continue
  }
  if(w.step!=null){
   if(w.rest>0){w.rest=Math.max(0,w.rest-dt);continue}
   w.turn-=dt
   if(w.turn<=0){
    w.turn=2+Math.random()*3
    w.target=Math.max(1115,Math.min(1183,w.lane-5+Math.random()*10))
    w.pace=w.speed*(.9+Math.random()*.2)
    if(w.y>80&&w.y<405&&Math.random()<.07)w.rest=.3+Math.random()*.95
   }
   let target=w.target,pace=w.pace
   for(const other of street){
    const gap=(other.y-w.y)*w.dir
    if(other===w||gap<=0||gap>112||Math.abs(w.x-other.x)>49)continue
    if(other.dir!==w.dir)target=w.dir>0?1115:1183
    else{
     target=w.lane
     if(gap<85)pace*=Math.max(.08,(gap-48)/37)
    }
   }
   w.x+=Math.sign(target-w.x)*Math.min(Math.abs(target-w.x),dt*22)
   w.velocity=(w.velocity??w.speed)+(pace-(w.velocity??w.speed))*Math.min(1,dt*6)
   w.step+=dt*w.velocity/120
  }
  w.y+=w.dir*(w.velocity??w.speed)*dt
  if(w.notice!=null&&w.dir*(w.y-w.notice)>=0){
   w.notice=null
   const chance=interestChance()
   if(g.queue.length<5&&Math.random()<chance)w.interest=.45+Math.random()*.4
  }

  if(w.y>545||w.y< -60)street.splice(n,1)
 }
}
function outside(){
 box(1000,0,220,480,'#82949e')
 for(let y=0;y<480;y+=60)for(let x=1002;x<1200;x+=66)box(x,y,64,58,'#c2c6bc')
 box(1200,0,20,480,'#485265')
 for(let y=0;y<480;y+=60)box(1200,y,8,32,'#ffce67')
 for(let [y,h] of [[0,133],[201,85],[354,126]]){
  box(994,y,12,h,'#472d3b')
  for(let j=y+10;j<y+h-5;j+=22)box(992,j,16,15,'#b4563a',2)
 }
 for(let y of [153,306]){
  box(985,y-18,49,62,'#296964',5)
  label('\u2039',1009,y+20,36)
 }
 for(let w of [...street].sort((a,b)=>a.y-b.y)){
  if(!w.interest&&!w.leaving&&w.id%2===0)continue
  const stopped=w.interest>0||w.rest>0||(w.velocity!=null&&w.velocity<2)
  c.save();c.globalAlpha=w.interest?.95:.48;c.translate(w.x,w.y);c.scale(.72,.72)
  person(w.party===2?-14:0,0,w.id,false,stopped?0:(w.step??frame*.12+.01),1,w.mood||0,true,!stopped&&w.dir<0)
  if(w.party===2)person(15,27,w.companion,false,stopped?0:(w.step??frame*.12+.01)+.15,1,w.mood||0,true,!stopped&&w.dir<0)
  c.restore()
  if(w.interest>0){dot(w.x,w.y-63,14,'#bf3543');label('\u2665',w.x,w.y-57,17)}
 }
 box(1009,12,182,42,'#38283e',10)
 label('QUEUE  '+g.queue.length+' / 5',1100,40,18)
 g.queue.forEach((w,n)=>{
  c.save();c.translate(w.x??1070,w.y);c.scale(.74,.74)
  person(w.party===2?-21:0,0,w.id,false,w.queueMoving?w.queueStep:0,1,0,true)
  if(w.party===2)person(25,0,w.companion,false,w.queueMoving?w.queueStep+.15:0,1,0,true)
  c.restore()
  dot(1032,w.y-18,13,'#a83727')
  label(String(n+1),1032,w.y-12,17)
  const remaining=(w.patience??40)/(w.patienceMax??40),x=w.x??1070
  box(x-24,w.y+32,48,5,'#49362e',2)
  box(x-24,w.y+32,48*remaining,5,remaining<.25?'#ed5949':remaining<.5?'#efb342':'#3aaf79',2)
 })
}

function person(x,y,i,hat=false,walk=0,face=1,mood=0,standing=false,back=false){
 const skin=['#b86a45','#ffcd99','#945339','#e5a070'][i%4],style=i%6
 const shirt=['#dc4a43','#017f81','#ee9c20','#8565bb','#317cb0','#e56488','#448a62'][i%7]
 const hair=['#322036','#482735','#221d2c'][Math.floor(i/4)%3]
 const phase=walk*12+i*.71,stride=walk?Math.sin(phase):0
 c.save();c.translate(x,y);c.scale(face,1)
 if(walk||standing){
  box(-22,35,44,7,'#26342e30',5)
  c.lineCap='round';c.lineJoin='round'
  for(let a of [-1,1]){
   const swing=walk?Math.sin(phase+(a===1?Math.PI:0)):0
   const lift=Math.max(0,swing)*5
   const hip=a*8,foot=a*10+swing*2,knee=hip+Math.max(0,swing)*4
   c.strokeStyle='#32324a';c.lineWidth=9;c.beginPath();c.moveTo(hip,18);c.lineTo(knee,26-lift*.65);c.lineTo(foot,34+swing*3-lift);c.stroke()
   box(foot-6,32+swing*3-lift,14,6,'#403039',3)
   box(foot-5,36+swing*3-lift,12,2,'#c5bba1',1)
  }
  c.translate(walk?stride*.65:0,walk?-.8+Math.cos(phase*2)*.8:Math.sin(frame*.14+i)*.3)
  if(walk)c.rotate(stride*.012)
 }
 if(style===3&&!hat)box(-25,-31,50,43,'#844366',18)
 box(-21,-4,42,30,shirt,11)
 for(let a of [-1,1]){
  const swing=walk?-stride*a:Math.sin(frame*.14+i)*.1
  const hand=a*(22+swing*2),handY=16+swing*5
  c.lineCap='round';c.strokeStyle=shirt;c.lineWidth=11;c.beginPath();c.moveTo(a*17,2);c.lineTo(a*23,9+swing*2);c.stroke()
  c.strokeStyle=skin;c.lineWidth=7;c.beginPath();c.moveTo(a*23,9+swing*2);c.lineTo(hand,handY);c.stroke();dot(hand,handY,4.5,skin)
  dot(a*20,-15,5,skin)
 }
 box(-6,-4,12,12,skin,5)
 box(-20,-37,40,40,skin,16)
 if(style===3&&!hat){
  box(-24,-42,48,18,'#ae5882',10);box(-24,-34,7,32,'#ae5882',4);box(17,-34,7,32,'#ae5882',4)
 }else{
  box(-21,-40,42,15,hair,9);box(-21,-33,7,16,hair,4)
  if(style===0||style===4)for(let a=-16;a<=16;a+=8)dot(a,-35,8,hair)
  if(style===1&&!hat){box(-21,-43,42,15,shirt,8);box(-29,-32,49,5,'#ffdd92',3)}
  if(style===5)dot(10,-44,10,hair)
 }
 for(let a of [-9,9]){
  if((frame+i*7)%38<1.3)box(a-3,-16,6,2,hair,1)
  else{dot(a,-15,3,hair);dot(a-1,-16,1,'white')}
  if(style===2&&!hat){c.lineWidth=2;c.strokeStyle=hair;c.beginPath();c.arc(a,-15,7,0,7);c.stroke();box(-2,-16,4,2,hair)}
  box(a*1.45-3,-10,6,3,'#df736b99',2)
 }
 c.beginPath();c.moveTo(-5,-6);c.quadraticCurveTo(0,mood<0?-12:mood?2:-1,5,-6);c.lineWidth=2;c.strokeStyle='#713238';c.stroke()
 if(back){box(-20,-37,40,38,style===3?'#ae5882':hair,15);box(-13,-3,26,5,shirt,2)}
 if(hat){box(-24,-50,48,19,'#fff3db',7);box(-21,-35,42,5,'#d44432',2)}
 c.restore()
}

const walkingRoutes=new Map()
function walkingRoute(i,out){
 const key=i+':'+out
 if(walkingRoutes.has(key))return walkingRoutes.get(key)
 const x=372+i%3*243+(i<6?-51:51),y=255+Math.floor(i%6/3)*153
 const vertices=[[1070,out?y-102:153]]
 if(!out&&i%6>=3)vertices.push([1070,y-102])
 vertices.push([x,y-102],[x,y-19])
 const points=[vertices[0]],distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 for(let n=1;n<vertices.length-1;n++){
  const prev=vertices[n-1],corner=vertices[n],next=vertices[n+1]
  const radius=Math.min(26,distance(prev,corner)/3,distance(corner,next)/3)
  const from=corner.map((v,j)=>v+(prev[j]-v)*radius/distance(prev,corner))
  const to=corner.map((v,j)=>v+(next[j]-v)*radius/distance(next,corner))
  points.push(from)
  for(let j=1;j<=8;j++){const t=j/8;points.push(from.map((v,k)=>(1-t)**2*v+2*(1-t)*t*corner[k]+t*t*to[k]))}
 }
 points.push(vertices.at(-1))
 let length=0
 const segments=points.slice(1).map((end,n)=>{const start=points[n],size=distance(start,end),at=length;length+=size;return {start,end,size,at}})
 const route={segments,length};walkingRoutes.set(key,route);return route
}
function routePosition(route,p){
 const distance=Math.max(0,Math.min(1,p))*route.length
 const s=route.segments.find(s=>distance<=s.at+s.size)||route.segments.at(-1),t=s.size?(distance-s.at)/s.size:1
 return {x:s.start[0]+(s.end[0]-s.start[0])*t,y:s.start[1]+(s.end[1]-s.start[1])*t,dx:s.end[0]-s.start[0],dy:s.end[1]-s.start[1]}
}
function travel(i,o,out){
 const route=walkingRoute(i,out),raw=Math.max(0,Math.min(1,out?o.progress:o.arrive))
 // Gentle acceleration at the doorway and deceleration at the chair.
 const eased=raw*raw*(3-2*raw),p=out?1-eased:eased,pos=routePosition(route,p)
 const dx=pos.dx*(out?-1:1),dy=pos.dy*(out?-1:1)
 c.save();c.translate(pos.x,pos.y)
 const scale=.86+.14*p;c.scale(scale,scale)
 const walk=.001+route.length*eased/120
 person(0,0,o.id,false,walk,Math.abs(dx)>Math.abs(dy)&&dx<0?-1:1,out?o.mood:0,true,dy<0&&Math.abs(dy)>Math.abs(dx))
 c.restore()
}
function leave(i,o,mood){
 if(g.priorityTable===i)g.priorityTable=null
 departures.push({i,id:o.id,progress:0,mood})
 if(o.party===2)departures.push({i:i+6,id:o.companion,progress:0,mood})
 g.orders[i]=null
}
function draw(){
 const theme=interiors[g.type]
 restaurantBackdrop()
 box(0,50,242,416,theme.wall);box(10,60,222,83,'#132e39',8)
 label('24 JAM',120,97,27,'#8af3c9');label(g.name,120,126,13)
 for(let n=0;n<g.cooks;n++){c.save();c.translate(36+n*55,192);c.scale(.78,.78);const cooking=g.orders.some(o=>o?.stage==='cooking'&&o.worker===n);if(cooking)c.translate(0,Math.sin(frame*.8+n)*3);person(0,0,2+n*7,true);if(cooking){c.save();c.translate(23,7+Math.sin(frame*.8+n)*7);c.rotate(Math.sin(frame*.8+n)*.25);box(-5,-5,30,9,'#303c42',5);box(17,-2,21,4,'#b98d5b',2);c.restore()}c.restore()}
 kitchenEquipment()
 label(theme.kitchen,120,299,23);label('FRESHLY MADE',120,337,16,'#ffe8af');label('Every order, with care',120,368,13);label('OPEN 24 HOURS',120,423,16,'#ffe8af')
 for(let i=0;i<6;i++){
  const x=372+i%3*243,y=255+Math.floor(i/3)*153
  if(i>=g.tables){if(i===g.tables){box(x-80,y-24,160,49,'#69494a',14);label('+ TABLE',x,y+8,23)}continue}
  box(x-107,y+22,214,28,'#00000020',12)
  for(let side of [-1,1]){
   const a=x+51*side,j=i+(side>0?6:0),o=side>0?(g.orders[i]?.party===2?g.orders[i]:g.orders[j]):g.orders[j]
   diningChair(a,y)
   if(o&&!(o.arrive<1)){
    person(a,y-20,side>0?(o.companion??o.id):o.id,false,0,1,o.life<12?-1:0)
    if(o.vip)box(a-20,y-60,40,7,'#ffcf28',3)
   }
  }
  diningTable(x,y)
  for(let side of [-1,1]){
   const a=x+51*side,j=i+(side>0?6:0),o=g.orders[j]
   if(side>0&&g.orders[i]&&!g.orders[i+6]){label(g.orders[i].party===2?'Party of 2':'Solo table',a,y+19,14,'#83503a');continue}
   if(!o||o.arrive<1){
    dot(a,y+13,16,'#fff9e7');label((i+1)+(side<0?'A':'B'),a,y+19,15,'#83503a');continue
   }
   const ready=o.stage==='ready',items=o.items||[o.k]
   if(ready)box(a-47,y-4,94,34,'#08715d',7)
   label(({waiting:'Ordered',cooking:Math.ceil(o.cook)+'s',ready:'Plating',delivering:'On the way',eating:'Dining'})[o.stage]||'Seating',a,y+20,13,ready?'#ffffff':'#7f3328')
   box(a-46,y+36,92,7,'#654438');box(a-46,y+36,92*Math.min(1,o.life/(60+4*g.comfort)),7,o.life<12?'#f74740':'#1d8877')
  }
 }
 outside()
 g.orders.forEach((o,i)=>{if(o&&o.arrive<1){travel(i,o,false);if(o.party===2)travel(i+6,{...o,id:o.companion},false)}})
 for(let d of departures)travel(d.i,d,true)
 drawStaff()

 const hour=gameHour();if(hour<6||hour>=20){box(0,0,1220,480,'#14234828');label('NIGHT SERVICE',870,105,15,'#ffdc83')}
 drawOrderLabels();drawIncome()
}



function drawStaff(){
 for(let n=0;n<g.servers;n++){
  const trip=g.serverTrips?.[n],route=trip?serverRoute(trip.table,n):null
  let pos={x:254,y:164+n*36,dx:0,dy:0},walk=0,carrying=false
  if(trip){
   const p=Math.min(1,trip.distance/route.length)
   pos=routePosition(route,trip.returning?1-p:p)
   if(trip.returning){pos.dx*=-1;pos.dy*=-1}
   walk=.001+(trip.returning?route.length:0)/120+trip.distance/120
   carrying=!trip.returning&&g.orders[trip.table]?.stage==='delivering'
  }
  c.save();c.translate(pos.x,pos.y);c.scale(.8,.8)
  const facing=pos.dx<0?-1:1,back=pos.dy<0&&Math.abs(pos.dy)>Math.abs(pos.dx)
  person(0,0,12+n*9,false,walk,facing,0,true,back)
  box(-13,3,26,22,interiors[g.type].apron,3)
  if(carrying){const order=g.orders[trip.table],dish=order?.k||0;box(-18,-3,36,5,'#d9e5d8',3);dot(0,-8,9,['#eab866','#e49752','#d36b38','#e5cf7c','#b95c40','#e3a45a'][dish]);label((dishes[dish]?.[0]||'').slice(0,8),0,-21,9,'#fff5d8')}
  c.restore()
 }
}

function drawOrderLabels(){
 for(let i=0;i<6;i++){
  const o=g.orders[i]
  if(!o||o.arrive<1)continue
  const x=372+i%3*243,y=255+Math.floor(i/3)*153
  const ready=o.stage==='ready',items=o.items||[o.k]
  box(x-77,y-101,154,35,'#152e2b44',8)
  box(x-77,y-103,154,35,o.vip?'#ffce44':ready?'#08715d':'#392b42',8)
  const color=o.vip?'#4c2b21':'#fff5d8'
  label((o.vip?'VIP / ':'T'+(i+1)+' / ')+(o.party||1)+' guest'+(o.party===2?'s':''),x,y-89,12,color)
  label(items.length+' item'+(items.length===1?'':'s')+' / '+rm(o.price),x,y-75,12,color)
 }
}

function drawIncome(){
 for(const f of g.floaters){
  const x=372+f.table%3*243,y=255+Math.floor(f.table/3)*153+30-(2.2-f.life)*16
  c.save();c.globalAlpha=Math.min(1,f.life*2);c.font='900 19px system-ui';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#12382d';c.strokeText(f.text,x,y);c.fillStyle='#c9ff9c';c.fillText(f.text,x,y);c.restore()
 }
}
