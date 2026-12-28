// Pessoas: cada posto com computador ganha alguém trabalhando. Algumas levantam para reunião, café ou falar com a TI.
// Com o arquivo nomes.js, só aparece quem está na lista, no próprio lugar. Sem ele, as pessoas são fictícias.
// A aparência é sempre genérica: não representa como cada um é.
const GENTE=(()=>{
const EQ=typeof EQUIPE=='undefined'?null:EQUIPE,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,toque=matchMedia('(pointer:coarse)').matches;
let sem=90210;const rd=()=>(sem=(sem*16807)%2147483647)/2147483647,um=v=>v[Math.floor(rd()*v.length)];
/* ---------- formas ---------- */
function loft(an,k=14){const P=[],I=[],U=[];an.forEach(([y,a,b,x=0,z=0])=>{for(let i=0;i<k;i++){const w=i/k*6.28319;P.push(x+Math.cos(w)*a,y,z+Math.sin(w)*b);U.push(0,0)}});for(let j=0;j<an.length-1;j++)for(let i=0;i<k;i++){const a=j*k+i,b=j*k+(i+1)%k,c=a+k,d=b+k;I.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
const membro=(a,b,c=(a+b)/2)=>loft([[-.13,.004,.004],[-.1,a*.62,a*.62],[-.03,a*.95,a*.95],[.2,(a+c)/2,(a+c)/2],[.5,c,c],[.97,b,b],[1.06,b*.7,b*.7],[1.1,.004,.004]],10);
const elip=(a,b,c,x,y,z,s=12)=>new T.SphereGeometry(1,s,Math.round(s*.7)).scale(a,b,c).translate(x,y,z);
const casca=(a,b,c,y,z,te,rx)=>new T.SphereGeometry(1,18,10,0,6.2832,0,te).scale(a,b,c).rotateX(rx).translate(0,y,z);
// cabelo: acompanha o crânio, com a linha da testa, das têmporas e da nuca
const CRANIO=[[-.2,.05,.052,-.01],[.03,.05,.052,-.01],[.075,.05,.056,.0],[.12,.063,.08,.01],[.16,.073,.09,.008],[.2,.076,.094,.003],[.24,.07,.088,0],[.27,.05,.065,0],[.285,.02,.03,0],[.288,.001,.001,0]];
function cabelo(fr,la,nu,f,abre=0){const K=28,L=12,P=[],U=[],I=[],no=y=>{let i=1;while(i<CRANIO.length-1&&CRANIO[i][0]<y)i++;const a=CRANIO[i-1],b=CRANIO[i],k=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));return[1,2,3].map(q=>a[q]+(b[q]-a[q])*k)};
 for(let j=0;j<=L;j++)for(let i=0;i<K;i++){const w=i/K*6.28319,c=Math.sin(w),liso=k=>k*k*(3-2*k),y0=c>.35?la+(fr-la)*liso(Math.min(1,(c-.35)/.4)):c<-.1?la+(nu-la)*liso(Math.min(1,(-.1-c)/.5)):la,k=j/L,y=.288+(y0-.288)*Math.pow(k,1.5);let [a,b,z]=no(y);if(y<.17){const q=(.17-y)/.3;a=Math.max(a,.07)+abre*q;b=Math.max(b,.08-.03*Math.max(0,q))}const o=j==L?.001:f*Math.min(1,.55+k);P.push(Math.cos(w)*(a+o),y+(j<4?f*(1-j/4)*.9:0),z+c*(b+o));U.push(0,0)}
 for(let j=0;j<L;j++)for(let i=0;i<K;i++){const a=j*K+i,b=j*K+(i+1)%K;I.push(a,b,a+K,b,b+K,a+K)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
const FORMAS={
 tronco:loft([[-.13,.02,.02],[-.12,.13,.1],[-.05,.165,.122],[.08,.152,.112],[.2,.158,.112],[.33,.182,.118],[.41,.178,.108],[.455,.13,.088],[.485,.075,.066],[.5,.058,.058]],18),
 calcao:loft([[-.135,.02,.02],[-.13,.135,.105],[-.06,.172,.13],[.02,.166,.126],[.03,.15,.11]],16),
 cabeca:junta([loft([[-.04,.052,.052],[.04,.047,.05],[.075,.05,.056,0,.01],[.095,.052,.066,0,.018],[.12,.063,.08,0,.014],[.16,.073,.09,0,.008],[.2,.076,.094,0,.003],[.24,.07,.088],[.27,.05,.065],[.285,.02,.03],[.288,.002,.002]],18),elip(.012,.017,.014,0,.158,.1,8),elip(.01,.022,.014,.076,.168,0,8),elip(.01,.022,.014,-.076,.168,0,8)]),
 olhos:junta([elip(.0085,.0085,.005,.029,.183,.0905,8),elip(.0085,.0085,.005,-.029,.183,.0905,8),bx(.03,.005,.006,.029,.205,.0905),bx(.03,.005,.006,-.029,.205,.0905)]),
 boca:bx(.036,.005,.006,0,.127,.0905),
 curto:cabelo(.226,.186,.1,.009),
 longo:cabelo(.222,.03,-.13,.014,.02),
 coque:junta([cabelo(.224,.186,.1,.009),elip(.043,.043,.04,0,.25,-.115)]),
 barba:loft([[.078,.02,.02,0,.05],[.082,.045,.045,0,.045],[.1,.058,.062,0,.032],[.13,.067,.077,0,.016],[.15,.0745,.07,0,.0]],16),
 braco:membro(.052,.041),ante:membro(.039,.027),mao:elip(.03,.018,.05,0,0,.03,10),
 coxa:membro(.08,.058),canela:membro(.056,.041),
 sapato:junta([elip(.045,.036,.075,0,-.03,.035,10),elip(.043,.034,.065,0,-.034,.1,10),bx(.084,.02,.24,0,-.058,.05)]),
 cracha:bx(.05,.07,.006,.075,.27,.114),
 fone:junta([new T.TorusGeometry(.088,.007,6,18,Math.PI).translate(0,.19,0),elip(.014,.03,.028,.084,.178,0,8),elip(.014,.03,.028,-.084,.178,0,8),bx(.005,.005,.06,.072,.128,.045)]),
 xicara:new T.CylinderGeometry(.034,.027,.08,12).translate(0,.04,.05),
 sombra:new T.CircleGeometry(.3,20).rotateX(-Math.PI/2)};
const MAX=100,pecas={};
for(const k in FORMAS){const m=k=='sombra'?new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.2,depthWrite:false}):mk('#ffffff',/cabeca|mao|ante/.test(k)?.62:k=='sapato'?.5:.86,{side:T.DoubleSide}),q=/braco|ante|mao|coxa|canela|sapato/.test(k)?MAX*2:MAX,o=new T.InstancedMesh(FORMAS[k],m,q);o.frustumCulled=false;o.castShadow=false;o.receiveShadow=k!='sombra';o.name='gente';o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.setColorAt(0,new T.Color('#fff'));o.count=0;if(k=='sombra')o.renderOrder=2;cena.add(o);pecas[k]=o}
/* ---------- quem é quem ---------- */
const PELE=['#f0c8a8','#e3b08a','#cf9468','#b07648','#8a5733','#64402a'],CAB=['#17110e','#241811','#3a2416','#5b3a20','#8f6236','#16130f'],CALCA=['#1f2a3a','#2a3344','#23272b','#3b3f45','#4a4438'],CAMISA=['#0b8a6c','#0b8a6c','#0b8a6c','#20282a','#e6eae8','#2f4a63','#7c8a8c'],SOCIAL=['#dfe8ee','#a9c3d6','#e9e6df'];
const cor=c=>new T.Color(c);
const vaga=(x,z,r,n,alvo)=>({x,z,h:r+Math.PI,n,...alvo});
const pessoas=[];
PCS.forEach((pc,i)=>{const eq=EQ&&EQ.find(e=>e[1]==pc.ponto&&(e[2]<0||e[2]==pc.i));if(EQ&&!eq)return;let c=null,d=.95;for(const q of cadeiras){if(q[4]!=pc.n||Math.cos(q[3]-pc.r)<.8)continue;const e=Math.hypot(q[0]-pc.kx,q[2]-pc.kz);if(e<d){d=e;c=q}}if(!c)return;
 const ti=pc.ponto==18,s=pc.local||'',dir=/Diretoria/.test(s),fem=eq?!!eq[4]:!ti&&rd()<.45,h=c[3]+Math.PI,dx=pc.kx-c[0],dz=pc.kz-c[2],lx=Math.cos(h)*dx-Math.sin(h)*dz,lz=Math.sin(h)*dx+Math.cos(h)*dz;
 pessoas.push({ti,nome:eq?eq[0]:ti?'TI':'',funcao:eq?eq[5]:'',setor:eq?eq[3]:s.split(':')[0],fixo:/mesa em L|posto/.test(s)&&!/postos/.test(s)||dir||(eq&&eq[3]=='Migração'),fem,casa:{...vaga(c[0],c[2],c[3],pc.n),tec:[lx,lz]},f:rd()*50,esc:ti?1.02:fem?.94+rd()*.06:.98+rd()*.07,
  pele:cor(ti?'#e3b08a':um(eq?['#dcae8a','#d3a27d','#c99870']:PELE)),cab:cor(ti?'#1d1410':eq?um(CAB.slice(0,4)):rd()<.1?'#8d8c88':um(CAB)),calca:cor(ti?'#23272b':um(CALCA)),blusa:cor(ti?'#0b8a6c':dir?um(SOCIAL):um(CAMISA)),manga:dir||rd()<.2,sap:cor(um(['#15171a','#2c211a','#e8e8e6'])),
  estilo:ti?'curto':fem?(rd()<.65?'longo':'coque'):eq||rd()<.9?'curto':null,barba:!eq&&!ti&&!fem&&rd()<.4,fone:!ti&&/Help|Service|Migra|Atendimento/.test(s)&&!(eq&&!/Suporte|Service|Migra/.test(eq[3]))&&rd()<.75,cracha:!dir,faz:rd()})});
// deixa alguns lugares vazios, como num dia normal, mas nenhum setor fica sem gente
if(!EQ){const q={};pessoas.forEach(p=>q[p.setor]=(q[p.setor]||0)+1);for(let i=pessoas.length-1;i>=0;i--){const p=pessoas[i];if(!p.ti&&q[p.setor]>=9&&i%9==4){q[p.setor]--;pessoas.splice(i,1)}}}
/* ---------- quem levanta, para onde e quando (segundos) ---------- */
const de=(s,k,pula=0)=>pessoas.filter(p=>p.setor==s&&!p.ag&&!(EQ&&p.fixo)).slice(pula,pula+k),agenda=(ps,lug,ini,dur,per,tipo)=>ps.forEach((p,i)=>{const l=lug[i];if(l)p.ag={dest:l,ini:ini+i*2.4,dur,per,tipo}});
const R=(x,z,r)=>vaga(x,z,r,0,{olha:[17.65,2.25],mesa:1}),TR=(x,z,r)=>vaga(x,z,r,1,{olha:[.3,1.6],mesa:1});
const gA=EQ?[...de('Suporte',2,3),...de('Service Desk',1,1),...de('Comercial',1,1),...de('Homologação',1,2)]:[...de('Help Desk',1,2),...de('Service',1,3),...de('Migração',1,4),...de('MKT',1,1),...de('Homologação',1,3)];
agenda(gA,[R(17.67,1.47,Math.PI),R(16.77,3.03,0),R(17.67,3.03,0),R(16.77,1.47,Math.PI),R(18.57,3.03,0)],14,75,170,'reuniao');
const gB=EQ?[...de('Desenvolvimento',3,1),...de('Financeiro',1,1),...de('Suporte',2,6)]:[...de('Desenvolvimento',3,2),...de('Financeiro',1,1),...de('Help Desk',1,5),...de('Service',1,6)];
agenda(gB,[TR(1.89,1.2,Math.PI),TR(3.09,1.2,Math.PI),TR(1.93,3.1,0),TR(3.13,3.1,0),TR(4.29,1.2,Math.PI),TR(4.33,3.1,0)],0,60,190,'reuniao');gB.forEach(p=>p.ja=1);
const BQ=(x,z,q)=>vaga(x,z,q*Math.PI/2,0,{olha:[x-q*1.2,z],mesa:1,cafe:1});
agenda(EQ?[...de('Suporte',1,0),...de('Comercial',1,0)]:de('Migração',2,2),[BQ(9.56,3.25,-1),BQ(10.85,3.25,1)],34,45,150,'cafe');agenda(de('Homologação',1,1),[BQ(7.66,3.82,-1)],0,38,140,'cafe');
agenda(de('Desenvolvimento',1,1),[{x:20.72,z:1.95,h:Math.atan2(20.05-20.72,2.71-1.95),n:0,empe:1,olha:[20.05,2.71]}],48,26,160,'ti');
const breno=pessoas.find(p=>p.ti);
for(const p of pessoas){p.lugar=p.casa;p.x=p.casa.x;p.z=p.casa.z;p.y=p.casa.n*H;p.h=p.casa.h;p.k=0;p.est='fica';p.fase=0;p.vel=0;if(p.ag)p.prox=p.ag.ini;if(p.ja){p.lugar=p.ag.dest;p.x=p.lugar.x;p.z=p.lugar.z;p.h=p.lugar.h;p.y=p.lugar.n*H;p.fora=1;p.prox=p.ag.dur+pessoas.indexOf(p)*.05}}
/* ---------- movimento ---------- */
let relogio=0,fila=0;
const volta=a=>Math.atan2(Math.sin(a),Math.cos(a)),liso=k=>k*k*(3-2*k);
function parte(p){if(fila||!window.sede)return;const d=p.fora?p.casa:p.ag.dest;fila=1;const c=sede.rota(p.lugar.n,p.x,p.z,d.n,d.x,d.z);if(!c||c.length<2){p.prox=relogio+60;return}p.cam=c;p.i=1;p.vai=d;p.de=p.lugar;p.est='levanta';p.t=0}
function move(p,dt){
 if(p.est=='fica'){if(p.ag&&!calmo&&relogio>=p.prox)parte(p);return}
 if(p.est=='levanta'){p.t=Math.min(1,p.t+dt/1.3);const k=liso(p.t),a=p.cam[0];if(!p.de.empe)p.k=liso(Math.min(1,p.t*1.5));p.x=p.de.x+(a[0]-p.de.x)*k;p.z=p.de.z+(a[1]-p.de.z)*k;const b=p.cam[1];p.h+=volta(Math.atan2(b[0]-a[0],b[1]-a[1])-p.h)*(1-Math.exp(-dt*3));p.vel=.5;p.fase+=dt*2.6;if(p.t>=1)p.est='anda';return}
 if(p.est=='anda'){let r=1.28*dt;p.vel+=(1-p.vel)*dt*5;p.fase+=dt*5.7;while(r>0&&p.i<p.cam.length){const [x,z]=p.cam[p.i],d=Math.hypot(x-p.x,z-p.z);if(d<=r){p.x=x;p.z=z;r-=d;p.i++}else{p.x+=(x-p.x)/d*r;p.z+=(z-p.z)/d*r;p.h+=volta(Math.atan2(x-p.x,z-p.z)-p.h)*(1-Math.exp(-dt*7));r=0}}
  p.ay=altura(p.x,p.z,p.ay??p.y);p.y+=(p.ay-p.y)*(1-Math.exp(-dt*10));if(p.i>=p.cam.length){p.est='senta';p.t=0;p.ini=[p.x,p.z]}return}
 if(p.est=='senta'){const d=p.vai;p.t=Math.min(1,p.t+dt/1.4);const k=liso(p.t);p.x=p.ini[0]+(d.x-p.ini[0])*k;p.z=p.ini[1]+(d.z-p.ini[1])*k;p.y+=(d.n*H-p.y)*.2;p.h+=volta(d.h-p.h)*(1-Math.exp(-dt*5));p.vel*=Math.exp(-dt*3);p.fase+=dt*3*p.vel;if(!d.empe)p.k=1-liso(Math.max(0,p.t*1.6-.6));
  if(p.t>=1){p.est='fica';p.lugar=d;p.h=d.h;p.y=d.n*H;p.ay=p.y;p.vel=0;p.fora=!p.fora;p.prox=relogio+(p.fora?p.ag.dur:p.ag.per-p.ag.dur)}}}
/* ---------- corpo ---------- */
const V=()=>[0,0,0],mA=new T.Matrix4(),mB=new T.Matrix4(),mR=new T.Matrix4(),cc=new T.Color(),eul=new T.Euler(0,0,0,'YXZ');
let cs=1,sn=0,PX0=0,PY0=0,PZ0=0,ES=1;const mundo=(x,y,z)=>[PX0+(cs*x+sn*z)*ES,PY0+y*ES,PZ0+(-sn*x+cs*z)*ES];
function junto2(A,B,l1,l2,px,py,pz){let dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],d=Math.hypot(dx,dy,dz)||1e-4;const mx=(l1+l2)*.995;if(d>mx){const f=mx/d;B[0]=A[0]+dx*f;B[1]=A[1]+dy*f;B[2]=A[2]+dz*f;dx*=f;dy*=f;dz*=f;d=mx}const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));dx/=d;dy/=d;dz/=d;const o=px*dx+py*dy+pz*dz;px-=o*dx;py-=o*dy;pz-=o*dz;const q=Math.hypot(px,py,pz)||1;return[A[0]+dx*a+px/q*h,A[1]+dy*a+py/q*h,A[2]+dz*a+pz/q*h]}
function por(n,m,c){const o=pecas[n];if(o.count>=o.instanceMatrix.count)return;const i=o.count++;m.toArray(o.instanceMatrix.array,i*16);const a=o.instanceColor.array;a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
function osso(n,A,B,c,e=1){let yx=B[0]-A[0],yy=B[1]-A[1],yz=B[2]-A[2];const l=Math.hypot(yx,yy,yz)||1e-4;let ux=yy>.9*l||yy<-.9*l?1:0,uy=ux?0:1,zx=ux*0*0+(ux?0:0),xx,xy,xz;xx=uy*yz-0*yy;xy=0*yx-ux*yz;xz=ux*yy-uy*yx;const q=Math.hypot(xx,xy,xz)||1;xx/=q;xy/=q;xz/=q;const a=yx/l,b=yy/l,d=yz/l;const wx=xy*d-xz*b,wy=xz*a-xx*d,wz=xx*b-xy*a;mA.set(xx*e,yx,wx*e,A[0],xy*e,yy,wy*e,A[1],xz*e,yz,wz*e,A[2],0,0,0,1);por(n,mA,c)}
const PRETO=cor('#101314'),BRANCO=cor('#f4f6f5'),BOCA=cor('#8c4a42');
// posição dos ossos no espaço da pessoa: +z é a frente
function pose(p,t){
 const s=p.k,L=p.lugar,sent=1-s,d=p.est=='senta'?p.vai:L,tt=t+p.f,o={};
 // sentado
 const naMesa=!!d.tec,cafe=d.cafe,olh=d.olha,ciclo=(tt*.045+p.faz)%1;let le=.06,hy=0,hp=.1,mE=[.13,.62,.24],mD=[-.13,.62,.24];
 const resp=Math.sin(tt*1.5)*.004;
 if(naMesa){const [kx,kz]=d.tec,alc=Math.min(kz-.05,.5);le=.05+Math.max(0,kz-.5)*.7;const j=(f,a)=>Math.max(0,Math.sin(tt*f+a))*.012;
  if(ciclo<.55){mE=[kx+.09+Math.sin(tt*2.1)*.015,.8+j(11,0),alc];mD=[kx-.1+Math.sin(tt*2.7)*.015,.8+j(12.3,2),alc];hy=Math.sin(tt*.31)*.22;hp=.1+Math.sin(tt*.23)*.05}
  else if(ciclo<.85){mE=[kx+.1,.8+j(9,0)*.5,alc];mD=[kx-.27+Math.sin(tt*1.3)*.02,.795,alc+Math.cos(tt*1.1)*.02];hy=Math.sin(tt*.4)*.3;hp=.06}
  else if(p.fone){const g=Math.sin(tt*2.3);mE=[.2,.8,.3];mD=[-.2,.9+g*.05,.33+Math.cos(tt*1.7)*.04];hy=Math.sin(tt*.7)*.25;hp=.02+Math.sin(tt*3.1)*.03}
  else{mE=[.12,.775,.28];mD=[-.07,1.035,.17];le+=.05;hy=Math.sin(tt*.3)*.15;hp=.12}}
 else if(!d.empe){const fala=Math.floor(t/7)%6==Math.floor(p.f)%6;mE=[.14,.79,.33];mD=[-.14,.79,.33];if(cafe&&ciclo%.25<.09){mD=[-.05,1.03,.19]}else if(fala){mD=[-.2,.95+Math.sin(tt*2.6)*.06,.36+Math.cos(tt*2.1)*.05];mE=[.2,.9+Math.cos(tt*2.2)*.05,.36];hp=.02+Math.sin(tt*3)*.03}}
 if(olh&&p.est=='fica'){const a=volta(Math.atan2(olh[0]-p.x,olh[1]-p.z)-p.h);hy=Math.max(-.9,Math.min(.9,a))+Math.sin(tt*.5)*.12}
 if(p.ti&&visita){hy=volta(Math.atan2(20.72-p.x,1.95-p.z)-p.h);hy=Math.max(-1.1,Math.min(1.1,hy));hp=-.12;le=.02}
 // em pé e andando
 const f=p.fase,v=p.vel,pe=q=>{const a=f+q;return[Math.cos(a)*.3*v,.07+Math.max(0,-Math.sin(a))*.11*v]},a1=pe(0),a2=pe(Math.PI),bal=Math.cos(f)*v;
 const parado=p.est=='fica'&&d.empe;
 const m=(a,b)=>a*sent+b*s;
 const PL=[0,m(.555,.925-Math.abs(Math.sin(f))*.02*v+.012*v),m(-.07,0)];o.PL=PL;o.le=m(le,.035*v+.01);o.hy=s>.5&&!parado?hy*.2:hy;o.hp=m(hp,parado?.12:.03);o.resp=resp;o.gira=s*bal*-.1;
 const sl=Math.sin(o.le),cl=Math.cos(o.le),om=(x,y,z)=>[x,PL[1]+y*cl-z*sl,PL[2]+y*sl+z*cl];
 o.om=[om(.178,.405+resp,0),om(-.178,.405+resp,0)];
 const gE=parado?[.16,1.12+Math.sin(tt*2)*.04,.3]:[.23,.8+Math.abs(bal)*.03,.05-bal*.24],gD=parado?[-.14,1.08+Math.cos(tt*1.8)*.05,.32]:[-.23,.8+Math.abs(bal)*.03,.05+bal*.24];
 o.ma=[mE.map((q,i)=>m(q,gE[i])),mD.map((q,i)=>m(q,gD[i]))];
 o.qu=[[.088,PL[1]-.03,PL[2]],[-.088,PL[1]-.03,PL[2]]];const cr=p.faz>.5?.06:-.05;
 o.tor=[[m(.11,.09),m(.075,a1[1]),m(.36+cr,a1[0])],[m(-.11,-.09),m(.075,a2[1]),m(.36-cr,a2[0])]];
 o.gE=naMesa||d.mesa;return o}
let visita=false;
function desenhaP(p,t,det){const o=pose(p,t);ES=p.k<1?1+(p.esc-1)*p.k:p.esc;const eb=p.esc;PX0=p.x;PY0=p.y;PZ0=p.z;cs=Math.cos(p.h);sn=Math.sin(p.h);
 const lr=p.fem?.9:1;mR.makeRotationY(p.h).setPosition(PX0,PY0,PZ0);
 mB.makeRotationFromEuler(eul.set(o.le,o.gira,0)).setPosition(o.PL[0]*ES,o.PL[1]*ES,o.PL[2]*ES);const mt=mB.premultiply(mR).clone();
 mA.copy(mt).scale(v3.set(lr*eb,eb*(1+o.resp),eb*(p.fem?.94:1)));por('tronco',mA,p.blusa);if(det&&p.cracha){por('cracha',mA,BRANCO)}
 mA.copy(mt).scale(v3.set(lr*1.01,1,1));por('calcao',mA,p.calca);
 mB.makeRotationFromEuler(eul.set(o.hp-o.le,o.hy,0)).setPosition(0,.485*eb,0);const mc=mt.multiply(mB);mc.scale(v3.set(p.fem?.95:1,p.fem?.96:1,p.fem?.96:1));
 por('cabeca',mc,p.pele);if(p.estilo)por(p.estilo,mc,p.cab);if(p.barba)por('barba',mc,p.cab);if(p.fone)por('fone',mc,PRETO);if(det){por('olhos',mc,PRETO);por('boca',mc,BOCA)}
 for(let i=0;i<2;i++){const sx=i?-1:1,A=o.om[i],B=o.ma[i],pol=p.k<.5?[sx*.55,-1,-.25]:[sx*.12,-.2,-1],E=junto2(A,B,.275,.25,...pol);A[0]*=lr;
  const a=mundo(...A),e=mundo(...E),b=mundo(...B);osso('braco',a,e,p.blusa,eb*(p.fem?.86:1));osso('ante',e,b,p.manga?p.blusa:p.pele,eb*(p.fem?.86:1));
  // mão segue o antebraço
  const dx=b[0]-e[0],dy=b[1]-e[1],dz=b[2]-e[2],hh=Math.atan2(dx,dz),ph=-Math.atan2(dy,Math.hypot(dx,dz));mA.makeRotationFromEuler(eul.set(p.k<.5&&B[1]<.85?Math.min(.12,ph):ph,hh,0)).setPosition(b[0],b[1],b[2]);por('mao',mA,p.pele);if(i&&det&&p.lugar.cafe&&p.est=='fica'){mA.makeRotationY(p.h).setPosition(b[0],b[1]-.02,b[2]);por('xicara',mA,BRANCO)}
  const Q=o.qu[i],TZ=o.tor[i],J=junto2(Q,TZ,.43,.425,sx*.05,p.k<.5?1:.05,1),q=mundo(...Q),j=mundo(...J),z=mundo(...TZ);osso('coxa',q,j,p.calca,p.fem?.95:1);osso('canela',j,z,p.calca,p.fem?.9:1);
  const cp=p.k*p.vel*Math.max(0,-Math.sin(p.fase+i*Math.PI))*.5;mA.makeRotationFromEuler(eul.set(cp,p.h+sx*.09,0)).setPosition(z[0],z[1],z[2]);por('sapato',mA,p.sap)}
 if(p.k>.3){mA.makeTranslation(p.x,(p.ay??p.y)+.012,p.z);por('sombra',mA,PRETO)}}
const v3=new T.Vector3(),fr=new T.Frustum(),pm=new T.Matrix4(),esf=new T.Sphere(new T.Vector3(),1.1);
/* ---------- nomes ---------- */
const tags=pessoas.filter(p=>p.nome).map(p=>{const c=document.createElement('canvas'),g=c.getContext('2d'),F='700 46px "Space Grotesk",sans-serif';g.font=F;const w=Math.ceil(g.measureText(p.nome).width)+52;c.width=w;c.height=86;g.font=F;g.fillStyle='#14302a';g.beginPath();g.roundRect(3,3,w-6,66,18);g.fill();g.beginPath();g.moveTo(w/2-13,68);g.lineTo(w/2+13,68);g.lineTo(w/2,84);g.fill();g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='center';g.fillText(p.nome,w/2,38);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,fog:false,toneMapped:false}));s.userData={p,asp:w/86};s.renderOrder=8;s.visible=false;cena.add(s);return s});
let ligado=true,par=0;
function quadro(dt,t,cam,modo){const ver=ligado&&!uni.uRX.value;if(!ver){if(pecas.tronco.count){for(const k in pecas)pecas[k].count=0;for(const s of tags)s.visible=false}return}
 relogio+=dt;fila=0;for(const p of pessoas)move(p,dt);visita=pessoas.some(p=>p.ag&&p.ag.tipo=='ti'&&p.lugar==p.ag.dest&&p.est=='fica');
 if(toque&&(par^=1))return;
 for(const k in pecas)pecas[k].count=0;fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert()));
 for(const p of pessoas){if(p.y>1.6&&!G.sup.visible)continue;esf.center.set(p.x,p.y+.9,p.z);if(!fr.intersectsSphere(esf))continue;const d=Math.hypot(cam.position.x-p.x,cam.position.z-p.z);if(modo!='maquete'&&modo!='inicio'&&d<.5&&Math.abs(cam.position.y-p.y-1.2)<1)continue;desenhaP(p,t,cam.position.distanceTo(esf.center)<11)}
 for(const k in pecas){const o=pecas[k];o.visible=o.count>0;o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true}
 const mq=modo=='maquete';for(const s of tags){const p=s.userData.p;if(modo=='inicio'||(p.y>1.6&&!G.sup.visible)){s.visible=false;continue}s.position.set(p.x,p.y+(1.42+.42*p.k)*(1+(p.esc-1)*.8),p.z);const d=cam.position.distanceTo(s.position);s.visible=d<(mq?26:modo=='cam'?18:13)&&d>.7;const e=mq?d*.0145:Math.max(.085,Math.min(.2,d*.034));s.scale.set(e*s.userData.asp,e,1);s.position.y+=e*.5;s.material.depthTest=!mq}}
return{quadro,pessoas,tags,get ligado(){return ligado},liga(v){ligado=v},breno,relogio:()=>relogio}})();
