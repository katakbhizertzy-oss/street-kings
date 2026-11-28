
const cv=document.getElementById('c'),x=cv.getContext('2d');cv.width=960;cv.height=540;x.imageSmoothingQuality='high';
const R=Math.random,sg=Math.sign,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let IM={},UI={},IT={},FX={},BG,AT={},scr='menu',now=0,shake=0,msgs=[],fx=[],hold={},buf=null,audio,freeze=0,drops=[];
const ST=[['NORTHSIDE','Iron Wolves','Bruno'],['OLD MARKET','Red Vultures','Razor'],['TERMINAL 09','Black Serpents','Kane'],['INDUSTRIAL ZONE','Concrete Saints','Morgan'],['DOWNTOWN','Night Reapers','Vex'],['BLACK HARBOR','Harbor Kings','Dante']];
const HUE=[0,330,200,60,280,170],TINT=['#a00','#a30','#06a','#880','#a0a','#08a'];
const TY={thug:{h:40,s:70,d:6},runner:{h:30,s:130,d:5},heavy:{h:95,s:52,d:14,sc:1.4},soldier:{h:60,s:85,d:9}};
const A={L1:{d:.3,w:[.5,.9],dm:8,kb:60,r:100},L2:{d:.3,w:[.5,.9],dm:9,kb:70,r:100},H:{d:.5,w:[.55,.9],dm:20,kb:240,r:120,dn:1},K:{d:.42,w:[.4,.9],dm:13,kb:130,r:130},U:{d:.4,w:[.45,.85],dm:16,kb:80,r:95,dn:1},J:{d:.4,w:[.1,.9],dm:12,kb:110,r:110}};
const AC={L1:['punch',[0,1]],L2:['punch',[-2,-1]],H:['heavy',[0,1,2]],K:['kick',[-4,-3,-2,-1]],U:['uppercut',[1,2]],J:['kick',[-2,-1]]};
const cellsC={};function cells(k,a,ix){const key=k+a+ix,m=D.meta[k][a];return cellsC[key]||(cellsC[key]=ix.map(i=>m[(i+m.length)%m.length]))}
let S,P,E,stg,cam,lock,wv,boss,W=3600,gates=[700,1500,2300,3000],go=0,t0=0,jx=0,jy=0,paused=0;
const def=()=>({lvl:1,xp:0,cash:0,rep:0,up:{t:0,m:0,s:0},own:[],cur:0,pct:[0,0,0,0,0,0]});
function snd(f,d,ty='square',v=.08,sl=0){try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.type=ty;o.frequency.value=f;if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),audio.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}
const save=()=>{try{localStorage.setItem('sk_v1',JSON.stringify({v:1,S}))}catch(e){}};
function ld(){try{const o=JSON.parse(localStorage.getItem('sk_v1'));if(o&&o.v==1&&o.S&&o.S.up&&o.S.own&&o.S.pct.length==6&&o.S.lvl>0)return o.S}catch(e){}return null}
const maxhp=()=>100+(S.lvl-1)*10+S.up.m*25,dmgm=()=>1+(S.lvl-1)*.08+S.up.t*.15;
function hueCv(img,deg){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);if(!deg)return c;const d=g.getImageData(0,0,c.width,c.height),p=d.data,a=deg*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
const m=[.213+co*.787-si*.213,.715-co*.715-si*.715,.072-co*.072+si*.928,.213-co*.213+si*.143,.715+co*.285+si*.14,.072-co*.072-si*.283,.213-co*.213-si*.787,.715-co*.715+si*.715,.072+co*.928+si*.072];
for(let i=0;i<p.length;i+=4){const r=p[i],gg=p[i+1],b=p[i+2];p[i]=r*m[0]+gg*m[1]+b*m[2];p[i+1]=r*m[3]+gg*m[4]+b*m[5];p[i+2]=r*m[6]+gg*m[7]+b*m[8]}g.putImageData(d,0,0);return c}
function start(i){stg=i;S.cur=i;for(const k of['thug','runner','heavy','soldier','boss'])AT[k]=hueCv(IM[k],HUE[i]);AT.raka=IM.raka;
P={x:150,y:440,z:0,vz:0,vx:0,f:1,hp:maxhp(),sta:100,st:'i',t:0,at:null,atn:'L1',cmb:0,last:-9,hit:new Set,inv:0,cnt:0,ct:0};E=[];drops=[];fx=[];cam=0;lock=null;wv=0;boss=null;go=0;scr='play';paused=0;msgs=[[ST[i][0]+' — '+ST[i][1]+' territory',3]];setUI(1)}
function spawn(){const w=wv++;if(w==3){const hp=300+stg*90;boss={k:'boss',boss:1,x:cam+900,y:440,z:0,f:-1,hp,mx:hp,spd:78,d:12+stg*2,st:'ap',t:0,cd:1.2,vx:0,sc:1.55,ph:1,n:ST[stg][2],sp:1,an:0};E.push(boss);msgs.push(['BOSS: '+boss.n+' of the '+ST[stg][1],3]);snd(90,.6,'sawtooth',.15,-30)}
else{const ts=['thug','runner','heavy','soldier'],n=2+w+(stg>2?1:0);for(let i=0;i<n;i++){const ty=ts[Math.min(3,(R()*(1+w+(stg>1?1:0)))|0)],T=TY[ty];E.push({k:ty,x:cam+(i%2?1000:-40),y:370+R()*130,z:0,f:-1,hp:T.h+stg*8,mx:T.h+stg*8,spd:T.s,d:T.d+stg,st:'ap',t:0,cd:.6+R()*1.5,vx:0,sc:T.sc||1.2,sp:1,an:0})}}lock=cam;go=0}
const fxAdd=(k,X,Y,d=.3,sc=1)=>fx.push({k,x:X,y:Y,t:0,d,sc});
function hurtP(d,from,kb){if(P.inv>0||P.st=='dn'||P.st=='gu'||P.st=='d')return;const fr=sg(from-P.x)==P.f;
if(P.st=='b'&&fr&&P.sta>0){P.sta-=18;snd(200,.08,'triangle',.1);d*=.15;fxAdd('spark',P.x+P.f*35,P.y-70,.2,.7);if(P.sta<=0)P.st='i';P.vx=-P.f*80}
else{d*=1-S.up.s*.12;P.hp-=d;P.st='h';P.t=0;P.at=null;P.vx=-sg(from-P.x)*kb*.8;P.cmb=0;P.cnt=0;P.inv=.25;snd(110,.12,'sawtooth',.12);shake=6;freeze=.05;fxAdd('red',P.x,P.y-70,.3,.8);if(d>=14){P.st='dn';P.t=0;P.z=0;P.inv=1.1;fxAdd('crack',P.x,P.y,.5,1)}}
if(P.hp<=0){P.hp=0;scr='over';setUI(0)}}
const act=k=>buf={k,t:now};
function tryAct(){if(!buf||now-buf.t>.22)return;const k=buf.k;const fr=P.st=='i'||P.st=='w',cn=P.st=='a'&&P.t>P.at.d*.6;
if(k=='J'){if(!fr)return;P.vz=560;P.st='j';P.t=0;P.at=null;buf=null;fxAdd('dust',P.x,P.y,.4,.6);snd(300,.1,'sine',.06,300);return}
let a;if(P.st=='j'){if(P.at)return;a=k=='K'||k=='L'||k=='H'||k=='U'?'J':null;if(!a)return}
else{if(!fr&&!cn)return;if(k=='L'){P.cmb=(cn&&now-P.last<.6)?P.cmb+1:0;if(P.cmb>2)P.cmb=0;a=['L1','L2','H'][P.cmb]}else a=k}
P.at=A[a];P.atn=a;P.t=0;P.hit=new Set;P.last=now;if(P.st!='j')P.st='a';buf=null;snd(240,.07,'triangle',.06,-100)}
function dodge(){if((P.st=='i'||P.st=='w')&&P.sta>=20){P.sta-=20;P.st='d';P.t=0;P.inv=.35;P.vx=P.f*420;fxAdd('speed',P.x-P.f*40,P.y-60,.3,.9);snd(500,.1,'sine',.05,-200)}}
function interact(){let b=null,bd=90;for(const d of drops){const q=Math.hypot(d.x-P.x,(d.y-P.y)*2);if(q<bd){bd=q;b=d}}if(!b)return;drops=drops.filter(d=>d!=b);if(b.k=='cash')S.cash+=40;else if(b.k=='kit')P.hp=Math.min(maxhp(),P.hp+40);else P.sta=100;snd(700,.15,'square',.08,300);msgs.push([b.k=='cash'?'+$40':b.k=='kit'?'+40 HP':'Stamina refill',1])}
function dmgE(e,d,kb,dn,f,hv){e.hp-=d;P.cnt++;P.ct=2;shake=Math.max(shake,dn?10:4);freeze=dn?.07:.035;fxAdd(hv?'burst':'spark',e.x,e.y-85,.25,hv?1.2:.9);if(dn)fxAdd('red',e.x,e.y-70,.3,1);snd(dn?70:140,.1,'sawtooth',.14,-40);
if(e.boss&&e.hp>0){e.x+=f*8;if(e.st!='at'){e.st='h';e.t=0}}else{e.vx=f*kb;if(e.hp>0&&!dn){e.st='h';e.t=0;e.an=0}}
if(dn&&e.hp>0){e.st='dn';e.t=0;e.an=0;fxAdd('crack',e.x,e.y,.5,1)}
if(e.boss&&e.hp>0&&((e.ph==1&&e.hp<e.mx*.66)||(e.ph==2&&e.hp<e.mx*.33))){e.ph++;e.st='dn';e.t=0;fxAdd('wave',e.x,e.y-50,.5,1.6);msgs.push(['PHASE '+e.ph+'!',1.5]);snd(60,.5,'sawtooth',.15)}
if(e.hp<=0){e.st='x';e.t=0;e.an=0;fxAdd('crack',e.x,e.y,.5,1);const b=e.boss;S.cash+=b?300:12+(R()*10|0);S.xp+=b?160:18;S.rep+=b?25:2;S.pct[stg]=Math.min(100,S.pct[stg]+(b?40:10));if(R()<(b?1:.28))drops.push({k:['cash','kit','can'][b?1:(R()*3|0)],x:e.x,y:e.y,t:0});while(S.xp>=S.lvl*100){S.xp-=S.lvl*100;S.lvl++;P.hp=maxhp();msgs.push(['LEVEL UP! Lv '+S.lvl,2]);snd(600,.3,'square',.1,400)}}}
function upP(dt){P.inv-=dt;P.t+=dt;P.ct-=dt;if(P.ct<=0)P.cnt=0;P.sta=Math.min(100,P.sta+(P.st=='b'?5:18)*dt);P.x+=P.vx*dt;P.vx*=Math.pow(.003,dt);
const dx=(hold.r?1:0)-(hold.l?1:0)+jx,dy=(hold.d?1:0)-(hold.u?1:0)+jy;
if(P.st=='i'||P.st=='w'||P.st=='b'){if(hold.b&&P.sta>3)P.st='b';else{P.st=(Math.abs(dx)+Math.abs(dy)>.25)?'w':'i';P.x+=cl(dx,-1,1)*190*dt;P.y+=cl(dy,-1,1)*110*dt;if(Math.abs(dx)>.25)P.f=sg(dx)}}
if(P.st=='a'&&P.t>P.at.d){P.st='i';P.at=null}
if(P.st=='j'){P.z+=P.vz*dt;P.vz-=1600*dt;P.x+=cl(dx,-1,1)*150*dt;if(P.at&&P.t>P.at.d)P.at=null;if(P.z<=0){P.z=0;P.st='i';P.at=null;fxAdd('dust',P.x,P.y,.4,.7)}}
if(P.st=='h'&&P.t>.28)P.st='i';if(P.st=='dn'&&P.t>1)P.st='gu',P.t=0;if(P.st=='gu'&&P.t>.5)P.st='i';if(P.st=='d'&&P.t>.3)P.st='i';
P.y=cl(P.y,360,510);P.x=cl(P.x,lock!==null?lock+30:30,lock!==null?lock+930:W-30);tryAct();
const a=P.at;if(a&&(P.st=='a'||P.st=='j')){const f=P.t/a.d;if(f>=a.w[0]&&f<=a.w[1])for(const e of E){if(e.st=='x'||e.st=='dn'||P.hit.has(e))continue;const d=(e.x-P.x)*P.f;if(d>-15&&d<a.r+(e.boss?25:0)&&Math.abs(e.y-P.y)<24&&Math.abs(e.z-P.z)<70){P.hit.add(e);dmgE(e,a.dm*dmgm()*(R()<.1?2:1),a.kb,a.dn,P.f,P.atn=='H'||P.atn=='U')}}}}
function upE(e,dt){e.t+=dt;e.cd-=dt;e.x+=e.vx*dt;e.vx*=Math.pow(.003,dt);e.x=cl(e.x,(lock??0)-60,(lock??W-960)+1020);const dx=P.x-e.x,dy=P.y-e.y;
if(e.st=='x'){if(e.t>1.3)e.dead=1;return}
if(e.st=='h'){if(e.t>.32)e.st='ap',e.an=0;return}if(e.st=='dn'){if(e.t>1.1){e.st='gu';e.t=0}return}if(e.st=='gu'){if(e.t>.45)e.st='ap';return}
const rg=e.boss?115:82,free=E.filter(o=>o.st=='at'&&o!=e).length<(e.boss?3:2);
if(e.st=='ap'){e.f=sg(dx)||e.f;const near=Math.abs(dx)<rg*.9&&Math.abs(dy)<14,pu=e.boss?1+(e.ph-1)*.25:1;e.mv=false;
if(!near){const keep=free||e.boss?0:170,tx=dx-sg(dx)*keep;if(Math.abs(tx)>8){e.x+=sg(tx)*e.spd*pu*dt;e.mv=true}if(Math.abs(dy)>8){e.y+=sg(dy)*e.spd*.6*dt;e.mv=true}}
if(near&&e.cd<=0&&free&&P.st!='dn'){e.st='at';e.t=0;e.hitd=0;e.sp=e.boss&&e.ph>1&&R()<.4?2:e.boss&&e.ph==3&&R()<.35?3:(e.k=='heavy'&&R()<.4?3:1);e.alt=!e.alt}
else if(e.boss&&e.cd<=0&&Math.abs(dx)>260&&e.ph>1){e.st='at';e.t=0;e.sp=4;e.hitd=0}}
else if(e.st=='at'){const sp=e.sp,d=sp==4?.9:.65/(e.boss?1+(e.ph-1)*.3:1),f=e.t/d;
if(sp==4&&f>.2&&f<.9){e.x+=e.f*480*dt;if(!e.hitd&&Math.abs(P.x-e.x)<65&&Math.abs(P.y-e.y)<24&&P.z<40){e.hitd=1;hurtP(e.d*1.4,e.x,300)}}
else if(sp<4&&f>.5&&f<.85&&!e.hitd){const rr=sp==3?200:sp==2?rg*1.25:rg;if((sp==3||(P.x-e.x)*e.f>-25)&&Math.abs(P.x-e.x)<rr&&Math.abs(P.y-e.y)<(sp==3?42:24)&&P.z<55){e.hitd=1;hurtP(e.d*(sp==3?1.6:sp==2?1.3:1),e.x,sp>1?260:120);if(sp==3){shake=10;fxAdd('wave',e.x,e.y-40,.4,1.4)}}}
if(f>=1){e.st='ap';e.cd=e.boss?.9:1+R()*1.3}}}
function upG(dt){upP(dt);for(const e of E)upE(e,dt);E=E.filter(e=>!e.dead);for(const d of drops)d.t+=dt;
if(wv<4&&P.x>gates[wv]&&lock===null&&!(wv==3&&E.length))spawn();
if(lock!==null&&!E.length){lock=null;go=3;if(wv==4){S.pct[stg]=100;if(!S.own.includes(stg))S.own.push(stg);const r=200+stg*100;S.cash+=r;save();msgs.push(['DISTRICT CAPTURED! +$'+r,3]);scr='win';setUI(0);snd(500,.5,'square',.1,500)}}
cam+=(cl(P.x-420,0,lock!==null?lock:W-960)-cam)*Math.min(1,7*dt);shake*=Math.pow(.0005,dt);for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);msgs.forEach(m=>m[1]-=dt);msgs=msgs.filter(m=>m[1]>0);go-=dt}
// animation
function pick(l,p){return l[Math.min(l.length-1,Math.max(0,(p*l.length)|0))]}
function loopC(l,t,fps){return l[((t*fps)|0)%l.length]}
function cellP(){const k='raka',m=D.meta.raka;switch(P.st){case'w':return loopC(m.walk,P.t+now*0,13);case'a':return pick(cells(k,...AC[P.atn]),P.t/P.at.d);case'j':if(P.at)return pick(cells(k,...AC.J),P.t/P.at.d);return P.vz>200?m.jump[1]:P.vz>-200?m.jump[2]:m.jump[3];case'b':return m.heavy[4];case'h':return m.fall[0];case'dn':return pick(m.fall,Math.min(.99,P.t/.5));case'gu':return pick(m.getup.slice().reverse(),P.t/.5);case'd':return loopC(m.run,P.t,18)}return loopC(m.idle,P.t+now,8)}
function cellE(e){const m=D.meta[e.k];e.an+=0;switch(e.st){case'h':return m.fall[0];case'dn':return pick(m.fall,Math.min(.99,e.t/.5));case'x':return pick(m.fall,Math.min(.99,e.t/.5));case'gu':return pick(m.getup.slice().reverse(),e.t/.45);case'at':{if(e.sp==4)return loopC(m.run,e.t,16);const an=e.sp==3?AC.H:e.sp==2?AC.K:(e.alt?AC.L1:AC.L2);return pick(cells(e.k,...an),e.t/(.65/(e.boss?1+(e.ph-1)*.3:1)))}}return e.mv?loopC(m.walk,now,12):loopC(m.idle,now+e.x*.01,7)}
function spr(k,c,X,Y,fc,sc,al){x.save();x.globalAlpha=al==null?1:al;x.translate(Math.round(X),Math.round(Y));x.scale(fc*sc,sc);x.drawImage(AT[k],(c%10)*210,((c/10)|0)*170,210,170,-105,-166,210,170);x.restore()}
function bgd(){const w=966,o=-(cam*.6%(w*2));for(let i=0;i<4;i++){const px=o+i*w;if(px>960||px<-w)continue;x.save();x.translate(px+(i%2?w:0),0);x.scale(i%2?-1:1,1);x.drawImage(BG,0,0,w,540);x.restore()}x.globalAlpha=.2;x.fillStyle=TINT[stg];x.fillRect(0,0,960,540);x.globalAlpha=1}
function shadow(X,Y,w){x.fillStyle='#0007';x.beginPath();x.ellipse(X,Y+2,w,10,0,0,7);x.fill()}
function draw(){x.clearRect(0,0,960,540);x.save();if(shake>.4)x.translate((R()-.5)*shake,(R()-.5)*shake);bgd();x.translate(-cam,0);
const L=[{y:P.y,p:1},...E.map(e=>({y:e.y,e}))].sort((a,b)=>a.y-b.y);
for(const d of drops){const im=IT[d.k];x.drawImage(im,d.x-24,d.y-44+Math.sin(d.t*4)*4,48,im.height*48/im.width)}
for(const o of L){const e=o.e;if(!e){shadow(P.x,P.y,48);spr('raka',cellP(),P.x,P.y-P.z,P.f,1.25,P.inv>0&&P.st!='dn'&&P.st!='d'&&((now*24)|0)%2?.5:1)}
else{shadow(e.x,e.y,e.boss?72:48);spr(e.k,cellE(e),e.x,e.y,e.f,e.sc,e.st=='x'?Math.max(0,1-Math.max(0,e.t-.6)/.7):1);
if(!e.boss&&e.st!='x'){x.fillStyle='#000a';x.fillRect(e.x-25,e.y-e.sc*150,50,5);x.fillStyle='#d33';x.fillRect(e.x-25,e.y-e.sc*150,50*e.hp/e.mx,5)}}}
for(const f of fx){const l=FX[f.k],im=l[Math.min(l.length-1,(f.t/f.d*l.length)|0)],w=im.width*f.sc*(f.k=='speed'?1.4:1),h=im.height*f.sc;x.save();x.translate(f.x,f.y);if(f.k=='speed')x.scale(P.f,1);x.drawImage(im,-w/2,-h/2,w,h);x.restore()}
x.restore();hud()}
function T(s,X,Y,sz=20,c='#fff',al='left'){x.font='bold '+sz+'px Impact,sans-serif';x.textAlign=al;x.fillStyle='#000';x.fillText(s,X+2,Y+2);x.fillStyle=c;x.fillText(s,X,Y)}
const BR={hp:{x:170,y:62,x2:522,y2:134},sta:{x:162,y:50,x2:503,y2:104},xp:{x:190,y:88,x2:560,y2:150},boss:{x:150,y:62,x2:580,y2:128}},BC={hp:'#d22',sta:'#fc3',xp:'#3c6',boss:'#c0f'};
function bar(n,X,Y,sc,v){const im=UI[n],b=BR[n];x.drawImage(im,X,Y,im.width*sc,im.height*sc);x.fillStyle=BC[n];x.fillRect(X+b.x*sc,Y+b.y*sc,(b.x2-b.x)*sc*cl(v,0,1),(b.y2-b.y)*sc)}
function nine(im,X,Y,W,H,b=24,d=11){const w=im.width,h=im.height,xs=[0,b,w-b,w],ys=[0,b,h-b,h],xd=[X,X+d,X+W-d,X+W],yd=[Y,Y+d,Y+H-d,Y+H];for(let i=0;i<3;i++)for(let j=0;j<3;j++)x.drawImage(im,xs[i],ys[j],xs[i+1]-xs[i],ys[j+1]-ys[j],xd[i],yd[j],xd[i+1]-xd[i],yd[j+1]-yd[j])}
function ic(im,X,Y,w){x.drawImage(im,X,Y,w,im.height*w/im.width)}
function hud(){bar('hp',14,8,.52,P.hp/maxhp());bar('sta',16,60,.42,P.sta/100);bar('xp',12,92,.36,S.xp/(S.lvl*100));T('Lv'+S.lvl,222,123,16);
ic(UI.cash,14,132,26);T(S.cash,46,155,20,'#6f6');ic(UI.rep,110,130,30);T(S.rep,146,155,20,'#fc3');
if(P.cnt>1){const im=UI.combo;x.drawImage(im,730,64,im.width*.9,im.height*.9);T(P.cnt,730+im.width*.9*.84,64+im.height*.9*.66,30,'#fff','center')}
ic(UI.pause,908,8,40);T(ST[stg][0]+' · '+ST[stg][1]+' '+S.pct[stg]+'%',890,34,17,'#fff','right');
nine(UI.panel,300,498,360,34);T(lock!==null?'Defeat '+(boss&&E.includes(boss)?boss.n:'the gang')+' ('+E.length+')':wv==4?'Done':'Push forward →',480,521,16,'#fc3','center');
if(boss&&E.includes(boss)){bar('boss',270,50,.7,boss.hp/boss.mx);T(boss.n.toUpperCase()+' · PHASE '+boss.ph,480,48,15,'#fff','center')}
if(go>0&&((now*4)|0)%2)T('GO →',900,280,44,'#fc3','right');msgs.forEach((m,i)=>T(m[0],480,170+i*34,28,'#fff','center'))}
const BT={};function btn(l,X,Y,w,h,fn){nine(UI.panel,X,Y,w,h);T(l,X+w/2,Y+h/2+8,22,'#fff','center');BT[l]=[X,Y,w,h,fn]}
function menu(){x.drawImage(BG,0,0,960,540);x.fillStyle='#000a';x.fillRect(0,0,960,540);T('STREET KINGS',480,150,84,'#e33','center');T('RULE THE STREETS.',480,196,26,'#fff','center');
btn('NEW GAME',340,250,280,56,()=>{S=def();scr='intro'});btn('FULLSCREEN',340,390,280,56,goFS);if(ld())btn('CONTINUE',340,320,280,56,()=>{S=ld();scr='map'});T('J punch · K heavy · L kick · I uppercut · Space jump · Shift dodge · B block · E pick up',480,505,15,'#ccc','center')}
const INTRO=['Raka returns to Vantara City after years away.','His neighborhood has fallen to six rival gangs.','One by one, he will take the streets back.','','Tap / press any key'];
function map(){x.drawImage(BG,0,0,960,540);x.fillStyle='#000b';x.fillRect(0,0,960,540);ic(UI.map,150,6,44);T('VANTARA CITY — TERRITORY MAP',480,46,30,'#fff','center');
ST.forEach((s,i)=>{const X=60+(i%3)*300,Y=70+((i/3)|0)*150,own=S.own.includes(i),unl=i<=S.own.length;nine(UI.panel,X,Y,260,130);x.globalAlpha=own||unl?1:.45;ic(own?IT.flagG:IT.flag,X+196,Y+14,54);x.globalAlpha=1;T(s[0],X+14,Y+36,21);T(s[1],X+14,Y+62,16,'#ddd');T(own?'PLAYER CONTROLLED':unl?'RIVAL CONTROLLED '+S.pct[i]+'%':'LOCKED',X+14,Y+88,15,own?'#6f6':'#fc3');T('Boss: '+s[2],X+14,Y+112,15,'#ccc');if(unl&&!own)BT['f'+i]=[X,Y,260,130,()=>start(i)]});
ic(IT.wrench,56,376,40);T('HIDEOUT  ·  $'+S.cash,104,408,22,'#6f6');
[['Training',IT.gloves,'t'],['Medical',IT.kit,'m'],['Security',IT.badge,'s']].forEach(([l,im,k],i)=>{const c=150+S.up[k]*150,X=60+i*300;btn(l+' Lv'+S.up[k]+' · $'+c,X,424,270,50,()=>{if(S.cash>=c&&S.up[k]<5){S.cash-=c;S.up[k]++;save();snd(500,.15)}});ic(im,X+6,431,40)});
T('Level '+S.lvl+' · Rep '+S.rep+' · Training +15% dmg · Medical +25 HP · Security -12% dmg',60,505,15,'#ccc')}
function over_(){x.fillStyle='#000';x.fillRect(0,0,960,540);T('YOU WERE BEATEN DOWN',480,240,50,'#e33','center');btn('RETRY',340,290,280,56,()=>start(stg));btn('MAP',340,360,280,56,()=>scr='map')}
function pauseS(){draw();x.fillStyle='#000a';x.fillRect(0,0,960,540);T('PAUSED',480,200,50,'#fff','center');btn('RESUME',340,230,280,52,()=>{scr='play';setUI(1)});btn('SAVE',340,296,280,52,()=>{save();msgs.push(['Saved',1.5])});btn('MAP',340,362,280,52,()=>{scr='map';setUI(0)})}
function setUI(on){for(const id of['j','bL','bH','bK','bU','bJ','bD','bB','bI'])document.getElementById(id).style.display=on?'block':'none'}
let last=0;function loop(ts){requestAnimationFrame(loop);let dt=Math.min(.033,(ts-last)/1000||0);last=ts;now+=dt;for(const k in BT)delete BT[k];
if(scr=='play'){if(freeze>0)freeze-=dt;else upG(dt);draw()}else if(scr=='menu')menu();else if(scr=='intro'){x.fillStyle='#000';x.fillRect(0,0,960,540);INTRO.forEach((s,i)=>T(s,480,180+i*40,24,'#fff','center'))}else if(scr=='map')map();else if(scr=='over')over_();else if(scr=='pause')pauseS();else if(scr=='win'){draw();x.fillStyle='#000a';x.fillRect(0,0,960,540);T(S.own.length>=6?'VANTARA CITY IS YOURS':'DISTRICT CAPTURED',480,250,48,'#fc3','center');T('Tap / press any key',480,300,20,'#fff','center')}}
function pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*540/r.height]}
function goFS(){const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen){d.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}}
document.addEventListener('pointerdown',goFS);document.addEventListener('fullscreenchange',()=>{cv.style.cssText=document.fullscreenElement?'width:100%;height:100%;max-width:none;max-height:none;aspect-ratio:auto':''});
cv.addEventListener('pointerdown',e=>{goFS();audio=audio||new AudioContext();const[X,Y]=pt(e);if(scr=='intro'||scr=='win'){scr='map';return}if(scr=='play'&&X>900&&Y<56){scr='pause';setUI(0);return}for(const k in BT){const b=BT[k];if(X>b[0]&&X<b[0]+b[2]&&Y>b[1]&&Y<b[1]+b[3]){b[4]();snd(400,.06);return}}});
const km={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyB:'b'};
addEventListener('keydown',e=>{if(e.repeat)return;if(scr=='intro'||scr=='win'){scr='map';return}if(km[e.code])hold[km[e.code]]=1;if(e.code=='Escape'){if(scr=='play'){scr='pause';setUI(0)}else if(scr=='pause'){scr='play';setUI(1)}}if(scr!='play')return;const m={KeyJ:'L',KeyK:'H',KeyL:'K',KeyI:'U',Space:'J'}[e.code];if(m){e.preventDefault();act(m)}if(e.code.startsWith('Shift'))dodge();if(e.code=='KeyE')interact();if(e.code=='KeyF')goFS()});
addEventListener('keyup',e=>{if(km[e.code])hold[km[e.code]]=0});
const J=document.getElementById('j'),K=document.getElementById('k');
function jm(e){const r=J.getBoundingClientRect(),dx=e.clientX-r.left-65,dy=e.clientY-r.top-65,m=Math.hypot(dx,dy)||1,c=Math.min(m,45);jx=dx/m*c/45;jy=dy/m*c/45;if(Math.abs(jx)<.25)jx=0;if(Math.abs(jy)<.25)jy=0;K.style.left=30+dx/m*c+'px';K.style.top=30+dy/m*c+'px'}
J.addEventListener('pointerdown',e=>{J.setPointerCapture(e.pointerId);jm(e)});J.addEventListener('pointermove',e=>{if(e.buttons||e.pressure)jm(e)});['pointerup','pointercancel'].forEach(n=>J.addEventListener(n,()=>{jx=jy=0;K.style.left=K.style.top='30px'}));
const B=(id,f,u)=>{const el=document.getElementById(id);el.addEventListener('pointerdown',e=>{e.preventDefault();f()});if(u)['pointerup','pointerleave','pointercancel'].forEach(n=>el.addEventListener(n,u))};
B('bL',()=>act('L'));B('bH',()=>act('H'));B('bK',()=>act('K'));B('bU',()=>act('U'));B('bJ',()=>act('J'));B('bD',dodge);B('bB',()=>hold.b=1,()=>hold.b=0);B('bI',interact);B('bP',()=>{scr='pause';setUI(0)});
const li=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{document.title='MISSING '+s;j(s)};i.src=s});
(async()=>{for(const k of D.chars)IM[k]=await li('assets/chars/'+k+'.png');BG=await li('assets/bg/northside.jpg');
for(const k of D.ui)UI[k]=await li('assets/ui/'+k+'.png');for(const k of D.it)IT[k]=await li('assets/items/'+k+'.png');
IT.flagG=hueCv(IT.flag,120);for(const k in D.fx){FX[k]=[];for(let i=0;i<D.fx[k];i++)FX[k].push(await li('assets/fx/'+k+'_'+i+'.png'))}
const set=(id,k)=>document.getElementById(id).src=UI[k].src;set('jb','jb');set('k','jk');set('bL','l');set('bH','h');set('bK','k');set('bU','u');set('bJ','j');set('bD','d');set('bB','b');set('bI','i');set('bP','pause');
AT.raka=IM.raka;for(const k of['thug','runner','heavy','soldier','boss'])AT[k]=IM[k];stg=0;requestAnimationFrame(loop)})();
