// Instalações: cada cabo de rede, câmera e energia, da origem (rack ou quadro) até o ponto.
// Rede: rotas das plantas do Projeto R02. Energia: linhas amarelas da folha 1.
const cenaI=new T.Scene();cenaI.add(new T.AmbientLight('#ffffff',1.6));{const l=new T.DirectionalLight('#ffffff',2);l.position.set(3,8,5);cenaI.add(l)}
const uT={uPx:{value:.001},uTempo:{value:0},uSel:{value:-1},uTol:{value:.5}};
const CORC={rede:'#12d6a4',wifi:'#4f9bff',cftv:'#ff5a5a',elet:'#ffc21a',ded:'#ff8a3c'};
const TETO=2.82,TETOE=2.76,PISO=-.02;
// ---- posições das mesas alimentadas por um único ponto
const lado=(x1,z1,x2,z2,k)=>{const r=[],p=(x2-x1)/k;for(let i=0;i<k;i++)for(const s of [-.3,.3])r.push([x1+p*(i+.5),(z1+z2)/2+s]);return r};
const emPe=(x1,z1,x2,z2,k)=>{const r=[],p=(z2-z1)/k;for(let i=0;i<k;i++)for(const s of [-.3,.3])r.push([(x1+x2)/2+s,z1+p*(i+.5)]);return r};
const POSTOS={help:lado(13.8,6.35,19.8,7.75,5),serv:lado(13.8,9.15,19.8,10.55,5),mig:lado(13.8,11.95,19.8,13.35,5),ilhaM:lado(20.8,11.95,23.2,13.35,2),mkt:lado(24.7,10.15,27.1,11.55,2),homol:lado(23.85,1.45,29.85,2.85,5),fin:lado(16.8,1.15,19.2,2.55,2),d1:emPe(22.25,.15,23.65,2.55,2),d2:emPe(24.95,.15,26.35,2.55,2),d3:emPe(27.65,.15,29.05,2.55,2),trein:lado(.15,1.45,7.35,2.85,6)};
const MESAR={1:'help',5:'serv',8:'mig',10:'ilhaM',28:'mkt',22:'homol',45:'fin',48:'d1',49:'d2',50:'d3'},MESAE={1:'help',5:'serv',8:'mig',10:'ilhaM',31:'mkt',25:'homol',54:'fin',57:'d1',58:'d2',59:'d3',46:'trein'};
// ---- rotas de rede
const RK=[20.55,2.3,.66],SH=[20.35,3.99];// rack e shaft da prumada
function rotaRede(n,x,z,a,t,l){
 const y0=a*H,alt={dados:.35,imp:.35,tv:1.6,pe:n==61?1.4:1.25,ap:/parede/.test(l||'')?3:2.72,cam:n>100?2.98:2.6}[t]??.35;
 const p=[RK,[RK[0],TETO,RK[2]],[RK[0],TETO,3.99]],P=(X,Y,Z)=>p.push([X,Y,Z]);
 if(!a){
  const pelaFachada=[14,35,60,61,102,105,106,107,115].includes(n),chao=[1,3,5,7,8,10,28,103].includes(n);
  if(pelaFachada||chao){p.splice(1,2,[RK[0]-.2,2.3,1.2],[RK[0]-.2,PISO,1.2]);P(20.35,PISO,1.2);
   if(pelaFachada){P(20.35,PISO,14.8);if(n==102||n==115){P(.12,PISO,14.8);P(.12,PISO,z);P(.12,alt,z);P(x,alt,z)}else{P(x,PISO,14.8);P(x,alt,14.8);P(x,alt,z)}}
   else{const zb={1:7.05,3:7.05,103:7.05,5:9.84,7:9.84,28:9.84,8:12.65,10:12.65}[n];P(20.35,PISO,zb);if(n==3||n==7){P(22.3,PISO,zb);P(22.3,PISO,z);P(22.3,.7,z)}else if(n==103){P(22.3,PISO,zb);P(22.3,PISO,5.6);P(22.85,PISO,5.6);P(22.85,alt,5.6);P(x,alt,z)}else{P(x,PISO,zb);P(x,PISO,z);P(x,.7,z)}}
  }else if(x>24.4&&z>4.2){P(24.45,TETO,3.99);const zc=(n==108||n==116)?13.9:z<7.2?7:z;P(24.45,TETO,zc);if(n==108||n==116){P(29.9,TETO,13.9);P(29.9,TETO,z);P(29.9,alt,z);P(x,alt,z)}else{P(x,TETO,zc);P(x,TETO,z);P(x,alt,z)}}
  else if([109,110,113].includes(n)){if(n==110){P(5.57,TETO,3.99);P(5.57,TETO,.08);P(5.57,alt,.08);P(x,alt,z)}else{P(5.57,TETO,3.99);P(5.3,TETO,4.15);P(.1,TETO,4.15);P(.1,TETO,n==113?z:.08);P(.1,alt,n==113?z:.08);P(x,alt,z)}}
  else if(n==112||n==114){P(29.9,TETO,3.99);P(29.9,TETO,n==114?z:.08);P(29.9,alt,n==114?z:.08);P(x,alt,z)}
  else{P(x,TETO,3.99);P(x,TETO,z);P(x,alt,z)}
 }else{
  P(SH[0],TETO,SH[1]);const Y=H+TETO,Z=4.62;
  if([42,43,48,49,50,54,55].includes(n)){const F=H+PISO;if(n>=54){P(SH[0],Y,SH[1]);P(SH[0],Y,Z);P(24.75,Y,Z);P(24.75,Y,z);P(24.75,F,z)}else{P(SH[0],F,SH[1]);P(SH[0],F,Z);P(x,F,Z)}P(x,F,z);P(x,H+.7,z)}
  else{P(SH[0],Y,SH[1]);P(SH[0],Y,Z);if(z>6){P(24.75,Y,Z);P(24.75,Y,z)}else P(x,Y,Z);P(x,Y,z);P(x,y0+alt,z)}
 }
 return p.filter((q,i)=>!i||Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1],q[2]-p[i-1][2])>.01)}
// ---- rotas de energia
const Q1=[29.6,1.45,6.2],Q2=[26.45,H+1.45,6.72];
function rotaElet(n,x,z,a,t){
 const alt={par:.35,tv:1.6,pia:1.1,ar:2.2,ded:n==15?3.6:n==20?.4:n==21?2.2:n==38?1.1:.35,ext:.35}[t]??.35,p=[],P=(X,Y,Z)=>p.push([X,Y,Z]);
 if(!a){const Y=TETOE;P(...Q1);P(29.6,Y,6.14);
  if([24,25,70,71,72,73,33,32,34,35].includes(n)){P(29.72,Y,6.14);if(n==70){P(29.72,Y,.2);P(x,Y,.2)}else if(n==32){P(29.72,Y,12.55);P(x,Y,12.55)}else if(n==34){P(29.72,Y,9.15);P(x,Y,9.15)}else if(n==35){P(29.72,Y,12.9);P(x,Y,12.9)}else P(29.72,Y,z);P(x,alt,z)}
  else if(n>=26&&n<=30){P(x,Y,6.14);P(x,Y,z);P(x,alt,z)}
  else{P(25.2,Y,6.14);P(25.2,Y,4.74);const F=PISO;
   if([7,31,11].includes(n)){P(24.2,Y,4.74);P(24.2,F,4.74);const zb={7:9.1,31:10.83,11:14.4}[n];P(24.2,F,zb);P(x,F,zb);P(x,F,z);P(x,n==11?alt:.7,z)}
   else if(n==3){P(22.35,Y,4.74);P(22.35,F,4.74);P(22.35,F,z);P(22.35,.7,z)}
   else if([1,5,8,10].includes(n)){P(20.45,Y,4.74);P(20.45,F,4.74);P(20.45,F,z);P(x,F,z);P(x,.7,z)}
   else if([14,15,67,83,86,45,84,85].includes(n)){P(20.45,Y,4.74);P(20.45,F,4.74);P(20.45,F,n==85?14.72:14.4);if(n==83){P(.3,F,14.4);P(.3,F,z);P(.2,.4,z)}else if(n==15){P(x,F,14.4);P(x,F,14.85);P(x,TOPO-.25,14.85);P(x,TOPO-.25,z);P(x,TOPO-.7,z)}else{P(x,F,n==85?14.72:14.4);P(x,F,z);P(x,t=='ar'?.4:alt,z)}}
   else if([20,21,22,23].includes(n)){P(21.1,Y,4.74);if(n==20||n==22){P(21.1,Y,.18);P(x,Y,.18)}else P(21.1,Y,z);P(x,alt,z)}
   else if(n>=16&&n<=19){P(18.96,Y,4.74);P(18.96,Y,z);P(x,alt,z)}
   else if([37,38,39,68,69].includes(n)){P(14.86,Y,4.74);P(14.86,Y,z);P(x,Y,z);P(x,alt,z)}
   else if(n==87||n==88){P(14.86,Y,4.74);P(14.86,Y,-.06);P(x,Y,-.06);P(x,alt,-.06)}
   else if(n==12){P(11.6,Y,4.74);P(11.6,F,4.74);P(11.6,F,z);P(11.6,.35,z)}
   else if([40,41,42,43].includes(n)){P(4.38,Y,4.74);const zb=n==42?5.15:n==40?.97:z;P(4.38,Y,zb);P(x,Y,zb);P(x,alt,n==42?z:zb)}
   else{P(x,Y,4.74);P(x,Y,z);P(x,n==82?.4:alt,z)}}
 }else{const Y=H+TETOE,F=H+PISO,Z=4.87;P(...Q2);P(26.45,Y,6.72);P(25.2,Y,6.72);
  if([62,79,80,63,64,81,65,66].includes(n)){const zb={62:7.05,79:7.05,80:10.4,63:10.4,64:13.7,81:13.6,65:13.4,66:12.25}[n];P(25.2,Y,zb);if(n==63||n==64){P(25.2,F,zb);P(x,F,zb);P(x,F,z);P(x,H+.7,z)}else{P(x,Y,zb);P(x,H+alt,z)}}
  else{P(25.2,Y,Z);const c=[47,48,74,90,91].includes(n)?.25:n==46?3.73:[50,75].includes(n)?8.87:[76,51].includes(n)?13:n==52?15:[53,54,55,56,60,77].includes(n)?19.27:26;P(c,Y,Z);
   if([46,51,52,57,58,59].includes(n)){P(c,F,Z);const zb=n>=57?2.67:z;P(c,F,zb);P(x,F,zb);P(x,F,z);P(x,H+.7,z)}
   else{const zb=(n==74||n==90||n==48)?.2:n==78||n==61?2.67:z;P(c,Y,zb);if(n==61){P(x,Y,2.67);P(x,Y,z)}else P(x,Y,zb);P(x,H+alt,z)}}}
 return p.filter((q,i)=>!i||Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1],q[2]-p[i-1][2])>.01)}

// ---- tubos: espessura real de perto e no mínimo alguns pixels de longe
function tubos(lista,op={}){const a=[],nn=[],e=[],q=[],c=[],K=op.lados||5,cor=new T.Color(),d=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3();
 for(const L of lista){cor.set(L.cor);let s=0;const f=Math.random(),o=L.off||[0,0];
  for(let i=1;i<L.p.length;i++){const A=L.p[i-1],B=L.p[i];d.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]);const l=d.length();if(l<.004)continue;d.divideScalar(l);u.set(0,1,0);if(Math.abs(d.y)>.9)u.set(1,0,0);v.crossVectors(d,u).normalize();u.crossVectors(v,d).normalize();
   for(let k=0;k<K;k++){const g=[k,k+1].map(m=>{const w=m/K*6.28318,C=Math.cos(w),S=Math.sin(w);return[u.x*C+v.x*S,u.y*C+v.y*S,u.z*C+v.z*S]});
    for(const [m,h] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const E=h?B:A;a.push(E[0]+o[0],E[1]+o[1],E[2]+o[0]);nn.push(...g[m]);const x=h?1:-1;e.push(d.x*x,d.y*x,d.z*x);q.push(L.r,s+(h?l:0),f,L.id);c.push(cor.r,cor.g,cor.b)}}s+=l}}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(a,3));ge.setAttribute('normal',new T.Float32BufferAttribute(nn,3));ge.setAttribute('ext',new T.Float32BufferAttribute(e,3));ge.setAttribute('par',new T.Float32BufferAttribute(q,4));ge.setAttribute('cor',new T.Float32BufferAttribute(c,3));
 const m=new T.ShaderMaterial({uniforms:{...uT,uMin:{value:op.min??.8},uOp:{value:op.op??1},uPul:{value:op.pulso??1}},transparent:(op.op??1)<1,depthWrite:(op.op??1)>=1,toneMapped:false,
  vertexShader:`attribute vec3 ext,cor;attribute vec4 par;varying vec3 vC,vN;varying vec2 vS;varying float vId;uniform float uPx,uMin,uSel,uTol;void main(){float d=-(modelViewMatrix*vec4(position,1.)).z;float sel=(uSel>=0.&&abs(par.w-uSel)<uTol)?1.:0.;float r=max(par.x*(1.+sel*.8),d*uPx*(uMin+sel*2.2));vC=cor;vN=normal;vS=par.yz;vId=uSel<0.?.5:sel;vec3 p=position+normal*r+ext*r*.9;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_Position.z-=sel*.6*gl_Position.w*min(1.,.2);}`,
  fragmentShader:`varying vec3 vC,vN;varying vec2 vS;varying float vId;uniform float uTempo,uOp,uPul;void main(){float l=.62+.38*dot(normalize(vN),normalize(vec3(.3,.85,.42)));float p=fract(vS.x*.16-uTempo*.42+vS.y);vec3 c=vC*l;c=mix(c,vec3(1.),smoothstep(.94,1.,p)*.9*uPul);if(vId<.25)c=mix(vec3(.12,.17,.19),c,.16);else if(vId>.75)c=mix(c,vec3(1.),.35);gl_FragColor=vec4(c,uOp);
  #include <colorspace_fragment>
  }`});const o=new T.Mesh(ge,m);o.frustumCulled=false;return o}

// ---- computadores: um gabinete por posto, cada um com o seu cabo
const PCS=teclados.map(([x,y,z,r,n])=>{const dx=-Math.sin(r),dz=-Math.cos(r),lx=Math.cos(r),lz=-Math.sin(r),px=x+dx*.2+lx*.42,pz=z+dz*.2+lz*.42;return{x:px,z:pz,n,r,kx:x,kz:z,bx:px+dx*.2,bz:pz+dz*.2,ponto:null}});
{const pega=(n,x,z,a,c,l,filtro)=>{PCS.filter(p=>p.n==a&&!p.ponto&&(!filtro||filtro(p))).sort((p,q)=>Math.hypot(p.kx-x,p.kz-z)-Math.hypot(q.kx-x,q.kz-z)).slice(0,c).sort((p,q)=>p.kz-q.kz>.5?1:q.kz-p.kz>.5?-1:p.kx-q.kx).forEach((p,i)=>{p.ponto=n;p.i=i;p.c=c;p.local=l;p.fio=n+(i+1)*.01})};
 const v=REDE.filter(e=>e[4]=='piso'||e[4]=='dados'),so=q=>+/^\d+/.exec(q)[0];
 v.filter(e=>MESAR[e[0]]).forEach(([n,x,z,a,t,l,q])=>{const m=POSTOS[MESAR[n]];pega(n,x,z,a,so(q),l,p=>m.some(u=>Math.hypot(u[0]-p.kx,u[1]-p.kz)<.35))});
 v.filter(e=>!MESAR[e[0]]&&![14,16,39].includes(e[0])).forEach(([n,x,z,a,t,l,q])=>pega(n,x,z,a,so(q),l))}
const pcMalhas=[0,1].map(a=>{const v=PCS.filter(p=>p.n==a),f=(g,m,pai,nome)=>{const o=new T.InstancedMesh(g,m,v.length);v.forEach((p,i)=>o.setMatrixAt(i,em(p.x,a*H,p.z,p.r)));o.frustumCulled=false;o.name=nome;o.userData={n:a,pcs:v};pai.add(o);return o};
 const gab=f(bx(.18,.38,.38,0,.2,0),mk('#1b2023',.45,{metalness:.3}),G[gr(a)],'pc');gab.castShadow=true;f(junta([bx(.17,.36,.006,0,.2,.192)]),mk('#30383b',.35),G[gr(a)],'pc');f(bx(.03,.012,.006,0,.34,.197),new T.MeshBasicMaterial({color:'#19e0a0'}),G[gr(a)],'pc');
 return{gab,brilho:f(bx(.19,.39,.39,0,.2,0),new T.MeshLambertMaterial({color:'#ffffff'}),cenaI,'pcx')}});

function corPC(fio){const c=new T.Color();for(const m of pcMalhas){m.brilho.userData.pcs.forEach((p,i)=>m.brilho.setColorAt(i,c.set(fio==null?'#2c9a80':p.fio==fio?'#ffffff':'#16302b')));m.brilho.instanceColor.needsUpdate=true}}
corPC();
const INST={rede:[],wifi:[],cftv:[],elet:[],ded:[],calha:[]},METROS={};
const qtd=q=>{const m=/^(\d+)(?: \+ (\d+))?/.exec(q);return m?+m[1]+(+m[2]||0):1};
const compr=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return s};
{let k=0;const L={rede:[[],[]],wifi:[[],[]],cftv:[[],[]]},off=()=>{const i=k++;return[((i%12)-5.5)*.0075,(Math.floor(i/12)%6)*.0075]};
 REDE.forEach(([n,x,z,a,t,l,q])=>{const w=t=='ap'?'wifi':'rede',b=rotaRede(n,x,z,a,t,l),c=t=='ap'?1:qtd(q),pos=POSTOS[MESAR[n]];METROS[n]=[b,c];
  // um cabo por computador; as reservas terminam na caixa
  const meus=PCS.filter(p=>p.ponto==n);
  for(let i=0;i<c;i++){const p=b.slice(),pc=meus[i];if(pc){const f=p[p.length-1],baixa=t=='dados'&&!pos,y=baixa?f[1]:a*H+.69;if(n==22||n==45){const m=n==45?1.85:2.15;p.push([f[0],y,f[2]],[f[0]-.05,y,m],[pc.bx,y,m])}else{if(Math.abs(f[1]-y)>.02)p.push([f[0],y,f[2]]);p.push([pc.bx,y,f[2]])}p.push([pc.bx,y,pc.bz],[pc.bx,a*H+.3,pc.bz],[pc.x,a*H+.3,pc.z]);pc.metros=compr(p)*1.1+3}
   L[w][a].push({p:p.filter((q,k)=>!k||Math.hypot(q[0]-p[k-1][0],q[1]-p[k-1][1],q[2]-p[k-1][2])>.005),r:.0035,cor:t=='ap'?ZONA[n].cor:CORC[w],off:off(),id:pc?pc.fio:c>1?n+(i+1)*.01:n})}});
 CAM.forEach(([n,x,z])=>{if(n==6)x=9.66;const p=rotaRede(100+n,x,z,0,'cam');if(n==6)p.push([9.66,2.98,16.42]);METROS[100+n]=[p,1];L.cftv[0].push({p,r:.0035,cor:CORC.cftv,off:off(),id:100+n})});
 for(const w in L)L[w].forEach((v,a)=>{if(v.length){const m=tubos(v,{min:.75});m.userData.n=a;cenaI.add(m);INST[w].push(m)}});
 pcMalhas.forEach(m=>INST.rede.push(m.brilho));
 const E={elet:[[],[]],ded:[[],[]]};let j=0;ELET.forEach(([n,x,z,a,t,l,q])=>{const w=t=='ar'||t=='ded'?'ded':'elet',b=rotaElet(n,x,z,a,t),i=j++,o=[((i%8)-3.5)*.02,(Math.floor(i/8)%3)*.02],pos=POSTOS[MESAE[n]];METROS[200+n]=[b,1];E[w][a].push({p:b,r:.009,cor:CORC[w],off:o,id:200+n});
  if(pos){const f=b[b.length-1],y=a*H+.7;pos.forEach(u=>E[w][a].push({p:[f,[f[0],y,f[2]],[u[0],y,n==25?2.15:n==54?1.85:f[2]],[u[0],y,u[1]],[u[0],a*H+.76,u[1]]],r:.006,cor:CORC[w],off:[0,.012],id:200+n}))}});
 for(const w in E)E[w].forEach((v,a)=>{if(v.length){const m=tubos(v,{min:1});m.userData.n=a;cenaI.add(m);INST[w].push(m)}});
 // eletrocalhas perfuradas 100 × 50 mm e eletrodutos de piso
 const tp=document.createElement('canvas');tp.width=64;tp.height=32;{const g=tp.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,32);g.globalCompositeOperation='destination-out';g.beginPath();g.roundRect(14,11,36,10,5);g.fill()}const tt=new T.CanvasTexture(tp);tt.wrapS=tt.wrapT=T.RepeatWrapping;
 const mc=new T.MeshLambertMaterial({color:'#aebcc0',map:tt,transparent:true,opacity:.75,alphaTest:.2,side:T.DoubleSide});
 const calha=(a,A,B)=>{const L0=Math.hypot(B[0]-A[0],B[2]-A[2],B[1]-A[1]),v=Math.abs(B[1]-A[1])>.1;for(const [w,h,y,x] of [[.1,.002,-.02,0],[.002,.05,.005,-.05],[.002,.05,.005,.05]]){const g=new T.BoxGeometry(L0+.1,h,w);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*L0*10,u.getY(i));const m=new T.Mesh(g,mc);m.position.set(0,y,x);const o=new T.Group();o.add(m);o.position.set((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);if(v)o.rotation.z=Math.PI/2;else o.rotation.y=-Math.atan2(B[2]-A[2],B[0]-A[0]);o.userData.n=a;cenaI.add(o);INST.calha.push(o)}};
 const U=H+TETO;[[0,[RK[0],TETO,.66],[RK[0],TETO,3.99]],[0,[5.57,TETO,3.99],[29.9,TETO,3.99]],[0,[5.57,TETO,3.99],[5.57,TETO,.1]],[0,[.1,TETO,4.15],[5.4,TETO,4.15]],[0,[.1,TETO,4.15],[.1,TETO,.1]],[0,[24.45,TETO,3.99],[24.45,TETO,14.75]],[0,[24.45,TETO,13.9],[29.9,TETO,13.9]],[0,[29.9,TETO,3.99],[29.9,TETO,.1]],[0,[SH[0],TETO,SH[1]],[SH[0],U,SH[1]]],[1,[SH[0],U,SH[1]],[SH[0],U,4.62]],[1,[.25,U,4.62],[25.5,U,4.62]],[1,[24.75,U,4.62],[24.75,U,14.75]]].forEach(c=>calha(...c));
 const D=(p,r=.025,a=0)=>({p,r,cor:'#7fd9c4',id:-9,a}),F=PISO,G2=H+PISO;const du=[...[-.07,0,.07].map(o=>D([[20.35+o,F,1.2],[20.35+o,F,12.65]])),D([[20.35,F,12.65],[20.35,F,14.8],[.12,F,14.8]]),D([[20.35,F,14.8],[21.65,F,14.8]]),...[7.05,9.84,12.65].flatMap(z=>[-.03,.03].map(o=>D([[20.35,F,z+o],[16.8,F,z+o]],.016))),D([[20.35,F,7.05],[22.3,F,7.05],[22.3,F,5.6],[22.85,F,5.6]],.016),D([[20.35,F,9.84],[25.9,F,9.84],[25.9,F,10.85]],.016),D([[20.35,F,12.65],[22,F,12.65]],.016)],
 du2=[[[20.35,4.62],[13.8,4.62],[13.8,2.15]],[[15,4.62],[15,1.4]],[[20.35,4.62],[28.35,4.62],[28.35,1.4]],[[22.95,4.62],[22.95,1.4]],[[25.65,4.62],[25.65,1.4]],[[24.75,11.3],[28.5,11.3]],[[24.75,13.7],[28.5,13.7]]].map(p=>D(p.map(q=>[q[0],G2,q[1]]),.016,1));
 [du,du2].forEach((v,a)=>{const m=tubos(v,{min:1.6,op:.28,pulso:0,lados:8});m.userData.n=a;m.renderOrder=1;cenaI.add(m);INST.calha.push(m)})}

// ---- caminho do cabo em palavras, lido do próprio traçado
function caminhoTexto(p,el){const r=[el?(p[0][1]>H?'QD-2':'QD-1'):'Rack 01'],add=t=>{if(r[r.length-1]!=t)r.push(t)},e=(a,b)=>Math.abs(a-b)<.09;
 for(let i=1;i<p.length;i++){const A=p[i-1],B=p[i],l=Math.hypot(B[0]-A[0],B[2]-A[2]),y=B[1];if(!el&&A[1]<3&&B[1]>3.1)add('sobe pela parede da TI');else if(l>.25&&e(A[1],B[1])){if(e(y,TETO)||e(y,TETOE))add(el?'forro do térreo':'eletrocalha no forro do térreo');else if(e(y,H+TETO)||e(y,H+TETOE))add(el?'forro do 2º andar':'eletrocalha no forro do 2º andar');else if(e(y,PISO)||e(y,H+PISO))add('por dentro do piso')}}
 const a=p[p.length-2],b=p[p.length-1],n=b[1]>H-.05?1:0,h=(b[1]-n*H);return{t:r.join(' → '),h}}
/* cada tomada, uma por uma: TOMADAS (energia) e SAIDAS (rede) */
const TOMADAS=[],SAIDAS=[];
/* tomadas e caixas de verdade nas paredes, nos pisos e nos quadros */
{const pl=[],cp=[],led=[];const parede=(n,x,z)=>{for(let r=.06;r<.45;r+=.04)for(const [i,j] of [[0,-1],[0,1],[-1,0],[1,0]])if(opaco(n,x+i*r,z+j*r)||(x+i*r<.15||x+i*r>29.85||z+j*r<.15||z+j*r>14.85)&&!(z<0||z>15)){let k=r;while(k>0&&(opaco(n,x+i*k,z+j*k)||x+i*k<.15||x+i*k>29.85||z+j*k<.15||z+j*k>14.85))k-=.01;return[x+i*k,z+j*k,Math.atan2(-i,-j)]}return null};
 const poe=(n,x,z,a,t,cor,h,des)=>{if(t=='piso'){cp.push([x+des*.18,a*H+.006,z,0,a]);if(des>0)SAIDAS.push([x+.18,.05,z,0,a]);led.push([x+des*.18,a*H+.014,z,0,a,cor,.05,.004,.05]);return}const w=parede(a,x,z);if(!w)return;const [X,Z,r]=w,s=Math.sin(r),c=Math.cos(r);const X1=X+c*des*.09,Z1=Z-s*des*.09;pl.push([X1+s*.004,a*H+h,Z1+c*.004,r,a]);led.push([X1+s*.011,a*H+h,Z1+c*.011,r,a,cor,.03,.022,.006])};
 const vezes=(q,f)=>{for(let i=0;i<q;i++)f(i)},junto=(lista,a,x,z,h,q,s0,r0=null)=>{const w=parede(a,x,z)||[x,z,0],s=Math.sin(w[2]),c=Math.cos(w[2]);vezes(q,i=>{const d=s0*(.09+i*.1);lista.push([w[0]+c*d+s*.012,h,w[1]-s*d+c*.012,w[2],a])})};
 REDE.forEach(([n,x,z,a,t,l,q])=>{if(t!='ap'&&t!='pe'){const k=t=='piso'?1:Math.min(2,qtd(q));vezes(k,i=>poe(a,x,z,a,t,CORC.rede,t=='tv'?1.28:.35,1+i*1.1));if(t!='piso')junto(SAIDAS,a,x,z,t=='tv'?1.28:.35,k,1)}});ELET.forEach(([n,x,z,a,t])=>{if(t!='ext'&&n!=15)poe(a,x,z,a,t,t=='ar'||t=='ded'?CORC.ded:CORC.elet,{par:.35,pia:1.1,tv:1.28,ar:2.2,ded:n==21?2.2:n==38?1.1:.35}[t],-1)});
 const mesaT=[];ELET.forEach(([n,x,z,a,t,l,q])=>{const m=/^(\d+) tomada/.exec(q);if(!m)return;const k=+m[1],pos=POSTOS[MESAE[n]];
  if(pos){if(pos.length!=k)console.warn('tomadas',n,pos.length,k);pos.slice(0,k).forEach(u=>{TOMADAS.push([u[0],.79,u[1],0,a,n]);mesaT.push([u[0],a*H+.785,u[1],0,a])})}
  else if(t=='piso')vezes(k,i=>{const X=x+(i-(k-1)/2)*.16;TOMADAS.push([X,.79,z,0,a,n]);mesaT.push([X,a*H+.785,z,0,a])});
  else{const h={par:.35,pia:1.1,tv:1.28,ext:.35,ded:n==15?TOPO-.7:n==38?1.1:.35}[t],i0=TOMADAS.length;if(t=='ext'||n==15)vezes(k,i=>TOMADAS.push([x+i*.12,h,t=='ext'?-.06:z,0,a]));else junto(TOMADAS,a,x,z,h,k,-1);for(let i=i0;i<TOMADAS.length;i++){const o=TOMADAS[i];o[5]=n;if(i>i0||t=='ext'||n==15)pl.push([o[0],a*H+h,o[2],t=='ext'?Math.PI:o[3],a])}}});
 inst(new T.BoxGeometry(.11,.05,.06),mk('#eef0ee',.4),mesaT);
 // brilho de cada ponto, visível no raio-X
 [[TOMADAS,CORC.elet,'elet'],[SAIDAS,'#7dffe0','rede']].forEach(([v,cor,w])=>[0,1].forEach(a=>{const u=v.filter(o=>o[4]==a),m=new T.InstancedMesh(new T.BoxGeometry(.1,.13,.07),new T.MeshLambertMaterial({color:cor,emissive:cor,emissiveIntensity:.35}),u.length);u.forEach((o,i)=>m.setMatrixAt(i,em(o[0],a*H+o[1],o[2],o[3])));m.frustumCulled=false;m.userData.n=a;cenaI.add(m);INST[w].push(m)}));
 inst(new T.BoxGeometry(.078,.118,.008),mk('#fbfbf8',.35),pl);inst(new T.BoxGeometry(.24,.012,.24),M.metal,cp);
 for(const n of [0,1]){const v=led.filter(l=>l[4]==n),m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),v.length);v.forEach((l,i)=>{m.setMatrixAt(i,em(l[0],l[1],l[2],l[3]).scale(new T.Vector3(l[6],l[7],l[8])));m.setColorAt(i,new T.Color(l[5]))});m.frustumCulled=false;G[gr(n)].add(m)}
 // quadros de energia com etiqueta
 [[0,'QD-1',29.69,1.45,6.25,-HP,.5,.7],[1,'QD-2',26.45,1.45,6.73,Math.PI,.42,.72]].forEach(([n,t,x,y,z,r,w,h])=>{const q=tex(256,360,(g,W0,H0)=>{g.fillStyle='#dfe4e2';g.fillRect(0,0,W0,H0);g.strokeStyle='#8b9794';g.lineWidth=6;g.strokeRect(12,12,W0-24,H0-24);g.fillStyle='#ffc21a';g.beginPath();g.moveTo(128,60);g.lineTo(178,146);g.lineTo(78,146);g.fill();g.fillStyle='#1d1d1d';g.font='700 60px '+FONTE;g.textAlign='center';g.fillText('⚡',128,136);g.font='700 58px '+FONTE;g.fillText(t,128,230);g.fillStyle='#48554f';g.fillRect(200,170,12,50)});const m=new T.Mesh(new T.PlaneGeometry(w,h),mk('#ffffff',.5,{map:q}));m.position.set(x,n*H+y,z);m.rotation.y=r;G[gr(n)].add(m)})}
