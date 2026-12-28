// Navegação, modos, camadas de informação e interface
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cv=$('#c'),toque=matchMedia('(pointer:coarse)').matches,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(toque)document.body.classList.add('toque');
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
let pr=Math.min(devicePixelRatio||1,toque?1.4:1.75);R.setPixelRatio(pr);
const cam=new T.PerspectiveCamera(68,1,.06,1100);cam.rotation.order='YXZ';

/* ---------- céu, sol e horários ---------- */
const ceuU={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},s:{value:new T.Vector3()},f:{value:0},st:{value:0}};
const ceuM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:ceuU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 a,b,c,s;uniform float f,st;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(a,b,pow(y,.45));vec2 p=v.xz/(y+.18)*1.6;float q=n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.14+n(p*9.)*.07;k=mix(k,c,smoothstep(.56,.86,q)*smoothstep(.02,.3,y)*.75);
float g=max(dot(v,s),0.);k+=f*(pow(g,900.)*6.+pow(g,24.)*.25)*vec3(1.,.86,.66);vec2 w=floor(v.xz/(y+.3)*170.);k+=st*step(.9975,h(w))*h(w+3.)*smoothstep(.1,.4,y);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const ceu=new T.Mesh(new T.SphereGeometry(900,32,20),ceuM);cena.add(ceu);
const longe=new T.Mesh(new T.CircleGeometry(700,40).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#55703c',roughness:1}));remendo(longe.material);longe.position.y=-.4;cena.add(longe);
const sol=new T.DirectionalLight('#fff',3);sol.castShadow=true;sol.shadow.mapSize.setScalar(toque?2048:4096);Object.assign(sol.shadow.camera,{left:-42,right:42,top:36,bottom:-36,near:5,far:160});sol.shadow.bias=-.0004;sol.shadow.normalBias=.035;sol.target.position.set(15,0,6);cena.add(sol,sol.target);
const pm=new T.PMREMGenerator(R);
{// ambiente interno: caixa clara com painéis, dá brilho ao piso e aos metais
 const s=new T.Scene(),b=(c,w,h,d,x,y,z,k=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};
 b('#d8dad6',20,.1,20,0,5,0,.95);b('#b5afa5',20,.1,20,0,-4,0,.75);b('#e4e6e2',.1,9,20,-10,.5,0,.9);b('#e4e6e2',.1,9,20,10,.5,0,.9);b('#dfe3e2',20,9,.1,0,.5,-10,.9);b('#e8eeee',20,9,.1,0,.5,10,1.15);
 for(let x=-6;x<=6;x+=4)for(let z=-6;z<=6;z+=4)b('#ffffff',1.6,.1,.5,x,4.9,z,5);cena.environment=pm.fromScene(s,.02).texture}
const HORAS=[
 {n:'manhã',a:'#a9cbe3',b:'#2c6fb3',c:'#e9f1f8',d:[-.36,.62,.7],si:3.4,sc:'#fff1dc',f:1,st:0,amb:[.3,.31,.31],lamp:[.32,.31,.29],dia:[.62,.68,.74],fora:[.58,.67,.8],luz:1.5,exp:.92,fog:[110,900]},
 {n:'fim de tarde',a:'#ffc58c',b:'#5c86b5',c:'#ffd9b8',d:[-.12,.32,-.94],si:3.4,sc:'#ffb36b',f:1.3,st:0,amb:[.27,.255,.25],lamp:[.52,.47,.4],dia:[.62,.47,.36],fora:[.62,.56,.62],luz:1.9,exp:.95,fog:[110,900]},
 {n:'noite',a:'#1c3148',b:'#071223',c:'#1d2c3f',d:[-.4,.75,.5],si:.28,sc:'#9db8e8',f:0,st:1,amb:[.17,.16,.155],lamp:[.86,.79,.69],dia:[.015,.02,.035],fora:[.12,.14,.2],luz:2.4,exp:.98,fog:[80,600]}];
let hora=0;
function porHora(i){hora=i;const h=HORAS[i];ceuU.a.value.set(h.a);ceuU.b.value.set(h.b);ceuU.c.value.set(h.c);ceuU.f.value=h.f;ceuU.st.value=h.st;const d=new T.Vector3(...h.d).normalize();ceuU.s.value.copy(d);sol.position.copy(d).multiplyScalar(75).add(sol.target.position);sol.color.set(h.sc);sol.intensity=h.si;
 uni.uAmb.value.setRGB(...h.amb);uni.uLamp.value.setRGB(...h.lamp);uni.uDia.value.setRGB(...h.dia);uni.uFora.value.setRGB(...h.fora);M.luz.color.setScalar(h.luz);letreiro.material.emissiveIntensity=i==2?1.1:0;R.toneMappingExposure=h.exp;cena.fog=new T.Fog(h.a,...h.fog);const rx=uni.uRX.value;if(rx){for(const k of ['a','b','c'])ceuU[k].value.multiplyScalar(.09);ceuU.f.value=0;cena.fog.color.multiplyScalar(.09);M.luz.color.setScalar(.12)}matTelas.forEach(m=>m.color.setScalar(rx?.1:.87));quadros.forEach(m=>m.material.color.setScalar(rx?.12:1));
 const s=new T.Scene(),m=ceuM.clone();m.uniforms=ceuU;s.add(new T.Mesh(ceu.geometry,m));const g=new T.Mesh(new T.CircleGeometry(500,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:i==2?'#0c1210':'#7c8a72'}));g.position.y=-2;s.add(g);const e=pm.fromScene(s,0,.1,900).texture;for(const k of ['vidro','vidroF','guarda']){M[k].envMap=e;M[k].envMapIntensity=i==2?.5:1.1;M[k].needsUpdate=true}
 $('#luzT').textContent='Luz: '+h.n;R.shadowMap.needsUpdate=true}

/* ---------- camadas de informação ---------- */
const CAMADAS={zonas:[],nomes:[],rede:[],wifi:[],cftv:[],elet:[],ded:[],alcwifi:[],alccam:[]},ativo={},clicaveis=[];
const CORES={piso:'#0f5f4b',dados:'#00a985',tv:'#7f3fa0',imp:'#d88000',pe:'#c62a2a',ap:'#1d62cc',par:'#1d62cc',pia:'#d88000',ded:'#c62a2a',ar:'#744a26',ext:'#c72f83',int:'#c62a2a',frente:'#1d62cc',fundos:'#d88000',lat:'#7a35a5'};
const NOMES={piso:'Dados em caixa de piso',dados:'Dados na parede',tv:'Televisão',imp:'Impressora',pe:'Ponto eletrônico e leitor facial',ap:'Access point Wi-Fi'},NOMESE={piso:'Caixa de piso, sobe para a mesa',par:'Tomada na parede, a 0,35 m',pia:'Pia e bancada, a 1,10 m',tv:'Tomada da TV, a 1,60 m',ded:'Circuito dedicado',ar:'Ar-condicionado, circuito dedicado',ext:'Tomada externa'};
const cacheS={};
function selo(n,cor,q){const k=n+cor+q;if(cacheS[k])return cacheS[k];const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.beginPath();q?g.roundRect(8,8,80,80,18):g.arc(48,48,40,0,7);g.fillStyle=cor;g.fill();g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='700 42px "Space Grotesk",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,48,51);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return cacheS[k]=t}
function por(camada,o,n){o.userData.n=n;o.visible=false;(o.isSprite||o.userData.I?cenaI:cena).add(o);CAMADAS[camada].push(o);return o}
function marca(camada,n,num,x,y,z,cor,info,q){const s=new T.Sprite(new T.SpriteMaterial({map:selo(num,cor,q),transparent:true,fog:false,toneMapped:false}));s.position.set(x,n*H+y,z);s.scale.setScalar(.27);s.renderOrder=9;s.userData.info=info;por(camada,s,n);clicaveis.push(s);
 const p=new T.Mesh(new T.CylinderGeometry(.006,.006,1,5),new T.MeshBasicMaterial({color:cor}));return s}
const yR={piso:1.32,dados:.5,tv:2.05,imp:1.25,pe:1.75};
REDE.forEach(([n,x,z,a,t,l,q])=>{const ap=t=='ap',par=ap&&/parede/.test(l),y=ap?(par?3.02:2.62):yR[t];
 // recua um pouco da parede para não ficar embutido
 marca(ap?'wifi':'rede',a,n,x+(x<.5?.12:x>29.5?-.12:0),ap?y-.28:y,z+(z<.5?.12:0)+(z>14.6&&z<15?-.12:z>15?.12:0),ap?ZONA[n].cor:CORES[t],{id:n,t:ap?'Wi-Fi '+ZONA[n].nome:l,d:[['Tipo',NOMES[t]],...(ap?[['Onde fica',l]]:[]),...(ap?[['Atende',ZONA[n].at]]:[]),[ap?'Modelo':'Pontos',q],['Número na folha 2',n],['Andar',a?'2º andar':'Térreo']]});
 if(ap){const m=new T.Matrix4();if(par)m.makeRotationX(n==34?Math.PI/2:-Math.PI/2);m.setPosition(x,a*H+y,n==34?4.32:n==35?14.83:z);const d=new T.Mesh(new T.CylinderGeometry(.1,.1,.035,32),new T.MeshStandardMaterial({color:'#f4f6f6',roughness:.4}));const an=new T.Mesh(new T.TorusGeometry(.052,.005,6,32).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#3d8bff'}));an.position.y=par&&n==34?.02:par?.02:-.02;d.add(an);d.applyMatrix4(m);G[a?'sup':'terreo'].add(d);
  const r=RAIO_AP[n];for(const k of [1,.66,.33]){const c=new T.Mesh(new T.CircleGeometry(r*k,64).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:ZONA[n].cor,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}));c.position.set(x,a*H+.03+k*.01,z);c.renderOrder=3;por('alcwifi',c,a)}
  const e=new T.Mesh(new T.RingGeometry(r-.05,r,80).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:ZONA[n].cor,transparent:true,opacity:.8,side:T.DoubleSide}));e.position.set(x,a*H+.05,z);por('alcwifi',e,a);const o=e.clone();o.material=e.material.clone();o.userData={};o.userData.onda=[r,Math.random()];por('alcwifi',o,a);
}});
// área que cada access point atende, pintada no piso, e nome das salas
{const chao=(r,n,m,h,o)=>{const g=new T.Mesh(new T.PlaneGeometry(r[2]-r[0],r[3]-r[1]).rotateX(-Math.PI/2),m);g.position.set((r[0]+r[2])/2,n*H+h,(r[1]+r[3])/2);g.renderOrder=o;g.userData.I=1;return g};
 for(const k in ZONA)for(const r of ZONA[k].r){const g=chao(r,k>50?1:0,new T.MeshBasicMaterial({color:ZONA[k].cor,transparent:true,opacity:.42,depthWrite:false,toneMapped:false}),.02,1);g.userData.ap=+k;por('zonas',g,k>50?1:0)}
 const lista=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle=b;g.fillRect(0,0,64,64);g.strokeStyle=a;g.lineWidth=14;for(const d of [-64,0,64]){g.beginPath();g.moveTo(d-8,72);g.lineTo(d+72,-8);g.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t};
 const hach=(r,a,b)=>{const t=lista(a,b);t.repeat.set((r[2]-r[0])/.9,(r[3]-r[1])/.9);por('zonas',chao(r,0,new T.MeshBasicMaterial({map:t,transparent:true,opacity:.5,depthWrite:false,toneMapped:false}),.02,1),0)};
 hach(ZONA_MEDIR,'#ffd45c','#3a3420');for(const r of ZONA_SEM)hach(r,'#8b9a9e','#2a3437');
 for(const n of [0,1]){const c=document.createElement('canvas'),k=68;c.width=30*k;c.height=20*k;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=8;
  for(const s of SALAS){if(s.n!=n||['circ0','servico','salao','escada2','deposito1','wc2'].includes(s.id))continue;const u=({wcm:'WC masc.',wcf:'WC fem.',pne:'PNE',ti:'TI',homologacao:'Homologação',deposito2:'Depósito',mkt:'MKT / Comercial',treinamento:'Treinamento',circ1:'Circulação'})[s.id]||s.nome.replace('Salão: ','').replace('Diretoria','Dir.'),lg=s.r[2]-s.r[0];let f=.62;g.font=`700 ${f*k}px "Space Grotesk",sans-serif`;const w=g.measureText(u).width/k;if(w>lg-.3){f*=(lg-.3)/w;g.font=`700 ${f*k}px "Space Grotesk",sans-serif`}
   const x=s.id=='circ1'?10:s.id=='auditorio'?3.3:(s.r[0]+s.r[2])/2,z=s.id=='circ1'?5.2:s.id=='helpdesk'?6:s.id=='service'?8.4:s.id=='migracao'?14.1:s.r[3]-Math.min(1.15,(s.r[3]-s.r[1])/2);g.fillText(u,x*k,(z+4.5)*k)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;por('nomes',chao([0,-4.5,30,15.5],n,new T.MeshBasicMaterial({map:t,transparent:true,opacity:.8,depthWrite:false,toneMapped:false}),.05,2),n)}}
// etiquetas da origem dos cabos
const TAGS=[];[['Rack 01 e Rack 02 (TI)',20.1,2.75,.9,0,'#0b7d63'],['QD-1: energia do térreo',28.4,2.3,6.2,0,'#a86f00'],['QD-2: energia do 2º andar',26.3,2.45,6.75,1,'#a86f00'],['Sobe da TI',20.35,2.95,3.6,1,'#0b7d63']].forEach(([t,x,y,z,n,cor],i)=>{const c=document.createElement('canvas'),g=c.getContext('2d'),F='700 40px "Space Grotesk",sans-serif';g.font=F;c.width=g.measureText(t).width+56;c.height=76;g.font=F;g.fillStyle=cor;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.roundRect(4,4,c.width-8,68,16);g.fill();g.stroke();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(t,28,40);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,fog:false,toneMapped:false}));s.position.set(x,n*H+y,z);s.renderOrder=12;s.userData.asp=c.width/c.height;s.userData.el=i==1||i==2;por('nomes',s,n);TAGS.push(s)})
function realcaZona(n){for(const o of CAMADAS.zonas)o.material.opacity=o.userData.ap?(n&&ZONA[n]?(o.userData.ap==n?.7:.1):.42):(n&&ZONA[n]?.15:.5)}
ELET.forEach(([n,x,z,a,t,l,q])=>{const y={piso:1.32,par:.5,pia:1.25,tv:1.95,ded:n==15?3.4:1.3,ar:a||x<5||x>25?2.42:2.42,ext:.6}[t];const w=.14;marca(t=='ar'||t=='ded'?'ded':'elet',a,n,Math.min(29.72,Math.max(.28,x)),y,t=='ext'?-.15:Math.min(14.72,Math.max(.28,z)),CORES[t],{id:200+n,t:l,d:[['Tipo',NOMESE[t]],['Quantidade',q],['Número na folha 1',n],['Andar',a?'2º andar':'Térreo']]},true)});
CAM.forEach(([n,x,z,d,ang,alc,mod,cob,g])=>{if(n==6){x=9.66;z=16.42}const y=n<5?(n==3?2.62:2.62):2.98,L=Math.hypot(...d),dx=d[0]/L,dz=d[1]/L,cor=CORES[g],bul=/B IA|3830/.test(mod);
 const c=new T.Group();const b=new T.MeshStandardMaterial({color:'#f2f4f4',roughness:.35}),p=new T.MeshStandardMaterial({color:'#101416',roughness:.15});
 if(bul){const k=new T.Mesh(new T.CylinderGeometry(.045,.045,.2,18).rotateX(Math.PI/2),b),v=new T.Mesh(new T.CylinderGeometry(.038,.038,.012,18).rotateX(Math.PI/2),p),h=new T.Mesh(new T.BoxGeometry(.03,.1,.03),b);k.position.z=.12;v.position.z=.222;h.position.set(0,.06,.05);c.add(k,v,h)}else{const k=new T.Mesh(new T.CylinderGeometry(.07,.06,.05,24),b),v=new T.Mesh(new T.SphereGeometry(.048,18,12),p);v.position.y=-.03;c.add(k,v)}
 c.position.set(x,y,z);c.rotation.order='YXZ';c.rotation.y=Math.atan2(dx,dz);c.rotation.x=bul?.3:0;G.terreo.add(c);
 // leque de alcance, cortado nas paredes para as câmeras internas
 const v=[],a0=Math.atan2(dz,dx),h=ang*Math.PI/360;let ant=null;for(let i=0;i<=48;i++){const a=a0-h+2*h*i/48;let r=alc;if(n<5){for(let s=.4;s<alc;s+=.12){const X=x+Math.cos(a)*s,Z=z+Math.sin(a)*s;if(X<.15||X>29.85||Z<.15||Z>14.85||opaco(0,X,Z)){r=s;break}}}const q=[x+Math.cos(a)*r,0,z+Math.sin(a)*r];if(ant)v.push(x,0,z,...ant,...q);ant=q}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));const f=new T.Mesh(ge,new T.MeshBasicMaterial({color:cor,transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false}));f.position.y=n<5?.035+n*.004:.02+n*.002;f.renderOrder=3;por('alccam',f,0);
 marca('cftv',0,n,x+dx*.3,y+(n<5?-.12:.25),z+dz*.3,cor,{t:'Câmera '+n,id:100+n,cam:n,d:[['O que ela vê',cob],['Modelo','Intelbras '+mod],['Ângulo e alcance',ang+'°, reconhece até '+alc+' m'],['Gravação','30 dias, sem áudio']]})});
/* ---------- caminhos: malha de 20 cm por andar ---------- */
const PX=-6,PZ=-7,PW=212,PH=212,PS=.2,livre=[new Uint8Array(PW*PH),new Uint8Array(PW*PH)];
const degraus=[[.1,6.7,6.5,10.7],[25.85,4.25,29.9,5.6]];
for(const n of [0,1])for(let j=0;j<PH;j++)for(let i=0;i<PW;i++){const x=PX+i*PS,z=PZ+j*PS;let ok=1;
 if(n){ok=x>.35&&x<29.7&&z>.3&&z<14.7&&LJ.some(r=>x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])&&!colide(x,z,H,.25)?1:0}
 else{if(colide(x,z,0,.25)||degraus.some(r=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]))ok=0}
 if(ok&&moveisAO[n].some(m=>x>m[0]-.05&&x<m[2]+.05&&z>m[1]-.05&&z<m[3]+.05))ok=2;livre[n][j*PW+i]=ok}
const cel=(x,z)=>[Math.round((x-PX)/PS),Math.round((z-PZ)/PS)];
function perto(n,x,z,max=30){const [i,j]=cel(x,z);let m=null,md=1e9;for(let r=0;r<=max;r++){for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){if(Math.max(Math.abs(u),Math.abs(v))!=r)continue;const a=i+u,b=j+v;if(a<0||b<0||a>=PW||b>=PH||livre[n][b*PW+a]!=1)continue;const d=u*u+v*v;if(d<md){md=d;m=[a,b]}}if(m&&r*r>md)break}return m}
function trilha(n,x1,z1,x2,z2){const A=perto(n,x1,z1),B=perto(n,x2,z2);if(!A||!B)return null;const N=PW*PH,g=new Float32Array(N).fill(1e9),de=new Int32Array(N).fill(-1),s=A[1]*PW+A[0],e=B[1]*PW+B[0];
 const hp=[[0,s]];g[s]=0;const hh=q=>Math.hypot(q%PW-B[0],(q/PW|0)-B[1]);const sobe=x=>{hp.push(x);let i=hp.length-1;while(i){const p=(i-1)>>1;if(hp[p][0]<=hp[i][0])break;[hp[p],hp[i]]=[hp[i],hp[p]];i=p}},tira=()=>{const r=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let m=i;for(const c of [2*i+1,2*i+2])if(c<hp.length&&hp[c][0]<hp[m][0])m=c;if(m==i)break;[hp[m],hp[i]]=[hp[i],hp[m]];i=m}}return r};
 const feito=new Uint8Array(N);while(hp.length){const q=tira()[1];if(q==e)break;if(feito[q])continue;feito[q]=1;const i=q%PW,j=q/PW|0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v)continue;const a=i+u,b=j+v;if(a<0||b<0||a>=PW||b>=PH)continue;const w=b*PW+a,l=livre[n][w];if(!l||(u&&v&&(!livre[n][j*PW+a]||!livre[n][b*PW+i])))continue;const c=g[q]+Math.hypot(u,v)*(l==2?5:1);if(c<g[w]){g[w]=c;de[w]=q;sobe([c+hh(w),w])}}}
 if(de[e]<0&&e!=s)return null;const p=[];for(let q=e;q>=0;q=de[q])p.unshift([PX+(q%PW)*PS,PZ+(q/PW|0)*PS]);
 const ve=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.ceil(d/.1);for(let i=0;i<=k;i++){const [u,v]=cel(a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k);if(livre[n][v*PW+u]!=1)return false}return true};
 const o=[p[0]];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!ve(p[i],p[j]))j--;o.push(p[j]);i=j}return o}
const ESC1=[[5.75,11.15],[5.75,5.25]],ESC2=[[25.45,4.95],[29.1,4.95],[29.1,6.22],[25.9,6.2]];
const comp=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function rota(n1,x1,z1,n2,x2,z2){if(n1==n2)return trilha(n1,x1,z1,x2,z2);let m=null;for(const E of [ESC1,ESC2]){const e=n1?[...E].reverse():E,a=trilha(n1,x1,z1,...e[0]),b=trilha(n2,...e[e.length-1],x2,z2);if(a&&b){const p=[...a,...e,...b];if(!m||comp(p)<comp(m))m=p}}return m}

/* ---------- estado ---------- */
const eu={x:8.6,y:0,z:24.5,yaw:0,pit:0,vx:0,vz:0,ay:0};let modo='inicio',cx=null,alvoCam=null,passeio={i:0,pausa:false,fase:'',t:0},caminho=null;
const orb={x:15,y:2,z:7.5,th:.5,ph:.98,r:33,th2:.5,ph2:.98,r2:33,x2:15,y2:2,z2:7.5,voa:0};let andarM=1,guia=null,desl=[0,0];
const OLHO=1.65;
const andar=()=>eu.y>H-.6?1:0;
const mira=(x,z,h,n)=>{const dx=x-eu.x,dz=z-eu.z,dy=n*H+h-(eu.y+OLHO);return[Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz))]};
const volta=a=>Math.atan2(Math.sin(a),Math.cos(a));
let trans=null;function transita(ms=1300){trans={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov,t:0,ms:calmo?1:ms}}
let fadeT;function piscar(f){$('#fade').style.opacity=1;clearTimeout(fadeT);fadeT=setTimeout(()=>{f();trans=null;$('#fade').style.opacity=0},calmo?0:290)}
function visivelGrupos(){const m=modo=='maquete';const rx=uni.uRX.value;G.teto1.visible=!m||(andarM==2&&!rx);G.sup.visible=!m||andarM>0;G.teto0.visible=G.alto.visible=!m||andarM>0;
 const lv=n=>!m||andarM==2||(andarM==1?n==1:n==0),cam0=modo=='cam';
 for(const k in CAMADAS)for(const o of CAMADAS[k]){o.visible=!!(ativo[k]||(o.isSprite&&((k=='wifi'&&(ativo.alcwifi||ativo.zonas))||(k=='cftv'&&ativo.alccam))))&&!cam0&&lv(o.userData.n);if(k.startsWith('alc'))o.material.depthTest=!m;if(k=='nomes'&&(o.isSprite?!(o.userData.el?ativo.elet||ativo.ded:ativo.rede||ativo.wifi||ativo.cftv):andarM==2)||(o===TAGS[3]&&andarM==2))o.visible=false;if(guia=='geral'&&o.isSprite&&k!='nomes')o.visible=false;if(o.isSprite){o.material.depthTest=!m&&!rx;o.scale.setScalar(m?.8:.27);}}
 let algum=false;for(const k of ['rede','wifi','cftv','elet','ded'])for(const o of INST[k]){o.visible=!!ativo[k]&&!cam0&&(lv(o.userData.n)||(m&&andarM==0&&false));if(ativo[k]&&k!='elet'&&k!='ded')algum=true}
 for(const o of INST.calha)o.visible=algum&&!cam0&&lv(o.userData.n);cenaI.visible=!cam0;
 R.shadowMap.needsUpdate=true}
function por3D(n,x,z,lx,lz,h=1.2){const p=perto(n,x,z);if(p){x=PX+p[0]*PS;z=PZ+p[1]*PS}eu.x=x;eu.z=z;eu.y=eu.ay=n*H;[eu.yaw,eu.pit]=mira(lx,lz,h,n);eu.pit=Math.max(-.3,Math.min(.2,eu.pit));eu.vx=eu.vz=0;caminho=null}
function irSala(s){fecha();const f=()=>{por3D(s.n,...s.ir);if(modo!='andar')muda('andar',true)};piscar(f)}
function solta1(){document.body.classList.remove('comFicha');corPC();realcaZona();for(const b of $$('#gLista [aria-current]'))b.removeAttribute('aria-current');uT.uSel.value=-1;$('#ficha').hidden=true}
function muda(m,semTrans){solta1();if(guia){guia=null;ativo.nomes=false;$('#guia').hidden=true;document.body.classList.remove('comGuia');$('#cam').classList.remove('fora');$('#abCam').classList.remove('fora')}$('#bInst').setAttribute('aria-pressed',false);if(modo=='cam')$('#visor').hidden=true;const ant=modo;if(!semTrans)transita(ant=='inicio'?2200:1300);modo=m;caminho=null;$('#ficha').hidden=true;
 $$('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo==m));$('#andares').hidden=m!='maquete';$('#legenda').hidden=m!='tour';$('#mapaB').hidden=m=='maquete'||m=='cam'||(m=='tour'&&innerWidth<=820);$('#abMapa').hidden=m!='andar';$('#joy').classList.toggle('on',m=='andar');$('#topo').hidden=$('#dir').hidden=m=='cam';if(m=='cam')dica('');$('#modos').hidden=m=='cam';$('#rotulos').hidden=m!='maquete';
 if(m!='andar')$('#mapaB').classList.remove('ab');
 if(m=='tour'){if(ant!='tour'){passeio.pausa=false;if(ant=='inicio'||passeio.i>=TOUR.length){passeio.i=0}parada(passeio.i,ant!='inicio')}}
 if(m=='maquete'){dica(toque?'Arraste para girar, use dois dedos para aproximar e toque numa sala para entrar.':'Arraste para girar, role para aproximar e clique numa sala para entrar.')}
 if(m=='andar')dica(toque?'Use o controle para andar e arraste a tela para olhar em volta.':'Ande com W, A, S, D ou as setas. Arraste para olhar. Clique no chão para ir até lá.');
 if(m=='tour')dica('');visivelGrupos()}
let dicaT;function dica(t){const d=$('#dica');clearTimeout(dicaT);d.textContent=t;d.style.opacity=t?1:0;if(t)dicaT=setTimeout(()=>d.style.opacity=0,7000)}

/* ---------- passeio guiado ---------- */
function legenda(i){const s=TOUR[i];$('#legT').textContent=s.t;$('#legP').textContent=s.x;$('#legN').textContent=(i+1)+' de '+TOUR.length;$('#tPro').textContent=i==TOUR.length-1?'Explorar':'Próximo'}
function parada(i,salto){passeio.i=i;const s=TOUR[i];legenda(i);passeio.t=0;$('#barra i').style.width=0;const chega=()=>{passeio.fase='olha'};
 const pro=()=>{por3D(s.p[2],s.p[0],s.p[1],s.o[0],s.o[1],s.o[2]);caminho=null;chega()};
 if(salto){if(trans)pro();else piscar(pro);return}if(i==0){pro();return}
 const p=rota(andar(),eu.x,eu.z,s.p[2],s.p[0],s.p[1]);if(!p){piscar(pro);return}caminho={p,i:1,d:0,tot:comp(p),fim:chega,v:Math.max(1.9,Math.min(3.6,comp(p)/6.5)),olha:s.o,n:s.p[2]};passeio.fase='anda'}
function proximo(d){const i=passeio.i+d;if(i<0)return;if(i>=TOUR.length){muda('andar');return}passeio.pausa=false;pausaT();caminho=null;parada(i,d<0||passeio.fase=='anda')}
const pausaT=()=>$('#tPau').textContent=passeio.pausa?'Continuar':'Pausar';
$('#tAnt').onclick=()=>proximo(-1);$('#tPro').onclick=()=>proximo(1);$('#tPau').onclick=()=>{passeio.pausa=!passeio.pausa;pausaT()};

/* ---------- entrada: teclado, mouse, toque ---------- */
const tec={};const mapaT={KeyW:'f',ArrowUp:'f',KeyS:'t',ArrowDown:'t',KeyA:'e',KeyD:'d',ArrowLeft:'ge',ArrowRight:'gd',ShiftLeft:'r',ShiftRight:'r',KeyQ:'ge',KeyE:'gd'};
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key=='Escape'){fecha();solta1();if(modo=='cam')voltaCam();return}const k=mapaT[e.code];if(!k||modo=='inicio')return;if(/^Arrow/.test(e.code))e.preventDefault();if(modo=='tour'&&k!='r'){muda('andar',true)}if(modo=='andar'){tec[k]=1;if(k!='r')caminho=null}else if(modo=='maquete'){if(k=='ge'||k=='e')orb.th2-=.15;if(k=='gd'||k=='d')orb.th2+=.15;if(k=='f')orb.r2=Math.max(9,orb.r2*.9);if(k=='t')orb.r2=Math.min(75,orb.r2*1.1)}});
addEventListener('keyup',e=>{const k=mapaT[e.code];if(k)tec[k]=0});addEventListener('blur',()=>{for(const k in tec)tec[k]=0});
const dedos=new Map();let mov=0,pinca=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);cv.focus({preventScroll:true});dedos.set(e.pointerId,[e.clientX,e.clientY]);if(dedos.size==1)mov=0;pinca=0});
cv.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];a[0]=e.clientX;a[1]=e.clientY;mov+=Math.abs(dx)+Math.abs(dy);
 if(modo=='maquete'){if(dedos.size==2){const [p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinca)orb.r2=Math.max(9,Math.min(75,orb.r2*pinca/d));pinca=d;desliza(dx*.5,dy*.5)}else if(e.buttons&2||e.shiftKey)desliza(dx,dy);else{orb.th2-=dx*.006;orb.ph2=Math.max(.12,Math.min(1.48,orb.ph2-dy*.005))}}
 else if(modo=='andar'||modo=='tour'){const k=(toque?.0052:.0034);eu.yaw+=dx*k;eu.pit=Math.max(-1.35,Math.min(1.35,eu.pit+dy*k));if(modo=='tour'&&mov>12&&!passeio.pausa){passeio.pausa=true;pausaT()}}});
const solta=e=>{if(dedos.delete(e.pointerId)&&e.type=='pointerup'&&!dedos.size&&mov<7&&e.button==0)clique(e)};cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);cv.addEventListener('contextmenu',e=>e.preventDefault());
function desliza(dx,dy){orb.voa=0;const k=orb.r*.0016,c=Math.cos(orb.th),s=Math.sin(orb.th);orb.x=Math.max(-4,Math.min(34,orb.x-dx*k*c-dy*k*s));orb.z=Math.max(-6,Math.min(22,orb.z+dx*k*s-dy*k*c))}
cv.addEventListener('wheel',e=>{e.preventDefault();if(modo=='maquete')orb.r2=Math.max(9,Math.min(75,orb.r2*Math.exp(e.deltaY*.001)))},{passive:false});
const ray=new T.Raycaster(),anel=new T.Mesh(new T.RingGeometry(.2,.27,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#00c79c',transparent:true,toneMapped:false}));anel.visible=false;cena.add(anel);
function clique(e){if(modo=='inicio'||modo=='cam')return;ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);
 {const g=ray.intersectObjects(GENTE.tags.filter(o=>o.visible))[0];if(g){const w=ray.intersectObjects([G.terreo,G.sup].filter(q=>q.visible),true).find(o=>!/^(vidro|vidroF|guarda)$/.test(o.object.name));if(modo=='maquete'||!w||g.distance<w.distance+.1){fichaPessoa(g.object.userData.p);return}}}
 const s=ray.intersectObjects(clicaveis.filter(o=>o.visible))[0];const gs=[G.terreo,G.teto0,G.sup,G.teto1,G.fora,G.alto].filter(g=>g.visible);const h=ray.intersectObjects(gs,true).find(o=>o.object.name!='vidro'&&o.object.name!='vidroF'&&o.object.name!='guarda');
 if(s&&(modo=='maquete'||uni.uRX.value||!h||s.distance<h.distance+.35)){ficha(s.object.userData.info);return}
 // computador (gabinete, monitor ou teclado): mostra o cabo só dele
 {const ms=pcMalhas.map(m=>m.gab).filter(o=>o.parent.visible),d=ray.intersectObjects(ms)[0],livreV=modo=='maquete'||uni.uRX.value;let pc=d&&(livreV||!h||d.distance<h.distance+.05)?d.object.userData.pcs[d.instanceId]:null;if(!pc&&h){const n=h.point.y>H?1:0,y=h.point.y-n*H;if(y>.74&&y<1.35&&(h.object.name=='inst'||h.object.isInstancedMesh)){let m=.62;for(const p of PCS)if(p.n==n){const k=Math.hypot(p.kx-h.point.x,p.kz-h.point.z);if(k<m){m=k;pc=p}}}}
  if(pc&&pc.ponto){ficha({pc,t:pc.c>1?'Computador '+(pc.i+1)+' de '+pc.c:'Computador',id:pc.ponto,fio:pc.fio,d:[['Onde fica',pc.local],['Cabo','Um cabo Cat6 só dele, no ponto '+pc.ponto+' da folha 2'],['Vem de','Rack 01, na sala de TI'],['Comprimento estimado','cerca de '+Math.round(pc.metros)+' m']]});return}}
 solta1();if(modo!='andar'||!h)return;
 const n=h.point.y>H-.1?1:0;if(Math.abs(h.point.y-n*H)>.25&&h.point.y>.2&&h.face&&h.face.normal.y>.5&&h.point.y%H>1.2)return;const p=perto(n,h.point.x,h.point.z,12);if(!p)return;const X=PX+p[0]*PS,Z=PZ+p[1]*PS;
 if(eu.y>.3&&eu.y<H-.3)return;const c=rota(andar(),eu.x,eu.z,n,X,Z);if(c&&c.length>1){caminho={p:c,i:1,v:Math.max(2.2,Math.min(4.5,comp(c)/4)),fim(){}};anel.position.set(X,n*H+.03,Z);anel.visible=true;anel.material.opacity=1}}
{const j=$('#joy'),b=j.firstElementChild;let id=null;const m=e=>{if(e.pointerId!==id)return;const r=j.getBoundingClientRect();let x=(e.clientX-r.left-62)/42,y=(e.clientY-r.top-62)/42;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}tec.jx=x;tec.jy=y;b.style.transform=`translate(${x*37}px,${y*37}px)`;caminho=null};
 j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);m(e)});j.addEventListener('pointermove',m);for(const t of ['pointerup','pointercancel'])j.addEventListener(t,()=>{id=null;tec.jx=tec.jy=0;b.style.transform=''})}

/* ---------- interface ---------- */
let camFicha=0;function fichaPessoa(p){solta1();const f=$('#ficha');f.hidden=false;document.body.classList.add('comFicha');f.querySelector('h3').textContent=p.nome;const dl=f.querySelector('dl');dl.textContent='';for(const [a,b] of [['Setor',p.setor],...(p.funcao?[['Função',p.funcao]]:[])]){const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;d.append(t,v);dl.append(d)}f.querySelector('.cheio').hidden=true;$('#fLocal').hidden=true}
function ficha(i){$('#fLocal').hidden=false;const f=$('#ficha'),orig=i;document.body.classList.add('comFicha');realcaZona(i.id);f.hidden=false;uT.uTol.value=i.fio?.004:.5;uT.uSel.value=i.fio??i.id??-1;corPC(i.fio);if(i.fio){if(!ativo.rede)liga('rede',true);raioX(1)}const kc=i.id>199?'elet':i.id>100?'cftv':(REDE.find(q=>q[0]==i.id)||[])[4]=='ap'?'wifi':'rede',temCabo=kc=='elet'?ativo.elet||ativo.ded:ativo[kc];if(!temCabo)uT.uSel.value=-1;else if(!uni.uRX.value)raioX(1);const mt=METROS[i.id],np=PCS.filter(p=>p.ponto==i.id).length;if(np&&!i.fio)i={...i,d:[...i.d,['Computadores',np==1?'1, com cabo próprio':np+', um cabo para cada']]};if(mt&&!i.fio){const c=caminhoTexto(mt[0],i.id>199),tp=(ELET.find(e=>e[0]==i.id-200)||[])[4];i={...i,d:[...i.d,['Caminho',c.t+(tp=='piso'||(REDE.find(q=>q[0]==i.id)||[])[4]=='piso'?' → caixa no piso → mesa':' → ponto, a '+c.h.toFixed(2).replace('.',',')+' m do piso')]]}}if(mt&&!i.fio)i={...i,d:[...i.d,...(i.id>199?[['Quadro',METROS[i.id][0][0][1]>H?'QD-2, na lateral da escada 02':'QD-1, no depósito da escada 02']]:i.id<100&&ZONA[i.id]?[['Ligado em','Porta '+ZONA[i.id].sw+' do switch de acesso 01, no Rack 01']]:[]),[i.id>199?'Percurso no modelo':'Cabo estimado no modelo','cerca de '+Math.round(i.id>199?compr(mt[0]):compr(mt[0])*1.1+3)+' m'+(mt[1]>1?' cada':'')]]};f.querySelector('h3').textContent=i.t;const dl=f.querySelector('dl');dl.textContent='';i.d.forEach(([a,b])=>{const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;d.append(t,v);dl.append(d)});$('#fLocal').onclick=()=>verLocal(orig);const b=f.querySelector('.cheio');b.hidden=!i.cam;camFicha=i.cam||0}
$('#ficha .x').onclick=solta1;
let antesCam='andar';$('#ficha .cheio').onclick=()=>{const c=CAM[camFicha-1];antesCam=modo;piscar(()=>{muda('cam',true);const L=Math.hypot(...c[3]);const a6=c[0]==6;cx={x:(a6?9.66:c[1])+c[3][0]/L*.35,y:c[0]<5?2.55:2.95,z:(a6?16.42:c[2])+c[3][1]/L*.35,yaw:Math.atan2(-c[3][0],-c[3][1]),ang:c[4]};$('#visor').hidden=false;$('#visor b').textContent='Câmera '+c[0];$('#visor span').textContent=c[7]+'. Intelbras '+c[6]+', '+c[4]+'°.';})};
function voltaCam(){piscar(()=>{const m=antesCam;$('#visor').hidden=true;muda(m=='tour'?'andar':m,true)})}$('#visor button').onclick=voltaCam;
$$('[data-ini]').forEach(b=>b.onclick=()=>{$('#abre').classList.add('sai');setTimeout(()=>$('#abre').hidden=true,800);$('#hud').hidden=false;const m=b.dataset.ini;if(m=='guia'){muda('maquete');abreGuia('geral');return}if(m=='andar')por3D(0,7.9,18.6,8.2,10,1.7);muda(m);desenhaMapa()});
$$('[data-modo]').forEach(b=>b.onclick=()=>{const m=b.dataset.modo,inst=$('#bInst').getAttribute('aria-pressed')=='true';if(inst&&m!='andar'){for(const k in CAMADAS)liga(k,false);raioX(0);orb.x=15}if(m=='maquete'&&inst){orb.x=15;orb.y=2;orb.z=7.5;orb.voa=0;orb.r2=33}if(modo!=m||inst)muda(m)});
$$('[data-cam]').forEach(b=>b.onclick=()=>{const k=b.dataset.cam;liga(k,!ativo[k]);solta1();const alc=k.startsWith('alc');if(ativo[k]&&!alc&&!uni.uRX.value)raioX(1);else visivelGrupos();if(ativo[k]&&alc)dica(k=='zonas'?'Cada cor é a área que um ponto de Wi-Fi atende, segundo o projeto.':k=='alcwifi'?'Cada círculo azul é a área estimada de um ponto de Wi-Fi. Não desconta paredes.':'Cada leque é o que uma câmera alcança. Vermelho: área interna. Azul: frente. Laranja: fundos. Roxo: laterais.');else if(ativo[k]&&k=='rede')dica('82 computadores, 82 cabos: cada um tem o seu. Clique num computador para seguir o cabo dele.');else if(ativo[k])dica('Clique num número para seguir o cabo até a origem.')});
$$('[data-and]').forEach(b=>b.onclick=()=>{andarM=+b.dataset.and;if(guia)solta1();$$('[data-and]').forEach(x=>x.setAttribute('aria-pressed',x==b));visivelGrupos()});
function raioX(v){uni.uRX.value=v?1:0;$('#bRX').setAttribute('aria-pressed',!!v);porHora(hora);visivelGrupos()}
$('#bRX').onclick=()=>raioX(!uni.uRX.value);
function liga(k,v){ativo[k]=v;for(const b of $$(`[data-cam=${k}]`))b.setAttribute('aria-pressed',!!v)}
/* ---------- guia das instalações ---------- */
const TODOS=[...REDE.map(e=>({id:e[0],n:e[3],k:e[4]=='ap'?'wifi':'rede',c:e[4]=='ap'?'wifi':'rede',num:e[0],cor:e[4]=='ap'?ZONA[e[0]].cor:CORES[e[4]],t:e[4]=='ap'?'Wi-Fi '+ZONA[e[0]].nome:e[5],s:e[4]=='ap'?'Atende '+ZONA[e[0]].at:NOMES[e[4]]+' · '+(qtd(e[6])>1?e[6]+' = '+qtd(e[6])+' cabos':'1 cabo'),busca:e[5]})),
 ...CAM.map(e=>({id:100+e[0],n:0,k:'cftv',c:'cftv',num:e[0],cor:CORES[e[8]],t:'Câmera '+e[0],s:e[7],busca:''})),
 ...ELET.map(e=>({id:200+e[0],n:e[3],k:e[4]=='ar'||e[4]=='ded'?'ded':'elet',c:'elet',num:e[0],cor:CORES[e[4]],q:1,t:e[5],s:NOMESE[e[4]].split(',')[0]+' · '+e[6],busca:'tomada energia'}))];
const semAc=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const marcaDe=id=>clicaveis.find(o=>o.userData.info.id==id);
function verDe(cima){orb.ph2=cima?.13:.72;orb.th2=cima?0:.3;$('#gCima').setAttribute('aria-pressed',cima)}
function geralCam(){orb.voa=1;orb.x2=15;orb.y2=1;orb.z2=7;orb.r2=innerWidth>1100?36:44}
function porAndar(v){andarM=v;$$('[data-and]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.and==v))}
function irPonto(id,so){if(guia=='geral')guia='busca';const p=TODOS.find(q=>q.id==id),m=marcaDe(id);if(!p||!m)return;if(so)for(const k in CAMADAS)if(k!='nomes')liga(k,k==p.k||(k=='zonas'&&p.k=='wifi')||(k=='alccam'&&p.k=='cftv'));else;liga(p.k,true);if(modo=='maquete'){porAndar(p.n);orb.voa=1;orb.x2=m.position.x;orb.y2=m.position.y-.4;orb.z2=m.position.z+.6;orb.r2=p.c=='wifi'||p.c=='cftv'?24:15}
 visivelGrupos();ficha(m.userData.info);for(const b of $$('#gLista [data-id]'))b.dataset.id==id?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')}
// leva a pessoa para perto do ponto, com o prédio normal
function verLocal(i){const pc=i.pc,m=pc?null:marcaDe(i.id);let x,y,z,n;if(pc){x=pc.x;z=pc.z;n=pc.n;y=.6}else{n=m.userData.n;x=m.position.x;z=m.position.z;const c=METROS[i.id];y=c?c[0][c[0].length-1][1]-n*H:m.position.y-n*H;const my=m.position.y-n*H;if(my-y>.7)y=(my+y)/2}
 const dentro=s=>x>=s.r[0]-.25&&x<=s.r[2]+.25&&z>=s.r[1]-.25&&z<=s.r[3]+.25,fora=z<0||z>15||x<0||x>30,ar=s=>(s.r[2]-s.r[0])*(s.r[3]-s.r[1]),loc=pc?pc.local:(i.t||'').replace('Wi-Fi ',''),pre=semAc(loc.split(':')[0]).split(' ')[0],salas=fora?[]:SALAS.filter(s=>s.n==n&&dentro(s)).sort((a,b)=>(semAc(b.nome).includes(pre)-semAc(a.nome).includes(pre))||ar(a)-ar(b)),S=salas[0];
 let me=null,mn=1e9;for(const R0 of [1.3,1.7,2.4,3.2])for(let a=0;a<16;a++){const X=x+Math.cos(a*.3927)*R0,Z=z+Math.sin(a*.3927)*R0,p=perto(n,X,Z,3);if(!p)continue;const U=PX+p[0]*PS,V=PZ+p[1]*PS,d=Math.hypot(U-x,V-z);if(d<1.1)continue;let v=0;for(let s=.12;s<d-.45;s+=.08)if(opaco(n,U+(x-U)*s/d,V+(z-V)*s/d))v++;const fs=fora?(V>0&&V<15&&U>0&&U<30):!S||U<S.r[0]||U>S.r[2]||V<S.r[1]||V>S.r[3];const c=v*50+(fs?120:0)+Math.abs(d-(y>2?3:2));if(c<mn){mn=c;me=[U,V]}}
 const L=pc?'rede':(TODOS.find(q=>q.id==i.id)||{}).k;piscar(()=>{por3D(n,...(me||[x,z+2]),x,z,y);eu.pit=Math.max(-.75,Math.min(.6,mira(x,z,y,n)[1]));if(modo!='andar')muda('andar',true);else solta1();for(const k in CAMADAS)if(k!='nomes')liga(k,k==L);raioX(0);if(m)m.material.depthTest=false;orb.x=orb.x2=15;orb.y=orb.y2=2;orb.z=orb.z2=7.5;orb.voa=0;orb.r2=33;orb.th2=.5;orb.ph2=.98;dica('Este é o ponto no lugar dele. Ligue o Raio-X para ver o cabo dentro da parede ou do piso.')})}
function listaGuia(){if(guia=='busca')guia='geral';const q=semAc($('#gBusca').value.trim()),box=$('#gLista');box.textContent='';let v=TODOS;if(q)v=TODOS.filter(p=>q.split(/\s+/).every(w=>semAc(p.t+' '+p.s+' '+p.busca+' '+GUIA[p.c].t+' '+(p.n?'2 andar':'terreo')).includes(w)));else if(guia=='geral')v=[];else v=TODOS.filter(p=>p.c==guia);
 $('#gCorpo').hidden=!!q;if(q&&!v.length){const p=document.createElement('p');p.textContent='Nada encontrado. Tente o nome de uma sala, como MKT, ou “impressora”.';box.append(p)}
 const grupos=q?['rede','wifi','cftv','elet'].flatMap(c=>[[GUIA[c].t,v.filter(p=>p.c==c)]]):[['Térreo',v.filter(p=>!p.n)],['2º andar',v.filter(p=>p.n)]];
 for(const [t,l] of grupos){if(!l.length)continue;const h=document.createElement('h3');h.textContent=t;box.append(h);for(const p of l){const b=document.createElement('button'),i=document.createElement('i'),d=document.createElement('span'),e=document.createElement('b'),s=document.createElement('small');b.dataset.id=p.id;i.textContent=p.num;i.style.background=p.cor;if(p.q)i.className='q';if(p.c=='wifi')i.style.color='#0d1f1b';e.textContent=p.t;s.textContent=(q?(p.n?'2º andar':'Térreo')+' · ':'')+p.s;d.append(e,s);b.append(i,d);b.onclick=()=>irPonto(p.id,q||guia=='geral');box.append(b)}}}
function abreGuia(k){if(modo!='maquete')muda('maquete');const novo=!guia;guia=k;const c=GUIA[k];$('#guia').hidden=false;document.body.classList.add('comGuia');$('#cam').classList.add('fora');$('#abCam').classList.add('fora');solta1();for(const q in CAMADAS)if(q!='nomes')liga(q,c.liga.includes(q));ativo.nomes=true;
 $('#bInst').setAttribute('aria-pressed',true);$('[data-modo=maquete]').setAttribute('aria-pressed',false);$$('[data-cap]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cap==k));$('#gBusca').value='';
 const el=(t,x,cl)=>{const e=document.createElement(t);if(x)e.textContent=x;if(cl)e.className=cl;return e},cp=$('#gCorpo');cp.textContent='';cp.append(el('h2',{geral:'Como funciona',rede:'De onde sai cada cabo de rede',wifi:'Quem atende cada sala',cftv:'O que cada câmera vê',elet:'Onde fica cada tomada'}[k]));
 if(c.x)cp.append(el('p',c.x));
 if(c.bt){const g=el('div','','gbt');for(const [q,t] of c.bt){const b=el('button',t);b.dataset.cam=q;b.setAttribute('aria-pressed',!!ativo[q]);b.onclick=()=>{liga(q,!ativo[q]);solta1();visivelGrupos()};g.append(b)}cp.append(g)}
 if(c.passos){const o=el('ol');for(const [t,x,v] of c.passos){const li=el('li'),b=el('button');b.append(el('b',t),el('span',x));b.onclick=()=>{solta1();if(v=='rack'){for(const q in CAMADAS)if(q!='nomes')liga(q,['rede','wifi','cftv'].includes(q));porAndar(0);orb.voa=1;orb.x2=20.1;orb.y2=1.2;orb.z2=1.4;orb.r2=8.5;orb.th2=.12;orb.ph2=.62;visivelGrupos()}else abreGuia(v)};li.append(b);o.append(li)}cp.append(o)}
 if(c.leg){const u=el('ul');for(const [cor,t] of c.leg){const li=el('li',t),i=el('i');if(cor=='h1')i.className='h1';else if(cor=='h2')i.className='h2';else i.style.background=cor;if(k=='elet')i.classList.add('q');li.prepend(i);u.append(li)}cp.append(u)}
 if(c.nota)cp.append(el('p',c.nota,'nota'));
 listaGuia();$('#gRola').scrollTop=0;porAndar(k=='geral'?2:k=='cftv'?0:andarM==2?0:andarM);if(novo)verDe(false);if(k=='wifi')verDe(true);else if(k!='geral'&&!novo&&orb.ph2<.2)verDe(true);else verDe(false);geralCam();if(uni.uRX.value)visivelGrupos();else raioX(1);dica(k=='geral'?'A luz que corre no cabo mostra o sentido: sai da origem e vai até o ponto.':'Clique num item da lista ou num número da maquete para ver de onde vem o cabo.')}
$('#gBusca').oninput=listaGuia;$$('[data-cap]').forEach(b=>b.onclick=()=>abreGuia(b.dataset.cap));$('#gCima').onclick=()=>verDe($('#gCima').getAttribute('aria-pressed')!='true');$('#gTudo').onclick=()=>{if(guia=='busca')guia='geral';solta1();visivelGrupos();geralCam()};
$('#bInst').onclick=()=>abreGuia('geral');
$('#bGente').onclick=()=>{const v=!GENTE.ligado;GENTE.liga(v);$('#bGente').setAttribute('aria-pressed',v);if(v&&uni.uRX.value)dica('As pessoas voltam a aparecer quando o Raio-X é desligado.')};
$('#bLuz').onclick=()=>porHora((hora+1)%3);
const fecha=()=>{$('#lista').hidden=$('#sobre').hidden=true};$$('.x2').forEach(b=>b.onclick=fecha);$('#bSobre').onclick=()=>{fecha();$('#sobre').hidden=false;$('#sobre .x2').focus()};$('#bLista').onclick=()=>{fecha();$('#lista').hidden=false;$('#lista .x2').focus();$('#mapaB').classList.remove('ab')};
$('#abCam').onclick=e=>{const a=$('#cam').classList.toggle('ab');e.currentTarget.setAttribute('aria-expanded',a);$('#mapaB').classList.remove('ab')};$('#abMapa').onclick=e=>{const a=$('#mapaB').classList.toggle('ab');e.currentTarget.setAttribute('aria-expanded',a);$('#cam').classList.remove('ab')};
for(const s of SALAS){const b=document.createElement('button');b.textContent=s.nome;b.onclick=()=>irSala(s);$('#l'+s.n).append(b)}
const rot=SALAS.filter(s=>!['salao','circ0','servico','pne','entrada'].includes(s.id)).map(s=>{const b=document.createElement('button');b.textContent=s.nome.replace('Salão: ','');b.onclick=()=>irSala(s);$('#rotulos').append(b);return{s,b,p:new T.Vector3((s.r[0]+s.r[2])/2,s.n*H+1.5,(s.r[1]+s.r[3])/2)}});
rot.find(r=>r.s.id=='circ1').p.set(12,H+1.2,5);rot.find(r=>r.s.id=='auditorio').p.set(2.8,1.6,10);

/* ---------- mapa ---------- */
const mp=$('#mapa'),mg=mp.getContext('2d'),E=564/32;let mapaN=0,mapaMan=null;const fundo=[0,1].map(n=>{const c=document.createElement('canvas');c.width=564;c.height=372;const g=c.getContext('2d');g.fillStyle='#e6edea';g.fillRect(0,0,564,372);g.translate(E,E*4.9);
 g.fillStyle='#fff';g.fillRect(0,0,30*E,15*E);if(n){g.fillStyle='#dbe5e1';g.fillRect(.15*E,5.8*E,22.8*E,9*E)}else{g.strokeStyle='#9fb3ac';g.strokeRect(5.35*E,-4*E,9.6*E,4*E)}
 g.fillStyle='#d3dfda';for(const [a,b,c1,d] of moveisAO[n])if(b>-1&&b<15)g.fillRect(a*E,b*E,(c1-a)*E,(d-b)*E);g.strokeStyle='#b9c8c2';g.lineWidth=1;if(!n)for(let i=0;i<18;i++){g.strokeRect(5.15*E,(5.8+i*.27)*E,1.2*E,.27*E)}for(let i=0;i<10;i++)g.strokeRect((25.9+i*.27)*E,4.3*E,.27*E,2.5*E);
 for(const s of solidos[n]){const w=s[2]-s[0],h=s[3]-s[1];if(Math.min(w,h)<.18&&s[1]<15.1&&s[1]>-.1){g.fillStyle=opaco(n,(s[0]+s[2])/2,(s[1]+s[3])/2)?'#14302a':'#5bb8d8';g.fillRect(s[0]*E,s[1]*E,Math.max(w*E,2),Math.max(h*E,2))}}
 g.fillStyle='#14302a';g.font='600 13px Inter,sans-serif';g.textAlign='center';for(const s of SALAS)if(s.n==n&&['refeitorio','reuniao','homologacao','auditorio','recepcao','helpdesk','service','migracao','mkt','ti','treinamento','psi','dp','financeiro','dev','dir1','dir2','dir3','livre'].includes(s.id)){const t=({reuniao:'Reunião',homologacao:'Homologação',helpdesk:'Help Desk',service:'Service',migracao:'Migração',mkt:'MKT',treinamento:'Treinamento',dev:'Desenvolvimento',financeiro:'Financeiro'})[s.id]||s.nome.replace('Diretoria','Dir.').replace('TI e sala técnica','TI');const x=(s.r[0]+s.r[2])/2*E,y=(s.r[1]+s.r[3])/2*E+4;g.lineWidth=4;g.strokeStyle='#fff';g.strokeText(t,x,y);g.fillText(t,x,y)}return c});
function desenhaMapa(){const n=mapaMan??andar();if(n!=mapaN||!$('#mapaT').textContent){mapaN=n}$('#mapaT').textContent=n?'2º andar':'Térreo';$('#mapaA').textContent=n?'Ver térreo':'Ver 2º andar';mg.drawImage(fundo[n],0,0);if(n!=andar())return;mg.save();mg.translate((eu.x+1)*E,Math.min(364,Math.max(8,(eu.z+4.9)*E)));mg.rotate(-eu.yaw);mg.fillStyle='rgba(0,169,133,.28)';mg.beginPath();mg.moveTo(0,0);mg.arc(0,0,46,-Math.PI/2-.6,-Math.PI/2+.6);mg.fill();mg.fillStyle='#00a985';mg.strokeStyle='#fff';mg.lineWidth=3;mg.beginPath();mg.arc(0,0,9,0,7);mg.fill();mg.stroke();mg.restore()}
$('#mapaA').onclick=()=>{mapaMan=(mapaMan??andar())?0:1;desenhaMapa()};
mp.onclick=e=>{const r=mp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*32-1,z=(e.clientY-r.top)/r.height*372/E-4.9,n=mapaMan??andar();const p=perto(n,x,z,14);if(!p)return;piscar(()=>{const y=eu.yaw;por3D(n,x,z,x,z-1);eu.yaw=y;eu.pit=0;mapaMan=null;$('#mapaB').classList.remove('ab');if(modo!='andar')muda('andar',true)})};

/* ---------- laço ---------- */
function redim(){desl[2]=1;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}addEventListener('resize',redim);
let tSomb=0,salaAt='',tMapa=0,lento=0,quadros2=0,acc=0;const q1=new T.Quaternion(),v1=new T.Vector3(),eul=new T.Euler(0,0,0,'YXZ');
function anda(dt){let f=(tec.f||0)-(tec.t||0)-(tec.jy||0),s=(tec.d||0)-(tec.e||0)+(tec.jx||0);eu.yaw+=((tec.ge||0)-(tec.gd||0))*1.9*dt;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}const v=tec.r?5.2:2.7,sn=Math.sin(eu.yaw),cs=Math.cos(eu.yaw),k=1-Math.exp(-dt*10);eu.vx+=((-sn*f+cs*s)*v-eu.vx)*k;eu.vz+=((-cs*f-sn*s)*v-eu.vz)*k;
 const n=Math.max(1,Math.ceil(Math.hypot(eu.vx,eu.vz)*dt/.08));for(let i=0;i<n;i++){const X=Math.max(-14,Math.min(44,eu.x+eu.vx*dt/n)),Z=Math.max(-14,Math.min(36,eu.z+eu.vz*dt/n));const cai=(x,z)=>altura(x,z,eu.ay)<eu.ay-.6;if((!colide(X,eu.z,eu.ay)||colide(eu.x,eu.z,eu.ay))&&!cai(X,eu.z))eu.x=X;if((!colide(eu.x,Z,eu.ay)||colide(eu.x,eu.z,eu.ay))&&!cai(eu.x,Z))eu.z=Z;eu.ay=altura(eu.x,eu.z,eu.ay)}}
function segue(dt){const c=caminho;let r=c.v*dt;const tot=c.p.length;while(r>0&&c.i<tot){const [x,z]=c.p[c.i],d=Math.hypot(x-eu.x,z-eu.z);if(d<=r){eu.x=x;eu.z=z;r-=d;c.i++}else{eu.x+=(x-eu.x)/d*r;eu.z+=(z-eu.z)/d*r;r=0}eu.ay=altura(eu.x,eu.z,eu.ay)}
 let falta=0,px=eu.x,pz=eu.z,ax=eu.x,az=eu.z,L=1.7;for(let i=c.i;i<tot;i++){const [x,z]=c.p[i],d=Math.hypot(x-px,z-pz);if(L>0){const k=Math.min(1,L/(d||1));ax=px+(x-px)*k;az=pz+(z-pz)*k;L-=d}falta+=d;px=x;pz=z}
 if(!dedos.size){let y=eu.yaw,p=0;if(Math.hypot(ax-eu.x,az-eu.z)>.15)y=Math.atan2(-(ax-eu.x),-(az-eu.z));if(c.olha&&falta<2.6&&andar()==c.n){[y,p]=mira(...c.olha,c.n)}else if(eu.ay>.2&&eu.ay<H-.05)p=c.n?.16:-.3;const k=1-Math.exp(-dt*3);eu.yaw+=volta(y-eu.yaw)*k;eu.pit+=(p-eu.pit)*k}
 if(c.i>=tot){caminho=null;c.fim()}}
function quadro(dt,t){
 {const g=guia&&modo=='maquete',l=innerWidth>820,a=g&&l?-194:0,b=g&&!l?innerHeight*.2:0,k=1-Math.exp(-dt*7);if(Math.abs(a-desl[0])+Math.abs(b-desl[1])>.5||desl[2]){desl[0]+=(a-desl[0])*k;desl[1]+=(b-desl[1])*k;if(!g&&Math.abs(desl[0])+Math.abs(desl[1])<1){desl[0]=desl[1]=0;cam.clearViewOffset()}else cam.setViewOffset(innerWidth,innerHeight,desl[0],desl[1],innerWidth,innerHeight);desl[2]=0}}
 if(modo=='inicio'){const a=-.4+Math.sin(t*.06)*.42,off=innerWidth>700?-6:0;const D=innerWidth>700?31:46;v1.set(15+Math.sin(a)*D,7.5+Math.sin(t*.09)*1.5,9+Math.cos(a)*D);cam.position.copy(v1);cam.lookAt(15+off*Math.cos(a),innerWidth>700?2.6:-11,9-off*Math.sin(a)*-1);setFov(innerWidth>700?52:70)}
 else if(modo=='maquete'){const k=1-Math.exp(-dt*9);if(orb.voa){const v=1-Math.exp(-dt*5);for(const e of 'xyz')orb[e]+=(orb[e+'2']-orb[e])*v;if(Math.hypot(orb.x2-orb.x,orb.y2-orb.y,orb.z2-orb.z)<.02)orb.voa=0}{const s=Math.max(.24,Math.min(.85,orb.r*.0225));for(const o of clicaveis)if(o.visible)o.scale.setScalar(s);for(const o of TAGS)if(o.visible)o.scale.set(s*1.15*o.userData.asp,s*1.15,1)}orb.th+=(orb.th2-orb.th)*k;orb.ph+=(orb.ph2-orb.ph)*k;orb.r+=(orb.r2-orb.r)*k;const R0=orb.r*(cam.aspect<1?2.15:1);v1.set(orb.x+Math.sin(orb.th)*Math.sin(orb.ph)*R0,orb.y+Math.cos(orb.ph)*R0,orb.z+Math.cos(orb.th)*Math.sin(orb.ph)*R0);cam.position.copy(v1);cam.lookAt(orb.x,orb.y,orb.z);setFov(45)}
 else if(modo=='cam'){cam.position.set(cx.x,cx.y,cx.z);cam.rotation.set(-.33,cx.yaw,0);setFov(Math.min(80,2*Math.atan(Math.tan(cx.ang*Math.PI/360)/cam.aspect)*180/Math.PI))}
 else{if(modo=='andar'){if(caminho)segue(dt);else anda(dt)}else if(!passeio.pausa&&!dedos.size&&!trans){if(caminho)segue(dt);else if(passeio.fase=='olha'){const s=TOUR[passeio.i],[y,p0]=mira(...s.o,s.p[2]),p=p0-.1,k=1-Math.exp(-dt*2.2);eu.yaw+=volta(y+Math.sin(passeio.t*.35)*.09-eu.yaw)*k;eu.pit+=(p-eu.pit)*k;passeio.t+=dt;const D=5+s.x.length*.052;$('#barra i').style.width=Math.min(100,passeio.t/D*100)+'%';if(passeio.t>D){if(passeio.i<TOUR.length-1)parada(passeio.i+1);else{passeio.pausa=true;pausaT()}}}}
  eu.ay=altura(eu.x,eu.z,eu.ay);eu.y+=(eu.ay-eu.y)*(1-Math.exp(-dt*11));cam.position.set(eu.x,eu.y+OLHO,eu.z);cam.rotation.set(eu.pit,eu.yaw,0);setFov(cam.aspect<1?78:66)}
 if(trans){trans.t+=dt*1000;let k=Math.min(1,trans.t/trans.ms);k=k*k*(3-2*k);cam.position.lerpVectors(trans.p,v1.copy(cam.position),k);q1.copy(cam.quaternion);cam.quaternion.slerpQuaternions(trans.q,q1,k);if(k>=1)trans=null}
 {const p=cam.position,al=modo=='maquete'||modo=='inicio'?0:Math.max(0,Math.min(1,(4.6-Math.hypot(p.x-7.9,p.z-15))/1.4))*(p.y<3?1:0);let mudou=false;for(const f of folhasPorta){const v=f.rotation.y,n=v+(al*1.5*f.userData.l-v)*(1-Math.exp(-dt*3.2));if(Math.abs(n-v)>.0008){f.rotation.y=n;mudou=true}}if(mudou){tSomb+=dt;if(tSomb>.12){tSomb=0;R.shadowMap.needsUpdate=true}}else if(tSomb){tSomb=0;R.shadowMap.needsUpdate=true}}
 cam.updateMatrixWorld();GENTE.quadro(dt,t,cam,modo);ceu.position.copy(cam.position);
 if(anel.visible){anel.material.opacity-=dt*(caminho?0:2.5);anel.scale.setScalar(1+Math.sin(t*6)*.08);if(anel.material.opacity<=0)anel.visible=false}
 uT.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/innerHeight;uT.uTempo.value=calmo?0:t;
 if(ativo.alcwifi)for(const o of CAMADAS.alcwifi)if(o.userData.onda){const k=calmo?1:(t*.28+o.userData.onda[1])%1;o.scale.set(k,1,k);o.material.opacity=.7*(1-k)}
 if(modo=='maquete')rotulos();
 tMapa+=dt;if(tMapa>.12&&modo!='inicio'){tMapa=0;if(!$('#mapaB').hidden)desenhaMapa();nomeSala()}}
function setFov(f){if(Math.abs(cam.fov-f)>.05){cam.fov=trans?cam.fov+(f-cam.fov)*.12:f;cam.updateProjectionMatrix()}}
const caixas=[];function rotulos(){caixas.length=0;for(const r of rot){const vis=r.s.n==andarM&&!ativo.rede&&!ativo.elet&&!ativo.cftv&&!ativo.ded&&!ativo.wifi&&!ativo.alcwifi&&!ativo.alccam&&!ativo.zonas&&!guia;if(!vis){r.b.hidden=true;continue}v1.copy(r.p).project(cam);r.b.hidden=false;const w=r.w||(r.w=r.b.offsetWidth||80),x=(v1.x+1)/2*innerWidth-w/2;let y=(1-v1.y)/2*innerHeight-15;for(const c of caixas)if(x<c[0]+c[2]+2&&x+w>c[0]-2&&Math.abs(y-c[1])<31)y=c[1]+31;caixas.push([x,y,w]);r.b.style.transform=`translate(${x|0}px,${y|0}px)`}}
function nomeSala(){let a='Frente do prédio',b='Posto Girassol, ES-230, São Gabriel da Palha';if(modo=='maquete'){const inst=$('#bInst').getAttribute('aria-pressed')=='true';a=inst?'Instalações':'Maquete da nova sede';b=inst?'140 cabos de rede e 179 tomadas':'30 × 15 m, 776,80 m² construídos'}else{const n=andar(),s=SALAS.find(s=>s.n==n&&eu.x>=s.r[0]&&eu.x<=s.r[2]&&eu.z>=s.r[1]&&eu.z<=s.r[3]);if(s){a=s.nome;b=s.area+' · '+s.pts}else if(eu.z<0){a='Fundos do prédio';b=''}else if(eu.z<15&&eu.x>0&&eu.x<30){a='Salão';b='254,85 m², pé-direito duplo'}else if(eu.z<15){a='Lateral do prédio';b=''}}if(a+b!=salaAt){salaAt=a+b;$('#sala').textContent=a;$('#salaS').textContent=b}}
const rel=new T.Clock();let parado=false;
function desenha(){R.autoClear=false;R.clear();R.render(cena,cam);if(uni.uRX.value)R.clearDepth();if(cenaI.visible)R.render(cenaI,cam)}
function laco(){if(parado)return;requestAnimationFrame(laco);const dt=Math.min(.06,rel.getDelta());quadro(dt,rel.elapsedTime);desenha();
 acc+=dt;if(++quadros2==50){const m=acc/50;if(m>.03&&pr>.75&&!document.hidden){pr=Math.max(.75,pr*.82);R.setPixelRatio(pr);redim()}quadros2=0;acc=0}}
redim();visivelGrupos();porHora(0);R.compile(cena,cam);
window.PRONTO=true;$('#carga').hidden=true;$('#bts').hidden=false;laco();
window.sede={abreGuia,irPonto,verLocal,eu,marcadores:()=>clicaveis,raioX,liga,solta1,ficha,orb,cam,R,cena,muda,porHora,por3D,rota,TOUR,passeio,quadro,visivelGrupos,ativo,andarM:v=>{andarM=v;visivelGrupos()},pare(){parado=true},foto(){desenha();return cv.toDataURL('image/jpeg',.85)},get modo(){return modo}};
}
