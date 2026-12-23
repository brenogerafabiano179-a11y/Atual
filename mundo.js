// Constrói o prédio a partir das medidas da planta. Uma unidade = 1 metro.
const PLAT=8.6,DG=3.2/19,H=3.2, TOPO=6.1, FORRO=2.7, LAJE=2.95;
const T=THREE, solidos=[[],[]], opacos=[[],[]], moveisAO=[[],[]], janelas=[[],[]], lampadas=[[],[]], pisos=[];
const cena=new T.Scene();
const G={terreo:new T.Group(),teto0:new T.Group(),sup:new T.Group(),teto1:new T.Group(),fora:new T.Group(),alto:new T.Group()};
Object.values(G).forEach(g=>cena.add(g));
const uni={uL:{value:null},uA:{value:null},uAmb:{value:new T.Color(.3,.3,.3)},uLamp:{value:new T.Color(1,1,1)},uDia:{value:new T.Color(1,1,1)},uFora:{value:new T.Color(1,1,1)},uRX:{value:0}};

/* ---------- texturas desenhadas ---------- */
function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/rep,1/rep)}return t}
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
function ruido(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}}
const TX={
 porcelanato:tex(512,512,(g,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=205+rnd()*7;g.fillStyle=`rgb(${v},${v-1},${v-5})`;g.fillRect(i*256,j*256,256,256)}for(let i=0;i<26;i++){g.strokeStyle=`rgba(140,138,130,${.03+rnd()*.05})`;g.lineWidth=1+rnd()*5;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);g.bezierCurveTo(x+rnd()*160-80,y+90,x+rnd()*160-80,y+180,x+rnd()*200-100,y+280);g.stroke()}ruido(g,w,h,5000,.035);g.strokeStyle='#a9a79f';g.lineWidth=1.5;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,h);g.moveTo(0,i*256);g.lineTo(w,i*256);g.stroke()}},1.8),
 madeira:tex(512,512,(g,w,h)=>{for(let j=0;j<8;j++){let x=-rnd()*300;while(x<w){const L=300,v=rnd()*16;g.fillStyle=`rgb(${176+v},${141+v},${103+v})`;g.fillRect(x,j*64,L,64);for(let k=0;k<16;k++){g.strokeStyle=`rgba(96,64,36,${.05+rnd()*.1})`;g.lineWidth=.6+rnd();const y=j*64+rnd()*64;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+90,y+rnd()*8-4,x+200,y+rnd()*8-4,x+L,y);g.stroke()}g.strokeStyle='rgba(70,45,25,.45)';g.lineWidth=1;g.strokeRect(x,j*64,L,64);x+=L}}},1.6),
 carvalho:tex(512,256,(g,w,h)=>{g.fillStyle='#c9a77c';g.fillRect(0,0,w,h);for(let k=0;k<120;k++){g.strokeStyle=`rgba(110,75,40,${.04+rnd()*.09})`;g.lineWidth=.6+rnd()*1.6;const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+rnd()*12-6,340,y+rnd()*12-6,w,y);g.stroke()}},1.4),
 ceramica:tex(256,256,(g,w,h)=>{g.fillStyle='#dfe3e0';g.fillRect(0,0,w,h);ruido(g,w,h,1500,.04);g.strokeStyle='#b5bbb8';g.lineWidth=2;g.strokeRect(0,0,w,h)},.6),
 forro:tex(256,256,(g,w,h)=>{g.fillStyle='#eff0ed';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(90,90,85,${rnd()*.28})`;g.fillRect(rnd()*w,rnd()*h,1.6,1.6)}g.strokeStyle='#cfd2ce';g.lineWidth=5;g.strokeRect(0,0,w,h)},.625),
 grama:tex(256,256,(g,w,h)=>{g.fillStyle='#566238';g.fillRect(0,0,w,h);for(let i=0;i<7000;i++){g.fillStyle=`rgba(${60+rnd()*70},${95+rnd()*70},${45+rnd()*30},.5)`;g.fillRect(rnd()*w,rnd()*h,1.4,3)}},3),
 calcada:tex(256,256,(g,w,h)=>{g.fillStyle='#c3c1ba';g.fillRect(0,0,w,h);ruido(g,w,h,4000,.08);g.strokeStyle='#a19f97';g.lineWidth=2;g.strokeRect(0,0,w,h)},1),
 asfalto:tex(256,256,(g,w,h)=>{g.fillStyle='#4b4e50';g.fillRect(0,0,w,h);ruido(g,w,h,9000,.13)},3),
 chapa:tex(256,64,(g,w,h)=>{for(let x=0;x<w;x++){const u=(x%64)/64,v=u<.1?46:u<.16?82:u<.56?113:u<.62?124:u<.7?88:98;g.fillStyle=`rgb(${v},${v-3},${v-13})`;g.fillRect(x,0,1,h)}},1),
 tijolo:tex(512,512,(g,w,h)=>{g.fillStyle='#6f5a49';g.fillRect(0,0,w,h);const B=512/6,A=512/16;for(let j=0;j<16;j++)for(let i=-1;i<7;i++){const c=[[122,78,52],[104,66,46],[148,102,68],[92,58,42],[134,90,60]][Math.floor(rnd()*5)],k=rnd()*18-9;g.fillStyle=`rgb(${c[0]+k},${c[1]+k},${c[2]+k})`;g.fillRect(i*B+(j%2)*B/2+1.5,j*A+1.5,B-3,A-3)}ruido(g,w,h,9000,.12)},1.3),
 pedraF:tex(1024,1024,(g,w,h)=>{const N=128,gr=[];for(let i=0;i<4;i++){const k=[16,32,64,128][i],a=[];for(let q=0;q<k*k;q++)a.push(rnd());gr.push([k,a])}const at=(k,a,x,y)=>{const X=x*k,Y=y*k,i=Math.floor(X),j=Math.floor(Y),f=X-i,t=Y-j,s=v=>v*v*(3-2*v),p=(u,v)=>a[((v+k)%k)*k+(u+k)%k];return(p(i,j)*(1-s(f))+p(i+1,j)*s(f))*(1-s(t))+(p(i,j+1)*(1-s(f))+p(i+1,j+1)*s(f))*s(t)};
  const im=g.createImageData(w,h),fil=6;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w,v=y/h,n=at(...gr[0],u,v)*.42+at(...gr[1],u,v)*.3+at(...gr[2],u,v)*.18+at(...gr[3],u,v)*.1,c=Math.abs(((v*fil)%1)-.5)*2,z=n-(c>.8?.1:0)-c*.09,gz=z>.445,e=rnd()*26-13+(at(...gr[3],v,u)-.5)*46,q=(y*w+x)*4,b=c>.955?-34:0;const C=gz?[118,121,116]:[118,80,46];im.data[q]=C[0]+e+b;im.data[q+1]=C[1]+e+b;im.data[q+2]=C[2]+e+b;im.data[q+3]=255}g.putImageData(im,0,0)},4.2),
 bloquete:tex(512,512,(g,w,h)=>{g.fillStyle='#55534d';g.fillRect(0,0,w,h);const L=512/6,A=512/7;for(let j=-1;j<8;j++)for(let i=-1;i<7;i++){const x=i*L+(((j%2)+2)%2)*L/2,y=j*A,v=104+((((i+6)%6)*7+((j+7)%7)*13)%22);g.fillStyle=`rgb(${v},${v-2},${v-8})`;g.beginPath();[[.5,-.14],[1,.16],[1,.82],[.5,1.12],[0,.82],[0,.16]].forEach(([a,b],k)=>{const X=x+a*(L-4)+2,Y=y+b*(A-4)+2;k?g.lineTo(X,Y):g.moveTo(X,Y)});g.fill()}ruido(g,w,h,12000,.13)},1.7),
 passeio:tex(256,256,(g,w,h)=>{g.fillStyle='#b8a88f';g.fillRect(0,0,w,h);ruido(g,w,h,6000,.07);for(let i=0;i<40;i++){g.fillStyle='rgba(120,95,70,.05)';g.fillRect(0,rnd()*h,w,1+rnd()*2)}},1.5),
 tecido:tex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=4)for(let j=0;j<h;j+=4){g.fillStyle=`rgba(0,0,0,${((i+j)/4%2)*.1+rnd()*.06})`;g.fillRect(i,j,4,4)}},.25)
};
const VERDE='#00a985',ESC='#14302a';
const logoImg=new Image();const aoLogo=[];logoImg.onload=()=>aoLogo.forEach(f=>f());logoImg.src=LOGO_SRC;
function texLogo(w,h,bg,claro,esc,extra){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const des=()=>{g.clearRect(0,0,w,h);if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}const lw=h*esc*504/389,lh=h*esc,x=(w-lw)/2,y=(h-lh)/2;
  if(logoImg.width){const o=document.createElement('canvas');o.width=504;o.height=389;const k=o.getContext('2d');k.drawImage(logoImg,0,0);if(claro){k.globalCompositeOperation='source-atop';k.fillStyle='#fff';k.fillRect(0,225,504,170)}g.drawImage(o,x,y,lw,lh)}
  extra&&extra(g,w,h);t.needsUpdate=true};aoLogo.push(des);des();return t}
const FONTE='"Space Grotesk",sans-serif';
function tela(i){return tex(512,300,(g,w,h)=>{
 if(i==0){g.fillStyle='#f4f7f6';g.fillRect(0,0,w,h);g.fillStyle=ESC;g.fillRect(0,0,70,h);g.fillStyle=VERDE;g.fillRect(12,14,46,20);for(let k=0;k<7;k++){g.fillStyle='rgba(255,255,255,.3)';g.fillRect(12,56+k*28,40,8)}for(let r=0;r<9;r++){g.fillStyle=r%2?'#fff':'#e7eeec';g.fillRect(86,60+r*25,410,25);g.fillStyle='#9db0aa';[96,200,300,420].forEach(x=>g.fillRect(x,69+r*25,30+rnd()*50,7))}g.fillStyle='#24423b';g.fillRect(86,20,150,14)}
 if(i==1){g.fillStyle='#1b2226';g.fillRect(0,0,w,h);const cs=['#5fd3b5','#8fb8e8','#e2c17a','#c9d2d0','#7d8a8c'];for(let r=0;r<21;r++){let x=30+Math.floor(rnd()*4)*18;g.fillStyle='#4a565a';g.fillRect(8,12+r*13.5,10,5);const n=1+rnd()*4;for(let k=0;k<n;k++){const L=16+rnd()*70;g.fillStyle=cs[Math.floor(rnd()*5)];g.fillRect(x,12+r*13.5,L,5);x+=L+8}}}
 if(i==2){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=VERDE;g.fillRect(0,0,w,26);for(let c=0;c<3;c++){g.fillStyle='#e9f3f0';g.fillRect(14+c*166,40,152,62);g.fillStyle='#5d7a72';g.fillRect(26+c*166,54,60,7);g.fillStyle=ESC;g.fillRect(26+c*166,74,90,14)}for(let k=0;k<14;k++){const b=30+rnd()*120;g.fillStyle=k%3?'#9ad8c8':VERDE;g.fillRect(20+k*34,284-b,22,b)}}
 if(i==3){g.fillStyle='#dfe9e6';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(16,16,170,268);g.fillRect(200,16,296,268);for(let k=0;k<7;k++){g.fillStyle='#b9ccc6';g.beginPath();g.arc(38,40+k*36,10,0,7);g.fill();g.fillRect(56,34+k*36,60+rnd()*50,6);g.fillRect(56,46+k*36,90,4)}for(let k=0;k<6;k++){g.fillStyle=k%2?'#c9efe4':'#e6ecea';const L=110+rnd()*80;g.fillRect(k%2?480-L:214,34+k*40,L,26)}}
})}

/* ---------- materiais: luz interna pré-calculada entra aqui ---------- */
function remendo(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
 s.vertexShader='varying vec3 vMundo;varying vec3 vNm;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec4 wq=vec4(transformed,1.);vec3 nq=objectNormal;
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
 #endif
 vMundo=(modelMatrix*wq).xyz;vNm=normalize(mat3(modelMatrix)*nq);`);
 s.fragmentShader='varying vec3 vMundo;varying vec3 vNm;uniform sampler2D uL,uA;uniform vec3 uAmb,uLamp,uDia,uFora;uniform float uRX;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`#include <opaque_fragment>
 {float l=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.006,.014,.018)+l*vec3(.085,.12,.135),uRX);}`).replace('#include <aomap_fragment>',`
 {vec3 nn=normalize(vNm);vec3 p=vMundo+nn*.22;
 float dentro=step(.05,p.x)*step(p.x,29.95)*step(.05,p.z)*step(p.z,14.95)*step(p.y,6.12);
 vec2 q=(p.xz+vec2(1.))/vec2(32.,17.);vec4 L=texture2D(uL,q)*2.,A=texture2D(uA,q);
 float cima=step(3.12,p.y);float lamp=mix(L.r,L.b,cima),dia=mix(L.g,L.a,cima);float par=mix(A.r,A.b,cima),mov=mix(A.g,A.a,cima);
 float vz=step(5.85,p.z)*step(p.x,22.86);float mc=smoothstep(2.2,4.2,p.y);lamp=mix(lamp,mix(L.r,L.b,mc),vz);dia=mix(dia,mix(L.g,L.a,mc),vz);float h=p.y-cima*3.2*(1.-vz);float vert=1.-abs(nn.y);
 float ao=(1.-.5*par)*(1.-.62*mov*(1.-smoothstep(.0,.75,h)));
 ao*=mix(1.,mix(.74,1.,smoothstep(0.,.45,h))*mix(1.,.8,smoothstep(2.35,2.72,h)*step(h,2.75)*(1.-vz)),vert);
 vec3 luzI=uAmb+uLamp*lamp*(nn.y<-.5?.62:1.)+uDia*dia*(nn.y<-.5?.75:1.);
 vec3 k=mix(uFora*mix(1.,.55,step(nn.y,-.5)),luzI*ao,dentro);
 reflectedLight.indirectDiffuse*=k;reflectedLight.indirectSpecular*=k;}`)};
 m.customProgramCacheKey=()=>'sede';return m}
const mk=(c,r=.8,o={})=>remendo(new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,...o}));
const M={
 parede:mk('#f1f0eb',.92),verde:mk(VERDE,.8),escuro:mk('#23332f',.75),ext:mk('#eeede8',.9),grafite:mk('#39443f',.7),
 porcelanato:mk('#e9e7e1',.28,{map:TX.porcelanato}),madeira:mk('#ffffff',.5,{map:TX.madeira}),ceramica:mk('#ffffff',.4,{map:TX.ceramica}),
 forro:mk('#ffffff',.95,{map:TX.forro}),laje:mk('#d9d8d3',.95),tampo:mk('#ffffff',.55,{map:TX.carvalho}),branco:mk('#f7f7f4',.45),
 perfil:mk('#1d2422',.45,{metalness:.5}),metal:mk('#c3c8c8',.3,{metalness:.85}),preto:mk('#15191a',.5),tecido:mk('#3c4a46',.95,{map:TX.tecido}),tecidoV:mk('#0f8f73',.95,{map:TX.tecido}),
 bege:mk('#cfc4b2',.95,{map:TX.tecido}),caramelo:mk('#a8683c',.6),divisoria:mk('#8fb5a9',.95,{map:TX.tecido}),louca:mk('#ffffff',.18),pedra:mk('#41474a',.35),
 porta:mk('#f1ddc2',.55,{map:TX.carvalho}),arquib:mk('#ffffff',.55,{map:TX.madeira}),grama:mk('#ffffff',1,{map:TX.grama}),calcada:mk('#ffffff',.95,{map:TX.calcada}),asfalto:mk('#ffffff',.95,{map:TX.asfalto}),
 chapa:mk('#ffffff',.55,{map:TX.chapa,metalness:.15}),chapaL:mk('#68655a',.55,{metalness:.15}),portico:mk('#26241f',.62),tijolo:mk('#ffffff',.92,{map:TX.tijolo}),pedraF:mk('#ffffff',.95,{map:TX.pedraF}),bloquete:mk('#ffffff',.95,{map:TX.bloquete}),passeio:mk('#ffffff',.95,{map:TX.passeio}),meioFio:mk('#cfc3ae',.95),amarelo:mk('#d9bd2c',.85),vasoP:mk('#141516',.22),bambu:mk('#b98a45',.8),estipe:mk('#8d8370',.95),palmito:mk('#7fae3c',.6),fo1:mk('#3f7a2c',.85,{side:T.DoubleSide}),fo2:mk('#5f9a3a',.85,{side:T.DoubleSide}),fo3:mk('#96a83a',.8,{side:T.DoubleSide}),
 faixa:mk('#e9e6da',.9),faixaA:mk('#d6a02a',.9),concreto:mk('#a9a59b',.95),barro:mk('#9a6b42',1),verdeP:mk('#0b6b4d',.6),mato:mk('#3c5a2a',1,{flatShading:true}),mato2:mk('#4d6d31',1,{flatShading:true}),telha:mk('#9a5236',.9),zinco:mk('#b9bdbd',.5,{metalness:.3}),carroP:mk('#16181a',.25,{metalness:.4}),carroB:mk('#e7e9ea',.25,{metalness:.3}),vidroC:mk('#1c2529',.12),laranja:mk('#e07a4a',.8,{side:T.DoubleSide}),feltro:mk('#137a4e',.98),tapete:mk('#b9c9c3',1,{map:TX.tecido}),folha:mk('#4c7f3c',.9,{flatShading:true}),folha2:mk('#6a9a48',.9,{flatShading:true}),tronco:mk('#6d5138',.95),terra:mk('#4a3a2c',1),
 vaso:mk('#e6e3dc',.6),luz:new T.MeshBasicMaterial({color:'#ffffff'}),
 vidro:new T.MeshStandardMaterial({color:'#bfe0dc',transparent:true,opacity:.17,roughness:.03,metalness:.1,depthWrite:false,side:T.DoubleSide}),
 vidroF:new T.MeshStandardMaterial({color:'#4f6b78',transparent:true,opacity:.3,roughness:.03,metalness:.2,depthWrite:false,side:T.DoubleSide}),
 guarda:new T.MeshStandardMaterial({color:'#a5d6cb',transparent:true,opacity:.24,roughness:.05,depthWrite:false,side:T.DoubleSide})
};
const semSombra=new Set(['vidro','vidroF','guarda','luz','grama','calcada','asfalto','faixa','tapete','bloquete','passeio','amarelo','faixaA','barro']);

/* ---------- acumulador de geometria: um mesh por material e por grupo ---------- */
const lote={};
function lt(g,m){const k=g+'|'+m;return lote[k]||(lote[k]={g,m,p:[],n:[],u:[]})}
const v3=new T.Vector3(),n3=new T.Matrix3();
const FACES=[[0,1,[1,0,0]],[0,0,[-1,0,0]],[1,1,[0,1,0]],[1,0,[0,-1,0]],[2,1,[0,0,1]],[2,0,[0,0,-1]]];
function cx(g,m,x1,y1,z1,x2,y2,z2,mat){if(m=='ext'&&!mat){const f=[x2>29.99,x1<.01,,,z2>14.99,z1<.01];for(let k=0;k<6;k++)faces(g,f[k]?'chapa':'ext',x1,y1,z1,x2,y2,z2,null,k);return}faces(g,m,x1,y1,z1,x2,y2,z2,mat)}
function faces(g,m,x1,y1,z1,x2,y2,z2,mat,so){const b=lt(g,m),lo=[Math.min(x1,x2),Math.min(y1,y2),Math.min(z1,z2)],hi=[Math.max(x1,x2),Math.max(y1,y2),Math.max(z1,z2)];if(mat)n3.getNormalMatrix(mat);
 for(const [a,s,n] of so==null?FACES:[FACES[so]]){const u=(a+1)%3,w=(a+2)%3,q=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];if(!s)q.reverse();
  for(const [i,j] of q){const p=[0,0,0];p[a]=s?hi[a]:lo[a];p[u]=i?hi[u]:lo[u];p[w]=j?hi[w]:lo[w];
   const uv=a==1?[p[0],p[2]]:a==0?[p[2],p[1]]:[p[0],p[1]];v3.set(...p);if(mat)v3.applyMatrix4(mat);b.p.push(v3.x,v3.y,v3.z);v3.set(...n);if(mat)v3.applyMatrix3(n3).normalize();b.n.push(v3.x,v3.y,v3.z);b.u.push(...uv)}}}
function geo(g,m,ge,mat){const b=lt(g,m),e=ge.index?ge.toNonIndexed():ge;n3.getNormalMatrix(mat);const P=e.attributes.position,N=e.attributes.normal,U=e.attributes.uv;
 for(let i=0;i<P.count;i++){v3.fromBufferAttribute(P,i).applyMatrix4(mat);b.p.push(v3.x,v3.y,v3.z);v3.fromBufferAttribute(N,i).applyMatrix3(n3).normalize();b.n.push(v3.x,v3.y,v3.z);U?b.u.push(U.getX(i),U.getY(i)):b.u.push(0,0)}}
const em=(x,y,z,r=0)=>new T.Matrix4().makeRotationY(r).setPosition(x,y,z);
const cil=(r1,r2,h,s=14)=>new T.CylinderGeometry(r1,r2,h,s);
function almof(w,h,d,r=.05){const s=new T.Shape(),a=w/2-r,b=d/2-r,k=r*.9;s.moveTo(-a,-d/2+k*.1);const R=r;s.absarc(a,-b,R*.6,-Math.PI/2,0);s.absarc(a,b,R*.6,0,Math.PI/2);s.absarc(-a,b,R*.6,Math.PI/2,Math.PI);s.absarc(-a,-b,R*.6,Math.PI,Math.PI*1.5);
 const e=new T.ExtrudeGeometry(s,{depth:h-r*.8,bevelEnabled:true,bevelThickness:r*.4,bevelSize:r*.4,bevelSegments:2,curveSegments:3});e.rotateX(-Math.PI/2);e.translate(0,r*.4,0);return e}
function mover(n,x1,z1,x2,z2,alt=.8,col=true){moveisAO[n].push([x1,z1,x2,z2]);if(col)solidos[n].push([x1,z1,x2,z2,n*H,n*H+alt])}

/* ---------- paredes, vidros, portas ---------- */
const gr=n=>n?'sup':'terreo';
function W(n,x1,z1,x2,z2,o={}){const b=n*H,y0=o.y0??b,y1=o.y1??(n?TOPO:LAJE);cx(gr(n),o.m||'parede',x1,y0,z1,x2,y1,z2);
 if(y0<b+1.2&&!o.livre){solidos[n].push([x1,z1,x2,z2,y0,y1]);if(y1>b+1.6)opacos[n].push([x1,z1,x2,z2])}}
function V(n,x1,z1,x2,z2,o={}){const b=n*H,y0=o.y0??b,y1=o.y1??(b+FORRO),g=o.g||gr(n),hor=x2-x1>z2-z1,L=hor?x2-x1:z2-z1,cz=(z1+z2)/2,cx0=(x1+x2)/2,e=.025,pv=o.passo||1.25;
 if(hor)cx(g,'vidro',x1,y0,cz-.006,x2,y1,cz+.006);else cx(g,'vidro',cx0-.006,y0,z1,cx0+.006,y1,z2);
 const nn=Math.max(1,Math.round(L/pv));for(let i=0;i<=nn;i++){const t=(hor?x1:z1)+Math.min(L-.04,Math.max(0,i*L/nn-.02));hor?cx(g,'perfil',t,y0,cz-e,t+.04,y1,cz+e):cx(g,'perfil',cx0-e,y0,t,cx0+e,y1,t+.04)}
 for(const y of [y0,y1-.05,...(o.trav||[])])hor?cx(g,'perfil',x1,y,cz-e,x2,y+.05,cz+e):cx(g,'perfil',cx0-e,y,z1,cx0+e,y+.05,z2);
 if(y0<b+1.2)solidos[n].push([x1,z1,x2,z2,y0,y1]);
 if(o.acima!==false&&y1<(n?TOPO:LAJE)-.05)cx(g,'parede',x1,y1,z1,x2,n?TOPO:LAJE,z2);
 if(o.jan)janelas[n].push([x1,z1,x2,z2,...o.jan])}
// parede externa com janela: peitoril e verga
function J(n,x1,z1,x2,z2,p,v,jan){const b=n*H;W(n,x1,z1,x2,z2,{y0:b,y1:b+p,livre:true,m:'ext'});solidos[n].push([x1,z1,x2,z2,b,b+v]);V(n,x1,z1,x2,z2,{y0:b+p,y1:b+v,acima:false,passo:1,jan});W(n,x1,z1,x2,z2,{y0:b+v,y1:n?TOPO:H,livre:true,m:'ext'})}
function vao(n,x1,z1,x2,z2,o={}){cx(gr(n),o.m||'parede',x1,n*H+(o.h||2.12),z1,x2,o.y1??(n?TOPO:LAJE),z2)}
function P2(n,x,z,dx,dz,o={}){const b=n*H,L=.8,y=b+2.1;const m=em(x,b,z,Math.atan2(-dz,dx));cx(gr(n),o.m||'porta',0,.01,-.02,L,2.1,.02,m);cx(gr(n),'metal',L-.14,1,-.06,L-.04,1.03,.06,m)}

const FR=[0,-1],FU=[0,1];
// ---- TÉRREO: externas
const EX={y1:H,m:'ext'};
[[0,.85],[3,3.95],[4.95,5.75],[6.55,7.45],[9.85,11],[14,15.2],[18.4,25.05],[27.85,30]].forEach(a=>W(0,a[0],0,a[1],.15,EX));
J(0,.85,0,3,.15,1.6,2.3,FU);J(0,3.95,0,4.95,.15,1.6,2.3,FU);J(0,5.75,0,6.55,.15,1.3,2.3,FU);J(0,7.45,0,9.85,.15,1,2.3,FU);J(0,15.2,0,18.4,.15,.9,2.3,FU);J(0,25.05,0,27.85,.15,.9,2.3,FU);
vao(0,11,0,14,.15,{h:2.4,y1:H,m:'ext'});V(0,11,.02,12.5,.09,{y1:2.4,acima:false,passo:1.5});V(0,11,.1,12.45,.16,{y1:2.4,acima:false,passo:1.5});janelas[0].push([11,0,14,.15,0,1]);
W(0,0,.15,.15,4.05,EX);J(0,0,4.05,.15,6.15,1.6,2.3,[1,0]);W(0,0,6.15,.15,14.85,EX);W(0,29.85,.15,30,14.85,EX);
W(0,0,14.85,6.45,15,EX);W(0,9.35,14.85,14.35,15,EX);for(const a of [[20.85,22.5],[25.85,26.2],[27,29.35]])W(0,a[0],14.85,a[1],15,{y1:H});W(0,29.35,14.85,30,15,EX);
vao(0,6.45,14.85,9.35,15,{h:3.1,y1:H,m:'ext'});vao(0,26.2,14.85,27,15,{y1:H});
for(const [a,b] of [[14.35,20.85],[22.5,25.85]]){cx('terreo','parede',a,0,14.85,b,.69,15);solidos[0].push([a,14.85,b,15.05,0,H]);janelas[0].push([a,14.85,b,15,0,-1])}janelas[0].push([6.45,14.85,9.35,15,0,-1]);
// pilares dos fundos (atravessam os 2 andares)
[[0,.4],[4.95,5.35],[9.85,10.3],[14.8,15.2],[19.7,20.15],[24.65,25.1],[29.6,30]].forEach(a=>{W(0,a[0],-.03,a[1],.22,{y1:H,m:'grafite'});W(1,a[0],-.03,a[1],.22,{m:'grafite'})});
W(0,22.7,5.4,23.1,5.8,{m:'grafite'});
// ---- TÉRREO: internas
W(0,3.7,.15,3.85,2.45);W(0,3.7,3.25,3.85,3.6);W(0,3.7,4.4,3.85,6.7);vao(0,3.7,2.45,3.85,3.25);vao(0,3.7,3.6,3.85,4.4);
W(0,.15,3.35,3.7,3.5);W(0,3.85,2.2,4.45,2.35);W(0,5.25,2.2,5.35,2.35);vao(0,4.45,2.2,5.25,2.35);
W(0,5.35,.15,5.5,5.5);W(0,5.5,2.2,6.95,2.35);W(0,6.8,.15,6.95,1.3);W(0,6.8,2.1,6.95,2.2);vao(0,6.8,1.3,6.95,2.1);
W(0,5.5,4.15,5.6,4.3);W(0,6.4,4.15,14.95,4.3);vao(0,5.6,4.15,6.4,4.3);W(0,14.8,.15,14.95,4.15);
W(0,18.9,.15,19.05,4.3);W(0,21.05,.15,21.2,4.3);W(0,25.6,4.15,29.85,4.3,{m:'parede'});
[[14.95,15.05],[20.95,21.05],[21.2,21.3]].forEach(a=>W(0,a[0],4.15,a[1],4.3,{m:'perfil'}));
vao(0,15.05,4.15,15.85,4.3);vao(0,20.15,4.15,20.95,4.3);vao(0,21.3,4.15,22.1,4.3);
V(0,15.85,4.15,18.9,4.3);V(0,19.05,4.15,20.15,4.3);V(0,22.1,4.15,25.6,4.3);
W(0,.15,6.7,5.4,6.85,{y1:2.34});W(0,6.2,6.7,6.45,6.85,{y1:2.34});for(let i=8;i<=13;i++){const b=10.65-i*.27;W(0,6.3,b-.27,6.45,b,{y1:(i+1)*DG-.05})}vao(0,5.4,6.7,6.2,6.85,{h:2.05,y1:2.34});solidos[0].push([.15,8.2,6.3,8.4,0,.61]);
W(0,25.9,5.55,26.71,5.7);for(let i=12;i<=18;i++){const b=28.6-(i-12)*.27;W(0,b-.27,5.55,b,5.7,{y1:i*DG-.05})}W(0,28.6,5.55,29.85,5.7,{y1:11*DG-.25});solidos[0].push([28.4,5.7,28.6,6.8,0,.61]);W(0,25.9,5.55,26.05,5.9);W(0,25.9,6.7,26.05,6.8);vao(0,25.9,5.9,26.05,6.7,{h:2.05});P2(0,26.05,6.68,1,0);
W(0,24.7,6.8,29.85,6.95,{y1:H});
V(0,24.7,8.95,27.55,9.1);W(0,27.55,8.95,29.85,9.1);W(0,25.95,12.6,29.85,12.75);W(0,25.95,12.75,26.1,12.85);W(0,25.95,13.65,26.03,14.45);W(0,25.95,14.45,26.1,14.85);vao(0,25.95,12.85,26.1,13.65);cx('terreo','porta',26.045,.01,13.26,26.085,2.1,14.06);
P2(0,3.7,3.25,-1,0);P2(0,3.7,3.6,-1,0);P2(0,5.25,2.35,0,1);P2(0,6.8,2.1,-1,0);P2(0,5.6,4.15,0,-1);P2(0,15.07,4.15,0,-1);P2(0,20.93,4.15,0,-1);P2(0,21.33,4.15,0,-1);P2(0,26.25,14.85,0,-1,{m:'grafite'});
// ---- 2º ANDAR
W(1,0,0,6.15,.15,{m:'ext'});W(1,27.85,0,30,.15,{m:'ext'});V(1,6.15,0,27.85,.15,{y0:H,y1:TOPO,acima:false,passo:1.2,trav:[H+.95],jan:[0,1]});
W(1,0,.15,.15,4.3,{m:'ext'});V(1,0,4.3,.15,7.25,{y0:H,y1:TOPO,acima:false,passo:1,trav:[H+.95],jan:[1,0]});W(1,0,7.25,.15,14.85,{m:'ext'});V(1,-.07,2.18,-.03,7.24,{y0:H,y1:TOPO,acima:false,passo:1});
W(1,0,14.85,14.35,15,{m:'ext'});W(1,29.35,14.85,30,15,{m:'ext'});W(1,22.9,14.85,24.55,15);
for(const [a,b] of [[14.35,22.9],[24.55,29.35]]){solidos[1].push([a,14.85,b,15.05,H,TOPO]);janelas[1].push([a,14.85,b,15,0,-1])}
W(1,29.85,.15,30,7.05,{m:'ext'});W(1,29.85,9.35,30,9.7,{m:'ext'});W(1,29.85,12,30,12.35,{m:'ext'});W(1,29.85,14.7,30,14.85,{m:'ext'});
[[7.05,9.35],[9.7,12],[12.35,14.7]].forEach(a=>V(1,29.85,a[0],30,a[1],{y0:H,y1:TOPO,acima:false,passo:1.15,trav:[H+.95],jan:[-1,0]}));
V(1,.15,4.15,7.9,4.3);V(1,8.95,4.15,10.55,4.3);V(1,12.5,4.15,14.15,4.3);V(1,15.15,4.15,19.2,4.3);V(1,20.25,4.15,26.6,4.3);
[[8.7,8.8],[11.35,11.7],[14.15,14.35],[19.35,19.45]].forEach(a=>W(1,a[0],4.15,a[1],4.3,{m:'perfil'}));
[[7.9,8.7],[10.55,11.35],[11.7,12.5],[14.35,15.15],[19.45,20.25]].forEach(a=>vao(1,a[0],4.15,a[1],4.3));
W(1,8.8,.15,8.95,4.3);V(1,11.45,.15,11.6,4.15);V(1,14.1,.15,14.25,4.15);W(1,19.2,.15,19.35,4.3);W(1,26.6,4.15,29.85,4.3);
W(1,25.55,6.8,29.85,6.95);V(1,25.55,6.95,25.7,8.55);vao(1,25.55,8.55,25.7,9.35);W(1,25.55,9.35,25.7,9.7,{m:'perfil'});vao(1,25.55,9.7,25.7,10.5);V(1,25.55,10.5,25.7,12.05);
V(1,25.7,9.45,29.85,9.6);V(1,25.45,12.05,29.85,12.2);W(1,24.4,12.05,24.55,14.85);vao(1,24.55,12.05,25.45,12.2);
W(1,22.9,12.9,23.05,14.85);W(1,23.9,12.9,24.4,13.05);vao(1,23.05,12.9,23.9,13.05);
P2(1,8.7,4.15,0,-1);P2(1,11.33,4.15,0,-1);P2(1,11.73,4.15,0,-1);P2(1,14.38,4.15,0,-1);P2(1,19.47,4.15,0,-1);P2(1,25.7,9.33,1,0);P2(1,25.7,9.72,1,0);P2(1,24.62,12.2,0,1);P2(1,23.08,13.05,0,1);

/* ---------- pisos, lajes, forros ---------- */
function piso(n,m,x1,z1,x2,z2){const y=n*H;cx(gr(n),m,x1,y-.03,z1,x2,y,z2)}
cx('terreo','laje',0,-.25,0,30,-.03,15);
piso(0,'porcelanato',0,4.15,30,15);piso(0,'porcelanato',6.8,0,30,4.15);piso(0,'ceramica',0,0,6.8,4.15);piso(0,'ceramica',0,4.15,3.7,6.7);
pisos.push([-40,-30,70,60,0]);
const LJ=[[0,0,30,4.3],[0,4.3,26.71,5.8],[22.9,5.8,26.71,6.8],[22.9,6.8,30,15]];
LJ.forEach(r=>{pisos.push([...r,H]);cx('teto0','laje',r[0]+.001,LAJE,r[1]+.001,r[2]-.001,H-.03,r[3]-.001);cx('teto0','forro',r[0]+.15,FORRO,r[1]+.02,r[2]-.02,FORRO+.03,r[3]-.02);cx('sup','madeira',r[0]+.01,H-.03,r[1]+.01,r[2]-.01,H,r[3]-.01)});
cx('teto0','forro',.15,FORRO,5.8,5.35,FORRO+.03,6.7);
// testeira do mezanino
cx('teto0','parede',6.4,FORRO,5.78,22.95,H,5.82);cx('teto0','parede',22.88,FORRO,5.8,22.92,H,14.85);cx('teto0','verde',6.4,H-.1,5.82,22.88,H-.02,5.835);
cx('teto0','parede',5.15,FORRO,5.74,6.4,H-.02,5.79);cx('teto0','parede',26.67,FORRO,4.3,26.71,H,6.8);
// cobertura
cx('teto1','laje',.02,TOPO,.02,29.98,TOPO+.2,14.98);
[[.15,.15,29.85,4.15],[.15,4.3,29.85,5.8],[22.92,5.8,29.85,14.85]].forEach(r=>cx('teto1','forro',r[0],TOPO-.2,r[1],r[2],TOPO-.17,r[3]));
cx('teto1','parede',.15,TOPO-.2,5.78,22.9,TOPO,5.82);cx('teto1','parede',22.88,TOPO-.2,5.8,22.92,TOPO,14.85);
[[0,0,30,.15],[0,14.85,30,15],[0,.15,.15,14.85],[29.85,.15,30,14.85]].forEach(r=>cx('teto1','ext',r[0],TOPO,r[1],r[2],PLAT,r[3]));
[[-.04,-.04,30.04,.2],[-.04,14.8,30.04,15.04],[-.04,.2,.2,14.8],[29.8,.2,30.04,14.8]].forEach(r=>cx('teto1','chapaL',r[0],PLAT,r[1],r[2],PLAT+.05,r[3]));
/* ---------- escadas e arquibancada ---------- */
for(let i=1;i<=18;i++){const z2=10.65-(i-1)*.27,z1=z2-.27,y=i*DG;cx('terreo','arquib',5.15,y-.05,z1-.02,6.35,y,z2);cx('terreo','parede',5.15,Math.max(0,y-.24),z1,6.35,y-.05,z2-.01);pisos.push([5.15,z1,6.4,z2,y])}
for(let k=1;k<=6;k++){const z2=10.65-(k-1)*.81,z1=z2-.81,y=k*3*DG;cx('terreo','arquib',.15,y-.05,z1-.02,5.15,y,z2+.02);cx('terreo','branco',.15,Math.max(0,y-.62),z1,5.15,y-.05,z2);pisos.push([.15,z1,5.15,z2,y]);
 cx('terreo','luz',.15,y-.075,z2+.002,5.15,y-.055,z2+.012);}
for(let i=0;i<9;i++){const z2=10.65-i*.27;cx('terreo','parede',6.35,0,z2-.27,6.45,Math.max(.02,i*DG),z2)}
solidos[0].push([6.33,5.8,6.45,10.7,0,4.3]);
// guarda-corpo inclinado
for(let i=0;i<18;i++){const z2=10.65-i*.27,y=(i+1)*DG;cx('terreo','guarda',6.385,y-.02,z2-.27,6.4,y+.95+DG*.5,z2)}
{const L=Math.hypot(4.86,3.2),m=new T.Matrix4().makeRotationX(Math.atan2(3.2,4.86)).setPosition(6.39,(DG+H)/2+.98,8.22);cx('terreo','perfil',-.02,-.02,-L/2,.02,.02,L/2,m)}
for(let i=1;i<=10;i++){const x1=25.9+(i-1)*.27,y=i*DG;cx('terreo','arquib',x1,y-.05,4.3,x1+.29,y,5.55);cx('terreo','parede',x1,Math.max(0,y-.24),4.3,x1+.27,y-.05,5.55);pisos.push([x1,4.3,x1+.27,5.55,y])}
const PY=11*DG;cx('terreo','arquib',28.6,PY-.05,4.3,29.85,PY,6.8);cx('terreo','parede',28.6,PY-.25,4.3,29.85,PY-.05,6.8);pisos.push([28.6,4.3,29.85,6.8,PY]);
for(let i=12;i<=18;i++){const x2=28.6-(i-12)*.27,y=i*DG;cx('terreo','arquib',x2-.29,y-.05,5.65,x2,y,6.8);cx('terreo','parede',x2-.27,y-.24,5.65,x2,y-.05,6.8);pisos.push([x2-.27,5.65,x2,6.8,y])}
solidos[0].push([26.6,5.53,28.65,5.67,1,4.2]);
function guarda(n,x1,z1,x2,z2){const b=n*H;cx(gr(n),'guarda',x1,b+.04,z1,x2,b+1.05,z2);const e=.02;cx(gr(n),'perfil',x1-(x2-x1<.1?e:0),b+1.05,z1-(z2-z1<.1?e:0),x2+(x2-x1<.1?e:0),b+1.09,z2+(z2-z1<.1?e:0));solidos[n].push([x1,z1,x2,z2,b,b+1.1])}
guarda(1,.15,5.72,5.15,5.74);guarda(1,6.38,5.72,22.93,5.74);guarda(1,22.93,5.72,22.95,12.9);guarda(1,26.66,4.3,26.68,5.62);
{const L=Math.hypot(2.7,10*DG),b=(z,c,y)=>cx('terreo','perfil',-L/2,-.02,-.02,L/2,.02,.02,new T.Matrix4().makeRotationZ(c).setPosition(27.25,y,z));b(5.5,Math.atan2(10*DG,2.7),5.5*DG+.92)}{const L=Math.hypot(1.89,7*DG);cx('terreo','perfil',-L/2,-.02,-.02,L/2,.02,.02,new T.Matrix4().makeRotationZ(-Math.atan2(7*DG,1.89)).setPosition(27.655,15*DG+1.02,5.64))}for(let i=12;i<=18;i++){const x2=28.6-(i-12)*.27,y=i*DG;cx('terreo','guarda',x2-.27,y,5.63,x2,y+1,5.645)}

/* ---------- móveis ---------- */
const cadeiras=[],banquetas=[],monitores=[[],[],[],[]],teclados=[];
function cad(n,x,z,r){cadeiras.push([x,n*H,z,r,n]);moveisAO[n].push([x-.24,z-.24,x+.24,z+.24])}
// posto: pessoa olha para (dx,dz)
function posto(n,x,z,dx,dz,o={}){const r=Math.atan2(-dx,-dz),y=n*H+.75,um=o.um;const L=[-1,1];(um?[0]:L).forEach(s=>{const w=s*.29,px=x+dx*.16+Math.cos(r)*w,pz=z+dz*.16-Math.sin(r)*w;monitores[Math.floor(rnd()*4)].push([px,y,pz,r-s*.16,n])});teclados.push([x-dx*.13,y,z-dz*.13,r,n])}
function mesa(n,x1,z1,x2,z2,m='tampo',pe=true){const g=gr(n),b=n*H;cx(g,m,x1,b+.72,z1,x2,b+.75,z2);if(pe)for(const x of [x1+.05,x2-.09])for(const z of [z1+.05,z2-.09])cx(g,'perfil',x,b,z,x+.04,b+.72,z+.04);mover(n,x1,z1,x2,z2)}
function bancada(n,x1,z1,x2,z2,k,vert){const g=gr(n),b=n*H;mesa(n,x1,z1,x2,z2);const cz=(z1+z2)/2,mx=(x1+x2)/2;
 if(!vert){cx(g,'divisoria',x1+.06,b+.75,cz-.015,x2-.06,b+1.13,cz+.015);const p=(x2-x1)/k;for(let i=0;i<k;i++){const x=x1+p*(i+.5);if(i)cx(g,'perfil',x1+p*i-.002,b+.7501,z1,x1+p*i+.002,b+.7505,z2);posto(n,x,cz-.33,0,1);posto(n,x,cz+.33,0,-1);cad(n,x1+p*i+.535,z1-.25,Math.PI);cad(n,x1+p*i+.585,z2+.27,0)}cx(g,'perfil',mx-.2,b,cz-.03,mx+.2,b+.72,cz+.03)}
 else{cx(g,'divisoria',mx-.015,b+.75,z1+.06,mx+.015,b+1.13,z2-.06);const p=(z2-z1)/k;for(let i=0;i<k;i++){const z=z1+p*(i+.5);posto(n,mx-.33,z,1,0);posto(n,mx+.33,z,-1,0);cad(n,x1-.25,z1+p*i+.58,-Math.PI/2);cad(n,x2+.28,z1+p*i+.53,Math.PI/2)}}}
const MX=[13.8,19.8];[[6.35,7.75],[9.15,10.55],[11.95,13.35]].forEach(z=>bancada(0,MX[0],z[0],MX[1],z[1],5));
bancada(0,20.8,11.95,23.2,13.35,2);bancada(0,24.7,10.15,27.1,11.55,2);bancada(0,23.85,1.45,29.85,2.85,5);
for(const d of [0,2.8]){mesa(0,21.5,5.95+d,23.2,6.65+d);mesa(0,21.5,6.65+d,22.2,7.65+d);posto(0,21.95,7.15+d,-1,0,{um:1});cad(0,22.55,7.18+d,Math.PI/2);cad(0,21.2,6.43+d,-Math.PI/2);cad(0,21.2,7.23+d,-Math.PI/2)}
mesa(0,21.2,1.15,22.9,1.85);mesa(0,21.2,.15,21.9,1.15);posto(0,22.44,1.4,0,1,{um:1});cad(0,22.44,.8,Math.PI);cad(0,21.68,2.15,0);cad(0,22.48,2.15,0);
mesa(0,16.4,1.75,18.9,2.75);for(const x of [16.77,17.67,18.57]){cad(0,x,1.47,Math.PI);cad(0,x,3.03,0)}
mesa(0,19.05,2.15,19.75,4.12);posto(0,19.35,2.7,-1,0);cad(0,20.05,2.71,Math.PI/2);posto(0,19.35,3.65,-1,0,{um:1});
mesa(0,28.15,10.9,28.85,12.58);mesa(0,28.85,12.1,29.85,12.58);posto(0,28.6,11.4,-1,0,{um:1});cad(0,29.25,11.37,Math.PI/2);
mesa(0,27.45,12.77,28.15,13.95);posto(0,27.95,13.4,-1,0,{um:1});cad(0,28.42,13.43,Math.PI/2);cad(0,27.2,13.22,-Math.PI/2);cad(0,27.17,13.75,-1.42);
// Atendimento
cx('terreo','tampo',24.9,.72,6.95,29.85,.75,7.65);mover(0,24.85,6.95,29.85,7.7,1.3);for(const x of [24.85,26.1,27.35,28.6])cx('terreo','divisoria',x,0,6.95,x+.05,1.35,7.75);
for(const x of [25.5,26.75,28,29.25]){posto(0,x,7.35,0,-1);cad(0,x-.02,8,0)}
// armários
function arm(n,x1,z1,x2,z2,h,m='branco'){const b=n*H,g=gr(n);cx(g,m,x1,b+.06,z1,x2,b+h,z2);cx(g,'preto',x1+.03,b,z1+.03,x2-.03,b+.06,z2-.03);mover(n,x1,z1,x2,z2,h);const hor=x2-x1>z2-z1,L=hor?x2-x1:z2-z1,k=Math.max(1,Math.round(L/.45));for(let i=1;i<k;i++){const t=i*L/k;hor?cx(g,'preto',x1+t-.003,b+.08,z1-.002,x1+t+.003,b+h-.02,z2+.002):cx(g,'preto',x1-.002,b+.08,z1+t-.003,x2+.002,b+h-.02,z1+t+.003)}}
arm(0,29.35,12.77,29.83,14.83,2.1);
// escaninhos com chave
arm(0,11.12,6.73,11.6,10.23,1.45,'escuro');for(let j=0;j<9;j++)for(let i=0;i<4;i++){const z=6.765+j*.384,y=.1+i*.335;cx('terreo',(i*3+j*5)%7==0?'verde':'branco',11.6,y,z,11.625,y+.32,z+.36);cx('terreo','metal',11.625,y+.15,z+.3,11.635,y+.19,z+.325)}
// sofá em U (medidas da planta: encosto de 15 cm)
cx('terreo','bege',7.58,.08,6.73,11.07,.78,6.88);cx('terreo','bege',10.92,.08,6.73,11.07,.78,10.23);cx('terreo','bege',7.58,.08,6.73,7.73,.6,7.83);cx('terreo','bege',9.97,.08,10.08,11.07,.6,10.23);
for(let i=0;i<3;i++)geo('terreo','bege',almof(1.05,.38,.93,.09),em(8.27+i*1.07,.06,7.36));for(let i=0;i<2;i++)geo('terreo','bege',almof(.93,.38,1.1,.09),em(10.44,.06,8.39+i*1.13));
moveisAO[0].push([7.6,6.75,11.05,7.85],[9.97,7.85,11.05,10.2]);solidos[0].push([7.6,6.75,11.05,7.8,0,.8],[9.97,7.8,11.05,10.2,0,.8]);
geo('terreo','tapete',cil(1.99,1.99,.012,64),em(8.84,.006,8.96));
function polt(x,z,r,m){const M4=em(x,0,z,r).scale(new T.Vector3(1.1,1.05,1.02));const P=(a,b,c,d,e,f,g)=>geo('terreo',m,almof(a,b,c,.1),M4.clone().multiply(em(d,e,f,g||0)));P(.62,.34,.66,0,.1,-.03);P(.18,.5,.8,-.4,.08,0);P(.18,.5,.8,.4,.08,0);const e=M4.clone().multiply(new T.Matrix4().makeRotationX(Math.PI/2-.15).setPosition(0,.62,.28));geo('terreo',m,almof(.7,.18,.72,.09),e);mover(0,x-.45,z-.45,x+.45,z+.45,.7)}
polt(8.72,10.95,-.1,'caramelo');polt(1.1,13.72,-.6,'bege');polt(2.75,13.85,.05,'bege');polt(4.47,13.98,-.05,'bege');polt(5.63,13.25,.55,'bege');
// sinuca
cx('terreo','caramelo',9.95,.62,12.6,12.3,.84,13.9);cx('terreo','feltro',10.07,.78,12.72,12.18,.842,13.78);for(const x of [10.05,12.06])for(const z of [12.7,13.66])cx('terreo','caramelo',x,0,z,x+.14,.62,z+.14);mover(0,9.95,12.6,12.3,13.9,.85);
{const cs=['#e0a91a','#1f4fb0','#c8281e','#5a2d82','#e07a1a','#1b7d46','#7a1f1f','#151515','#e0a91a','#1f4fb0'];let k=0;const bola=(x,z,c,i)=>{M['b'+i]=mk(c,.15);geo('terreo','b'+i,new T.SphereGeometry(.033,14,10),em(x,.875,z))};for(let a=0;a<4;a++)for(let b=0;b<=a;b++)bola(11.89+a*.075,13.25+(b-a/2)*.085,cs[k],k++);bola(10.42,13.25,'#ffffff',10)}
{const m=new T.Matrix4().makeRotationZ(Math.PI/2).premultiply(new T.Matrix4().makeRotationY(-.673)).setPosition(11.145,.87,13.255);geo('terreo','tampo',cil(.006,.013,1.01,8),m)}
// espera da Migração
for(const x of [25.07,25.62])cad(0,x,14.5,0);
// Refeitório
[[7.95,.17],[9.85,.17],[7.95,2.95],[9.85,2.95],[11.75,2.95]].forEach(([x,z])=>{mesa(0,x,z,x+.7,z+1.18,'branco');for(const k of [.3,.87])for(const [X,q] of [[x-.29,-1],[x+1,1]]){banquetas.push([X,0,z+k,q*Math.PI/2,0]);moveisAO[0].push([X-.2,z+k-.2,X+.2,z+k+.2])}});
arm(0,14.2,.17,14.78,3.33,.86);cx('terreo','pedra',14.17,.86,.17,14.8,.9,3.36);cx('terreo','preto',14.25,.9,.85,14.72,.912,1.32);for(const a of [[14.37,.97],[14.6,.97],[14.37,1.2],[14.6,1.2]])geo('terreo','metal',new T.TorusGeometry(.07,.01,6,18),new T.Matrix4().makeRotationX(Math.PI/2).setPosition(a[0],.92,a[1]));
cx('terreo','metal',14.32,.895,2.32,14.68,.903,2.82);geo('terreo','metal',cil(.015,.015,.28,10),em(14.72,1.03,2.57));cx('terreo','preto',14.4,.9,1.65,14.75,1.18,2.1);
arm(0,14.1,3.42,14.78,4.1,1.8,'metal');
// banheiros
function vasoS(n,x,z,r){const y=n*H,m=em(x,y,z,r),g=gr(n);cx(g,'louca',-.18,.36,-.36,.18,.76,-.2,m);geo(g,'louca',new T.CylinderGeometry(.19,.13,.4,20).scale(1,1,1.45),m.clone().multiply(em(0,.2,.05)));geo(g,'louca',new T.TorusGeometry(.15,.045,8,22),m.clone().multiply(new T.Matrix4().makeRotationX(Math.PI/2).scale(new T.Vector3(1,1.4,1)).setPosition(0,.41,.05)));mover(n,x-.25,z-.25,x+.25,z+.25,.7)}
[.65,1.7,2.85,4,5.15,6.2].forEach(z=>vasoS(0,.55,z,Math.PI/2));vasoS(0,4.2,.55,Math.PI/2);vasoS(1,24.05,14.45,-Math.PI/2);
[1.17,2.26,4.57,5.67].forEach(z=>{cx('terreo','branco',.15,.12,z-.015,1.17,2,z+.015);solidos[0].push([.15,z-.03,1.17,z+.03,0,2])});
[[.78,1.57],[2.16,2.37],[2.86,3.35],[3.5,3.88],[4.48,4.69],[5.27,6.08]].forEach(a=>{cx('terreo','branco',1.155,.12,a[0],1.185,2,a[1]);solidos[0].push([1.155,a[0],1.185,a[1],0,2])});
[.19,2.16,2.37,4.48,4.69,6.67].forEach(z=>cx('terreo','branco',1.17,.12,z-.015,1.78,2,z+.015));
function lav(n,x1,z1,x2,z2,c){const b=n*H,g=gr(n);cx(g,'pedra',x1,b+.8,z1,x2,b+.86,z2);c.forEach(([x,z])=>{geo(g,'louca',cil(.19,.13,.1,24),em(x,b+.9,z));geo(g,'metal',cil(.012,.012,.2,8),em(x+(x2>x?.21:-.21),b+.96,z))});mover(n,x1,z1,x2,z2,.9)}
lav(0,3.2,.15,3.7,2.35,[[3.43,.85],[3.43,1.65]]);lav(0,3.2,4.5,3.7,6.7,[[3.43,5.2],[3.43,6]]);lav(0,3.85,1.75,4.25,2.18,[[4.03,1.97]]);lav(1,24,13.07,24.4,14,[[24.2,13.4]]);
cx('terreo','metal',3.68,1.05,.4,3.695,1.95,2.2);cx('terreo','metal',3.68,1.05,4.7,3.695,1.95,6.5);cx('terreo','pedra',5.5,.8,.15,6.8,.84,.75);cx('terreo','branco',5.5,.5,.15,5.53,.8,.75);cx('terreo','louca',5.85,.45,.2,6.45,.86,.7);cx('terreo','vaso',5.9,.861,.25,6.4,.863,.65);mover(0,5.5,.15,6.8,.75,.85);
// 2º andar
{const g='sup';mesa(1,.17,1.45,7.35,2.85);for(let i=1;i<6;i++)cx(g,'perfil',.15+i*1.2-.002,H+.7501,1.45,.15+i*1.2+.002,H+.7505,2.85);for(let i=0;i<6;i++){cad(1,.69+i*1.2,1.2,Math.PI);cad(1,.73+i*1.2,3.1,0)}}
arm(1,8.4,.17,8.78,2.83,1.6);
mesa(1,8.97,1.25,9.45,2.65);mesa(1,9.45,1.95,10.65,2.65);posto(1,10,2.2,0,1,{um:1});cad(1,10.09,1.68,Math.PI);cad(1,10.09,2.9,0);arm(1,8.97,.2,10.15,.65,1.1);
mesa(1,13.6,1.25,14.08,2.65);mesa(1,12.4,1.95,13.6,2.65);posto(1,13,2.2,0,1,{um:1});cad(1,13,1.68,Math.PI);cad(1,13,2.9,0);arm(1,12.9,.2,14.08,.65,1.1);
function eleL(x){mesa(1,x,1.15,x+1.7,1.85);mesa(1,x,.22,x+.7,1.15);posto(1,x+1.15,1.4,0,1,{um:1});cad(1,x+1.22,.79,Math.PI);cad(1,x+.47,2.12,0);cad(1,x+1.27,2.12,0)}eleL(14.27);eleL(19.37);
bancada(1,16.8,1.15,19.2,2.55,2);[22.25,24.95,27.65].forEach(x=>bancada(1,x,.15,x+1.4,2.55,2,true));
arm(1,26.6,3.55,29.83,4.13,.8);
[[7,9.45,0],[10.35,12.05,1],[13.15,14.85,1]].forEach(([a,b,inv],i)=>{const z0=i==0?6.97:i==1?10.4:13.15,z1=i==0?8.65:i==1?12.03:14.8;mesa(1,28.05,z0,28.75,z1,'tampo');i==0?mesa(1,28.75,6.97,29.83,7.65):mesa(1,28.75,z1-.63,29.83,z1);const cz=i==0?8.17:i==1?10.86:13.61;posto(1,28.5,cz,-1,0,{um:1});cad(1,29.22,cz,Math.PI/2);cad(1,27.77,i==0?7.56:i==1?10.66:13.41,-Math.PI/2);cad(1,27.77,i==0?8.36:i==1?11.46:14.21,-Math.PI/2)});
arm(1,25.72,6.97,26.15,8.35,1.2);arm(1,25.72,10.7,26.15,12.03,1.2);arm(1,24.57,14.35,26.15,14.83,.8);arm(1,25.1,6.97,25.53,8.35,.85);
// estar das diretorias
cx('sup','bege',23.04,H+.1,7.08,23.18,H+.8,8.38);for(let i=0;i<2;i++)geo('sup','bege',almof(.53,.36,.54,.08),em(23.44,H+.08,7.46+i*.54));cx('sup','bege',23.04,H+.1,7.08,23.71,H+.6,7.18);cx('sup','bege',23.04,H+.1,8.28,23.71,H+.6,8.38);mover(1,23.04,7.08,23.71,8.38,.7);
for(const z of [6.75,8.7]){geo('sup','tampo',cil(.25,.25,.03,28),em(23.4,H+.5,z));geo('sup','perfil',cil(.02,.14,.48,12),em(23.4,H+.25,z));mover(1,23.15,z-.22,23.65,z+.22,.5)}

/* TVs, impressoras, ares, racks */
const HP=Math.PI/2;
const quadros=[];// planos com textura própria
function plano(g,w,h,t,x,y,z,r,emis){const m=emis?new T.MeshBasicMaterial({map:t,toneMapped:false}):mk('#fff',.7,{map:t,transparent:true});const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=r;G[g].add(q);if(emis)quadros.push(q);return q}
const txTV=texLogo(512,288,'#0e2620',true,.55);
function tv(n,x,z,r){const m=em(x,n*H+1.6,z,r);cx(gr(n),'preto',-.56,-.32,-.01,.56,.32,.035,m);const s=Math.sin(r),c=Math.cos(r);plano(gr(n),1.08,.6,txTV,x+s*.037,n*H+1.6,z+c*.037,r,true)}
tv(0,18.88,1.5,-HP);tv(0,19.07,2.5,HP);tv(0,29.83,1.2,-HP);tv(0,10.2,4.13,Math.PI);tv(0,27.35,6.97,0);tv(0,29.82,9.98,-HP);tv(1,.175,1.28,HP);tv(1,19.18,1.1,-HP);tv(1,19.37,2.3,HP);
function imp(n,x,z,r,y=0){const g=gr(n),m=em(x,n*H+y,z,r);if(!y){cx(g,'branco',-.27,0,-.25,.27,.55,.25,m);mover(n,x-.28,z-.28,x+.28,z+.28,1)}const b=y?0:.55;cx(g,'vaso',-.25,b,-.23,.25,b+.3,.23,m);cx(g,'preto',-.2,b+.1,.23,.2,b+.13,.3,m);cx(g,'preto',-.25,b+.3,-.2,.25,b+.38,.15,m);cx(g,'verde',.1,b+.24,.231,.2,b+.27,.235,m)}
imp(0,21.5,2.95,HP);imp(0,28.5,9.4,0);imp(0,25.62,13.85,-HP);imp(1,18.9,3.3,-HP);imp(1,29.1,3.85,Math.PI,.8);
function ac(n,x,z,r,y=2.2){const m=em(x,n*H+y,z,r),g=gr(n);cx(g,'louca',-.45,0,0,.45,.29,.21,m);cx(g,'preto',-.4,.02,.205,.4,.05,.213,m)}
[[14.3,.17,0,0],[14.97,2,HP,0],[28.8,.17,0,0],[29.83,8,-HP,0],[29.82,11,-HP,0],[29.83,13.78,-HP,0],[21.03,1.55,-HP,0],[21.03,2.55,-HP,0],[3,.17,0,1],[8.97,3.26,HP,1],[12.9,.17,0,1],[19.18,.62,-HP,1],[29.82,2.47,-HP,1],[26.47,6.97,0,1],[29.83,10.37,-HP,1],[24.57,13.48,HP,1]].forEach(a=>ac(a[3],a[0],a[1],a[2]));
[[10,4.32,0],[.17,12.5,HP],[13.5,14.83,Math.PI],[21.6,14.83,Math.PI]].forEach(([x,z,r])=>{const m=em(x,0,z,r);cx('terreo','louca',-.55,0,0,.55,1.75,.3,m);cx('terreo','preto',-.45,1.35,.3,.45,1.62,.305,m);const s=Math.sin(r),c=Math.cos(r);mover(0,x-.55*Math.abs(c)+(s>0?0:s*.3),z-.55*Math.abs(s)+(c>0?0:c*.3),x+.55*Math.abs(c)+(s>0?.3*s:0),z+.55*Math.abs(s)+(c>0?.3*c:0),1.7)});
function rack(x,z,us,mapa,nome){const h=us*.04445,g='terreo';const w=.3;cx(g,'preto',x-w,0,z-.45,x-w+.04,h+.16,z+.45);cx(g,'preto',x+w-.04,0,z-.45,x+w,h+.16,z+.45);cx(g,'preto',x-w,0,z-.45,x+w,.08,z+.45);cx(g,'preto',x-w,h+.08,z-.45,x+w,h+.16,z+.45);cx(g,'preto',x-w,0,z-.45,x+w,h+.16,z-.42);
 const t=tex(512,us*32,(c,W0,H0)=>{c.fillStyle='#0a0d0e';c.fillRect(0,0,W0,H0);for(let u=us;u>=1;u--){const v=mapa[u],y=(us-u)*32;c.fillStyle='#46514e';c.font='13px Inter,sans-serif';c.fillText(u,4,y+21);if(!v||v=='='){if(!v){c.fillStyle='#121718';c.fillRect(30,y+1,452,30)}continue}
   const alto=mapa[u-1]=='='?64:32;const sw=/SW-/.test(v),pp=/PP-/.test(v);c.fillStyle=v=='-'?'#1b2122':sw?'#dfe4e2':pp?'#20282a':'#2b3436';c.fillRect(30,y+1,452,alto-2);
   if(v=='-'){for(let i=0;i<22;i++){c.fillStyle='#0d1112';c.fillRect(38+i*20,y+8,12,16)}continue}
   const cor=sw?'#14302a':'#e4ece9';if(sw||pp){for(let i=0;i<24;i++){c.fillStyle='#0b0f10';c.fillRect(190+i*12,y+6,9,8);c.fillRect(190+i*12,y+17,9,8);if(sw){c.fillStyle=rnd()<.8?'#19e0a0':'#f0b429';c.fillRect(191+i*12,y+4,3,2)}else{c.fillStyle='#1fb48f';c.fillRect(192+i*12,y+15,5,2)}}}else{for(let i=0;i<8;i++){c.fillStyle='#161c1e';c.fillRect(300+i*21,y+6,18,alto-13);c.fillStyle='#19e0a0';c.fillRect(303+i*21,y+alto-12,3,3)}}
   c.fillStyle=cor;c.font='600 14px '+FONTE;c.fillText(v,38,y+21)}});
 const p=new T.Mesh(new T.PlaneGeometry(.52,h),new T.MeshBasicMaterial({map:t,color:'#c8c8c8'}));p.position.set(x,.08+h/2,z+.36);G.terreo.add(p);
 const l=tex(256,40,(c)=>{c.fillStyle='#14302a';c.fillRect(0,0,256,40);c.fillStyle='#fff';c.font='600 22px '+FONTE;c.textAlign='center';c.fillText(nome,128,28,240)});const q=new T.Mesh(new T.PlaneGeometry(.5,.075),new T.MeshBasicMaterial({map:l}));q.position.set(x,h+.12,z+.452);G.terreo.add(q);mover(0,x-.32,z-.47,x+.32,z+.47,2)}
rack(20.55,.66,48,RACK1,'Rack 01 · Rede · 48U');rack(19.55,.66,24,RACK2,'Rack 02 · Servidores · 24U');
cx('terreo','preto',19.3,1.23,.35,19.53,1.63,.95);cx('terreo','preto',19.58,1.23,.35,19.81,1.63,.95);
cx('terreo','branco',29.7,1.09,5.99,29.85,1.81,6.51);cx('sup','branco',26.23,H+1.08,6.735,26.67,H+1.82,6.8);
// ponto eletrônico e leitor facial
cx('terreo','preto',9.86,1.25,14.79,10.08,1.5,14.85);cx('terreo','verde',9.89,1.36,14.785,10.05,1.48,14.79);cx('fora','preto',9.36,1.3,15.14,9.4,1.55,15.26);cx('fora','verde',9.355,1.4,15.16,9.36,1.52,15.24);
// painel do auditório
cx('terreo','preto',.55,1.2,14.74,6.05,4.3,14.85);plano('terreo',5.4,3,texLogo(1280,711,'#0c2a22',true,.5,(g,w,h)=>{g.fillStyle='rgba(0,169,133,.9)';g.fillRect(0,h-16,w,16)}),3.3,2.75,14.735,Math.PI,true);
// painéis de cor e ripado (sugestão de acabamento)
for(const [n,x1,z1,x2,z2] of [[0,29.838,9.1,29.85,12.6],[0,29.838,.15,29.85,4.15],[1,.15,.15,.162,4.15],[1,29.838,.15,29.85,4.15],[1,8.95,.15,8.962,4.15]])cx(gr(n),'verde',x1,n*H,z1,x2,n*H+FORRO,z2);
// parede verde e logo no salão (mezanino e recepção)
plano('terreo',1.5,1.16,texLogo(640,494,null,false,.98),7.95,1.7,4.306,0);

/* placas das salas */
function placa(n,txt,x,z,r,y=2.28){const t=tex(512,96,(g,w,h)=>{g.fillStyle=ESC;g.fillRect(0,0,w,h);g.fillStyle=VERDE;g.fillRect(0,0,12,h);g.fillStyle='#fff';g.font='500 44px '+FONTE;g.textBaseline='middle';let s=44;while(g.measureText(txt).width>w-60&&s>20){s-=2;g.font='500 '+s+'px '+FONTE}g.fillText(txt,36,h/2+3)});const q=new T.Mesh(new T.PlaneGeometry(.96,.18),mk('#fff',.6,{map:t}));q.position.set(x+Math.sin(r)*.012,n*H+y,z+Math.cos(r)*.012);q.rotation.y=r;G[gr(n)].add(q)}
[[0,'Refeitório',6,4.3,0],[0,'Reunião',15.45,4.3,0],[0,'TI',20.55,4.3,0],[0,'Homologação',21.7,4.3,0],[0,'WC Masculino',3.85,2.85,HP],[0,'WC Feminino',3.85,4,HP],[0,'WC PNE',4.85,2.35,0],[0,'Área de serviço',6.95,1.7,HP],[0,'Certificado',26.6,15,0],[0,'Certificado',25.95,13.25,-HP],[0,'Depósito',25.9,6.3,-HP],
 [1,'Treinamento',8.3,4.3,0],[1,'PSI',10.95,4.3,0],[1,'DP',12.1,4.3,0],[1,'Financeiro',14.75,4.3,0],[1,'Desenvolvimento',19.85,4.3,0],[1,'Diretoria 03',25.55,8.95,-HP],[1,'Diretoria 02',25.55,10.1,-HP],[1,'Diretoria 01',25,12.05,Math.PI],[1,'WC',23.48,12.9,Math.PI]].forEach(a=>placa(...a));

/* luminárias */
function lum(n,x,z,o={}){const g=n?'teto1':'teto0',y=n*H+FORRO;cx(g,'luz',x-.3,y-.012,z-.3,x+.3,y+.005,z+.3);lampadas[n].push([x,z,o.i||1])}
function grade(n,x1,z1,x2,z2,nx,nz,i){for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)lum(n,x1+(x2-x1)*(a+.5)/nx,z1+(z2-z1)*(b+.5)/nz,{i})}
grade(0,.15,.15,3.7,3.35,1,2,.9);grade(0,.15,3.5,3.7,6.7,1,2,.9);lum(0,4.6,1.1,{i:.7});lum(0,4.6,3.9);lum(0,6.1,1.1,{i:.7});grade(0,6.95,.15,14.2,4.15,3,2);grade(0,14.95,.15,18.9,4.15,2,1,1.2);lum(0,20,1.5);lum(0,20,3.2);grade(0,21.2,.15,29.85,4.15,4,2);
for(let x=7;x<25;x+=2.55)lum(0,x,5.05);grade(0,23.2,6.2,24.6,14.8,1,4);grade(0,25,7,29.85,8.9,3,1);grade(0,25,9.3,29.85,12.4,2,2);grade(0,26.1,12.8,29.3,14.8,2,1);lum(0,25,5.6,{i:.8});
grade(1,.15,.15,8.4,4.15,4,2);grade(1,8.95,.3,11.45,4.15,1,2);grade(1,11.6,.3,14.1,4.15,1,2);grade(1,14.25,.3,19.2,4.15,3,2,.9);grade(1,19.35,.3,29.85,4.15,5,2);for(let x=1.4;x<26;x+=2.45)lum(1,x,5);grade(1,23,6.3,25.4,12,1,3);grade(1,25.7,7,29.85,9.4,2,1);grade(1,25.7,9.7,29.85,12,2,1);grade(1,24.7,12.3,29.85,14.8,2,1);lum(1,23.7,14,{i:.7});lum(1,28.4,5.5);
// pendentes do salão
function pend(x1,x2,z,y=2.75){cx('terreo','perfil',x1,y,z-.03,x2,y+.07,z+.03);cx('terreo','luz',x1+.02,y-.008,z-.025,x2-.02,y+.001,z+.025);for(const x of [x1+.3,x2-.3])cx('teto1','perfil',x-.004,y+.07,z-.004,x+.004,TOPO,z+.004);for(let x=x1+.7;x<x2;x+=1.5)lampadas[0].push([x,z,1.15])}
pend(13.8,19.8,7.05);pend(13.8,19.8,9.85);pend(13.8,19.8,12.65);pend(20.8,23.2-.4,12.65);pend(10.1,12.15,13.25,2.2);
[[8.85,8.95,1.7],[7.9,12.9,1.1],[3,12.6,1.4]].forEach(([x,z,r])=>{const y=x==8.85?3.3:3.9;geo('teto1','perfil',new T.TorusGeometry(r/2+.02,.035,8,60),new T.Matrix4().makeRotationX(HP).setPosition(x,y+.03,z));geo('teto1','luz',new T.TorusGeometry(r/2,.028,8,60),new T.Matrix4().makeRotationX(HP).setPosition(x,y,z));for(let i=0;i<3;i++){const a=i*2.09;cx('teto1','perfil',x+Math.cos(a)*r/2-.004,y,z+Math.sin(a)*r/2-.004,x+Math.cos(a)*r/2+.004,TOPO,z+Math.sin(a)*r/2+.004)}lampadas[0].push([x-.5,z,1.6],[x+.5,z,1.6]);lampadas[1].push([x,z,1.6])});
for(let x=14;x<22;x+=3)for(const z of [8,12])lampadas[1].push([x,z,1]);lampadas[0].push([1.5,9,1],[4,9,1],[1.5,11.5,1],[5.7,9.5,.8],[5.7,12,.8]);

/* ---------- exterior ---------- */
cx('fora','calcada',5.2,-.25,-4.7,15.1,-.04,0);
// pátio: passeio, bloquete, vagas e jardim, como nos renders
cx('fora','passeio',-.2,-.25,15,34,-.02,17.15);cx('fora','meioFio',-.4,-.27,17.15,17.3,-.025,17.35);cx('fora','meioFio',-.4,-.27,15,-.2,-.025,17.35);
function chao(m,p,y,g='fora'){const s=new T.Shape(p.map(a=>new T.Vector2(a[0],-a[1])));const e=new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false}).rotateX(-HP).translate(0,y-.1,0);geo(g,m,e,em(0,0,0))}
chao('passeio',[[17.3,17.1],[24,17.1],[24,33.5],[17.4,33.5],[17.4,31.6],[17.9,22.2]],-.022);
chao('grama',[[15.4,24.3],[17.75,22.1],[17.25,31.6],[15.2,29.6],[17.05,27]],-.03);0;chao('grama',[[24,19],[46,19],[46,33.5],[24,33.5]],-.03);
const linha=(a,b,w=.1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);cx('fora','amarelo',-L/2,-.058,-w/2,L/2,-.05,w/2,em((a[0]+b[0])/2,0,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0])))};
linha([12.2,28.4],[15.4,24.3]);linha([15.4,24.3],[17.05,27]);linha([12.2,28.4],[13.9,31.1]);linha([17.05,27],[13.9,31.1],.18);linha([15.2,29.6],[17.3,32.6]);linha([13.9,31.1],[15.6,33.8]);
// ---- FACHADA (renders do arquiteto; posições em x travadas na planta) ----
const VX0=14.35,VX1=29.35,VT=6.3;
function ondas(g,x1,x2,y1,y2,z=15){for(let x=Math.ceil(x1/.25)*.25;x<x2-.1;x+=.25)cx(g,'chapaL',x,y1,z,x+.14,y2,z+.045)}
ondas('alto',0,2.85,H,PLAT);ondas('fora',0,2.85,0,H);ondas('alto',2.85,9.9,5.8,PLAT);ondas('alto',14.35,30,VT+.22,PLAT);ondas('fora',VX1,30,0,H);ondas('alto',VX1,30,H,VT+.22);
// volume de pedra, mais alto que a platibanda
cx('fora','pedraF',9.9,-.02,15,14.32,H,15.42);cx('alto','pedraF',9.9,H,15,14.32,9.75,15.42);cx('teto1','pedraF',9.9,PLAT,14.6,14.32,9.75,15);solidos[0].push([9.9,15,14.32,15.42,0,3]);
// tijolo ao lado da porta e chapa acima dela
cx('fora','tijolo',3.35,0,15,6.45,H,15.05);cx('alto','tijolo',3.35,H,15,6.45,5.85,15.05);cx('alto','chapa',6.45,3.1,15,9.4,5.85,15.03);ondas('alto',6.45,9.4,3.14,5.82,15.03);cx('alto','bambu',6.45,3.1,15.03,9.4,3.125,15.08);
// pórtico inclinado: a frente avança conforme sobe
const PP=y=>.5+1.75*y/6.35;
{const lado=(x1,x2)=>{const s=new T.Shape([[0,0],[PP(0),0],[PP(6.35),6.35],[0,6.35]].map(a=>new T.Vector2(...a)));geo('alto','portico',new T.ExtrudeGeometry(s,{depth:x2-x1,bevelEnabled:false}).rotateY(-HP).translate(x2,0,15),em(0,0,0));solidos[0].push([x1,15,x2,15.9,0,3])};lado(2.85,3.38);lado(9.4,9.93);
 const s=new T.Shape([[0,5.8],[PP(5.8),5.8],[PP(6.35),6.35],[0,6.35]].map(a=>new T.Vector2(...a)));geo('alto','portico',new T.ExtrudeGeometry(s,{depth:6.1,bevelEnabled:false}).rotateY(-HP).translate(9.45,0,15),em(0,0,0));cx('alto','luz',4.6,5.785,15.7,8.4,5.8,15.76)}
// porta principal: duas folhas de chapa que abrem para dentro quando alguém chega
const folhasPorta=[1,-1].map(l=>{const p=new T.Group();p.position.set(l>0?6.47:9.33,0,14.96);const c=new T.Mesh(new T.BoxGeometry(1.42,3.06,.05).translate(l*.71,1.54,0),M.chapaL);c.castShadow=c.receiveShadow=true;p.add(c);for(let i=0;i<5;i++)for(const z of [-.035,.035]){const n=new T.Mesh(new T.BoxGeometry(.14,3.04,.03).translate(l*(.15+i*.275),1.54,z),M.chapaL);n.castShadow=n.receiveShadow=true;p.add(n)}const x=new T.Mesh(new T.BoxGeometry(.04,1.1,.2).translate(l*1.32,1.25,0),M.metal);p.add(x);p.userData.l=l;G.terreo.add(p);return p});
// pele de vidro contínua, com mureta de chapa (interrompida na porta do Certificado)
function pele(g,x1,x2,y1,y2,trav){cx(g,'vidroF',x1,y1,15.045,x2,y2,15.055);for(const y of trav)cx(g,'perfil',x1,y-.03,15.01,x2,y+.03,15.09);const n=Math.round((VX1-VX0)/1.3636);for(let i=0;i<=n;i++){const x=VX0+i*(VX1-VX0)/n;if(x>x1-.05&&x<x2+.05)cx(g,'perfil',x-.03,y1,15.01,x+.03,y2,15.09)}}
pele('fora',VX0,26.2,.69,H,[.72,1.9]);pele('fora',27,VX1,.69,H,[.72,1.9]);pele('alto',VX0,VX1,H,VT,[3.67,VT-.03]);cx('fora','perfil',26.14,0,15,26.2,H,15.09);cx('fora','perfil',27,0,15,27.06,H,15.09);cx('fora','vidro',26.2,2.15,15.045,27,H,15.055);cx('fora','perfil',26.2,2.1,15.01,27,2.16,15.09);
for(const [a,b] of [[VX0,26.14],[27.06,VX1]]){cx('fora','chapaL',a,.47,15,b,.69,15.1);cx('fora','chapaL',a,-.02,15,b,.47,15.04);ondas('fora',a,b,0,.47,15.04)}cx('alto','chapaL',VX0,VT,15,VX1,VT+.22,15.1);
// brise: 7 pórticos metálicos a cada 2,6 m e réguas horizontais
const BZ=16.35;for(let i=0;i<7;i++){const x=14.46+i*2.575;cx('fora','chapaL',x-.055,-.02,BZ-.055,x+.055,H,BZ+.055);cx('alto','chapaL',x-.055,H,BZ-.055,x+.055,6.9,BZ+.055);cx('alto','chapaL',x-.04,6.8,15,x+.04,6.9,BZ);cx('alto','chapaL',x-.04,6.22,15,x+.04,6.32,BZ);cx('alto','chapaL',x-.04,6.32,15.05,x+.04,6.8,15.13);solidos[0].push([x-.06,BZ-.06,x+.06,BZ+.06,0,3])}
{const A=[2.76,2.93,3.2,3.35,3.5,3.72,3.88,4.12,4.35,4.55,4.82,5,5.16,5.34,5.58,5.7,5.88,6],B=[2.82,3.05,3.18,3.42,3.6,3.7,3.95,4.22,4.42,4.6,4.75,5.03,5.22,5.4,5.52,5.75,5.93];for(let i=0;i<6;i++){const x=14.46+i*2.575;for(const y of i%2?B:A)cx('alto','chapaL',x+.05,y-.025,BZ-.02,x+2.53,y+.03,BZ+.035)}}
const MARCA=[144,1,216,215],NOME=[0,244,504,145];
// letreiro em relevo sobre o brise: placa branca com a seta verde e o nome em branco
const letreiro={material:{set emissiveIntensity(v){this.l.forEach(m=>m.emissiveIntensity=v)},l:[]}};
function recorte(sx,sy,sw,sh,cor){const c=document.createElement('canvas');c.width=sw*2;c.height=sh*2;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;aoLogo.push(()=>{const g=c.getContext('2d');g.drawImage(logoImg,sx,sy,sw,sh,0,0,sw*2,sh*2);const im=g.getImageData(0,0,c.width,c.height),d=im.data;for(let i=0;i<d.length;i+=4)cor(d,i);g.putImageData(im,0,0);t.needsUpdate=true});if(logoImg.complete&&logoImg.width)aoLogo[aoLogo.length-1]();return t}
function relevo(t,x,y,w,h,z,e,n){for(let i=0;i<=n;i++){const f=i==n,m=mk(f?'#ffffff':'#b9bbb5',.5,{map:t,alphaTest:.5,side:T.DoubleSide,emissive:'#ffffff',emissiveIntensity:0,emissiveMap:t});if(f)letreiro.material.l.push(m);const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x+w/2,y+h/2,z+e*i/n);p.castShadow=f;if(f)p.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.5});G.alto.add(p)}}
{const bc=(d,i)=>{const k=Math.min(d[i],d[i+2]);if(d[i+3]>40&&0);d[i]=d[i+1]=d[i+2]=244};
 const [mx,my,mw,mh]=MARCA,[tx,ty,tw,th]=NOME;
 relevo(recorte(mx,my,mw,mh,bc),17,3.98,1.5,1.5,BZ+.06,.12,7);
 relevo(recorte(mx,my,mw,mh,(d,i)=>{const b=d[i]>128&&d[i+3]>128;d[i]=4;d[i+1]=158;d[i+2]=124;d[i+3]=b?255:0}),17,3.98,1.5,1.5,BZ+.19,.07,5);
 relevo(recorte(tx,ty,tw,th,bc),18.72,4.2,1.03*tw/th,1.03,BZ+.06,.12,7)}
// folhagem feita de folhas soltas
const quadF=(w,h)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-w/2,h*.45,0,0,0,0,w/2,h*.45,0,-w/2,h*.45,0,w/2,h*.45,0,0,h,0],3));g.computeVertexNormals();return g};
const eul3=new T.Euler();function moita(x,y,z,R,n,ms,alt=1,t=.16){const f=quadF(t*.36,t*1.15);for(let i=0;i<n;i++){const a=rnd()*6.283,c=rnd()*2-1,s=Math.sqrt(1-c*c),k=R*(.72+rnd()*.3);const p=[x+Math.cos(a)*s*k,y+c*k*alt,z+Math.sin(a)*s*k];eul3.set(rnd()*2-1+HP*.5*(1-c),a+rnd()-.5,rnd()*2-1);const m=new T.Matrix4().makeRotationFromEuler(eul3).setPosition(...p);geo('fora',ms[Math.floor(rnd()*ms.length)],f,m)}}
function arbusto(x,z,R){geo('fora','folha',new T.IcosahedronGeometry(R*.8,2).scale(1,.85,1),em(x,R*.6,z));moita(x,R*.62,z,R,Math.round(520*R*R),['fo1','fo1','fo2'],.85,.13)}
[[16.45,24.4,.62],[24.8,20.1,.6],[26,20.8,.7],[25.2,22.4,.6],[28.5,20.2,.65],[31.5,19.9,.7]].forEach(a=>arbusto(...a));
function vasoB(x,z){const p=[[0,0],[.17,0],[.2,.04],[.3,.4],[.33,.62],[.3,.78],[.24,.86],[.27,.9],[.23,.9],[.2,.82]].map(a=>new T.Vector2(...a));geo('fora','vasoP',new T.LatheGeometry(p,28),em(x,-.02,z));geo('fora','terra',cil(.21,.21,.02,18),em(x,.82,z));for(let i=0;i<9;i++){const a=i*2.4,m=new T.Matrix4().makeRotationFromEuler(eul3.set(Math.sin(a)*.16,0,Math.cos(a)*.16)).setPosition(x+Math.cos(a)*.08,1.2,z-Math.sin(a)*.08);geo('fora','bambu',cil(.016,.02,.8,6),m)}moita(x,1.95,z,.52,330,['fo1','fo1','fo2'],.9,.2);moita(x,1.9,z,.3,120,['fo1'],.9,.2);solidos[0].push([x-.3,z-.3,x+.3,z+.3,0,1.5])}
vasoB(4.15,15.85);vasoB(5.45,15.85);
function palmeira(x,z,h){for(let i=0;i<12;i++){const y=i*h/12;geo('fora','estipe',cil(.085-.002*i,.095-.002*i+(i%3?0:.006),h/12,14),em(x,y+h/24,z))}geo('fora','palmito',cil(.06,.085,.95,14),em(x,h+.45,z));solidos[0].push([x-.15,z-.15,x+.15,z+.15,0,3]);
 for(let k=0;k<13;k++){const a=k*2.4,inc=.25+(k%5)*.24,L=1.75+rnd()*.4,ms=k%2?['fo3','fo2']:['fo1','fo2'];let px=x,py=h+.9,pz=z,t=HP-inc;const N=15;for(let i=0;i<N;i++){const d=L/N,nx=px+Math.cos(a)*Math.cos(t)*d,ny=py+Math.sin(t)*d,nz=pz+Math.sin(a)*Math.cos(t)*d;const w=.62*Math.sin(Math.PI*(.12+.86*i/N))+.05;
   const P=[],dir=[Math.cos(a)*Math.cos(t),Math.sin(t),Math.sin(a)*Math.cos(t)],la=[-Math.sin(a),0,Math.cos(a)];for(const s of [-1,1])for(const o of [0,.5]){const b=[px+dir[0]*d*o,py+dir[1]*d*o,pz+dir[2]*d*o],e=[b[0]+la[0]*w*s*.8+dir[0]*w*.55,b[1]-w*.28+dir[1]*w*.55,b[2]+la[2]*w*s*.8+dir[2]*w*.55];P.push(...b,b[0]+dir[0]*.05,b[1]+dir[1]*.05,b[2]+dir[2]*.05,...e)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();geo('fora',ms[i%2],g,em(0,0,0));px=nx;py=ny;pz=nz;t-=.115+.02*(k%3)}}}
palmeira(16.35,28.6,3.7);palmeira(32,23.5,4.2);palmeira(35.5,28,3.9);

// ---- ENTORNO REAL (satélite e Street View, medidas aproximadas) ----
// a ES-230 passa na diagonal da frente: ponto base, direção e lado do prédio
const RP=[.2,39.7],RD=[.767,.641],RN=[.641,-.767],rp=(s,d)=>[RP[0]+RD[0]*s+RN[0]*d,RP[1]+RD[1]*s+RN[1]*d],RA=-Math.atan2(RD[1],RD[0]);
const naVia=(m,s1,s2,d1,d2,y)=>chao(m,[rp(s1,d1),rp(s2,d1),rp(s2,d2),rp(s1,d2)],y);
chao('grama',[[-150,-150],[170,-150],[170,170],[-150,170]],-.24);
chao('bloquete',[rp(-60,5.4),rp(30,5.4),[41,33],[41,-6],[24,-14],[-8,-16],[-14,-36],[-40,-36]],-.06);
for(let s=-300;s<300;s+=60)naVia('asfalto',s,s+60,-5.4,5.4,-.08);
for(let s=-200;s<200;s+=40){for(const d of [-3.55,3.55])naVia('faixa',s,s+40,d-.06,d+.06,-.072);for(const d of [-.13,.13])naVia('faixaA',s,s+40,d-.05,d+.05,-.072)}
// canteiros com meio-fio entre a rodovia e o pátio
for(const [a,b] of [[-52,-28],[-21,-6]]){naVia('concreto',a,b,5.5,8.3,.06);naVia('grama',a+.15,b-.15,5.65,8.15,.09);for(let s=a+2;s<b;s+=4.5){const [x,z]=rp(s,7.7);geo('fora','branco',cil(.018,.018,1.5,6),em(x,.8,z));geo('fora',Math.round(s)%2?'laranja':'branco',new T.BoxGeometry(.32,.5,.01),em(x+.14,1.22,z,.6))}solidos[0].push()}
// totens do posto
function placaP(w,h,x,y,z,r,f,W0=512,H0=256){const m=new T.Mesh(new T.PlaneGeometry(w,h),mk('#ffffff',.6,{map:tex(W0,H0,f),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=r;G.fora.add(m)}
const letr=(t,bg='#0b6b4d',cor='#fff',f=.5)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=cor;g.textAlign='center';g.textBaseline='middle';let s=h*f;do{g.font='700 '+s+'px '+FONTE;s-=2}while(g.measureText(t).width>w*.9);g.fillText(t,w/2,h/2+2)};
{const vela=(x,z,h)=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(.5,0);s.quadraticCurveTo(h*.42,h*.5,.15,h);s.lineTo(0,h);geo('fora','concreto',new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}),em(x,0,z,RA+HP));solidos[0].push([x-.4,z-.4,x+.4,z+.4,0,3])};
 let [x,z]=rp(-17,7);vela(x,z,4.6);const q=(t,y,h)=>{const a=rp(-17.75,7);for(const o of [.12,-.12]){const b=rp(-17.75+o,7);placaP(1.5,h,b[0],y,b[1],RA+HP,letr(t),512,Math.round(512*h/1.5))}};q('POSTO GIRASSOL',4,.5);q('GASOLINA',3.35,.42);q('DIESEL',2.85,.42);q('À VISTA',2.35,.42);
 [x,z]=rp(-8.5,7);cx('fora','verdeP',-.4,.9,-.12,.4,3,.12,em(x,0,z,RA+HP));cx('fora','verdeP',-.3,0,-.05,-.22,.9,.05,em(x,0,z,RA+HP));cx('fora','verdeP',.22,0,-.05,.3,.9,.05,em(x,0,z,RA+HP));for(const o of [.13,-.13]){const b=rp(-8.5+o,7);placaP(.7,1.9,b[0],1.95,b[1],RA+HP,(g,w,h)=>{letr('')(g,w,h);g.fillStyle='#fff';g.font='700 44px '+FONTE;g.textAlign='center';g.fillText('ENTRADA',w/2,h*.62);g.font='700 110px '+FONTE;g.fillText('↙',w/2,h*.86)},220,600)}
 [x,z]=rp(-46,9.4);vela(x,z,8.5);const q2=(t,y)=>{for(const o of [.12,-.12]){const b=rp(-46+(o>0?.34:-.04),8.6);placaP(1.9,.5,b[0],y,b[1],RA+HP,letr(t),512,136)}};q2('GIRASSOL',6.6);q2('CHURRASCARIA',5.8)}
// Posto Girassol: cobertura, bombas e loja
{const C=[-20.8,-9.9],m=em(C[0],0,C[1],RA);cx('fora','branco',-9,5,-6,9,5.75,6,m);for(const [a,b,c,d] of [[-9.05,-6.05,9.05,-5.98],[-9.05,5.98,9.05,6.05],[-9.05,-6,-8.98,6],[8.98,-6,9.05,6]])cx('fora','verdeP',a,5.25,b,c,5.85,d,m);cx('fora','luz',-6,4.985,-.6,6,5,.6,m);
 for(const x of [-6,0,6])for(const z of [-3.2,3.2]){cx('fora','branco',x-.18,0,z-.18,x+.18,5,z+.18,m);cx('fora','concreto',x-2,-.05,z-.6,x+2,.13,z+.6,m);for(const o of [-1.1,1.1]){cx('fora','verdeP',x+o-.3,.13,z-.22,x+o+.3,1.75,z+.22,m);cx('fora','branco',x+o-.26,.9,z-.235,x+o+.26,1.6,z+.235,m)}}
 const a=new T.Vector3(0,5.55,6.07).applyMatrix4(m);placaP(7,.52,a.x,a.y,a.z,RA,letr('POSTO GIRASSOL'),1024,76);const b=new T.Vector3(9.07,5.55,0).applyMatrix4(m);placaP(7,.52,b.x,b.y,b.z,RA+HP,letr('POSTO GIRASSOL'),1024,76);
 const l=em(-21.2,0,-29.4,RA);cx('fora','branco',-13.5,-.05,-3.5,13.5,4.1,3.5,l);cx('fora','zinco',-13.8,4.1,-3.8,13.8,4.25,3.8,l);for(let i=-5;i<6;i++)cx('fora','vidroC',i*2.4-.95,.5,3.5,i*2.4+.95,2.6,3.53,l);cx('fora','verdeP',-13.5,3.2,3.5,13.5,3.75,3.56,l)}
// construções vizinhas
cx('fora','branco',.3,-.05,-11.8,7.2,3.3,-5.9);cx('fora','concreto',.1,3.3,-12,7.4,3.5,-5.7);cx('fora','vidroC',1,0,-5.9,3.2,2.4,-5.86);cx('fora','carroP',4.2,0,-5.9,6.6,2.6,-5.87);solidos[0].push([.3,-11.8,7.2,-5.9,0,3.3]);
{const m=em(11,0,-54,.12);cx('fora','branco',-17,-.1,-9,17,5.6,9,m);cx('fora','zinco',-17.6,5.6,-9.6,17.6,5.9,9.6,m)}
function casa(x,z,w,d,r,y=2.3){const m=em(x,y,z,r);cx('fora','branco',-w/2,-3,-d/2,w/2,3,d/2,m);const s=new T.Shape([[-d/2-.6,3],[d/2+.6,3],[0,3+d*.24]].map(a=>new T.Vector2(...a)));geo('fora','telha',new T.ExtrudeGeometry(s,{depth:w+1.2,bevelEnabled:false}).rotateY(HP).translate(-w/2-.6,0,0),m);for(const i of [-1,0,1])cx('fora','vidroC',i*w*.28-.7,.7,d/2,i*w*.28+.7,2,d/2+.03,m)}
casa(-17.7,63.6,12,8,RA);casa(13.7,82,14,9,RA+.3);casa(-47.6,22.6,10,8,RA);casa(36,99,12,9,RA-.2);casa(-62,3,11,8,RA);
// barranco do outro lado da rodovia
{const P=[[-6.5,-.1],[-8.6,.9],[-10.2,2.1],[-15,2.3],[-60,3.2]];for(let s=-150;s<150;s+=5)for(let i=1;i<P.length;i++){const f=(s0,k)=>{const [d,y]=P[k],u=Math.sin(s0*.31+k)*.5+Math.sin(s0*.13)*.7,[x,z]=rp(s0,d+(k?u*.8:0));return[x,k?y+u*.35:y,z]};const a=f(s,i-1),b=f(s+5,i-1),c=f(s+5,i),e=f(s,i);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...e],3));g.setAttribute('uv',new T.Float32BufferAttribute([a[0],a[2],b[0],b[2],c[0],c[2],a[0],a[2],c[0],c[2],e[0],e[2]],2));g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){const p=g.attributes.position.array;for(const o of [0,9])for(let k=0;k<3;k++){const t=p[o+3+k];p[o+3+k]=p[o+6+k];p[o+6+k]=t}g.computeVertexNormals()}geo('fora',i<3?'barro':'grama',g,em(0,0,0))}}
// postes e fiação
{const pt=[];for(let s=-140;s<=140;s+=35){const [x,z]=rp(s,-8.2);geo('fora','concreto',cil(.1,.16,9.5,8),em(x,4.7,z));cx('fora','tronco',-.9,9,-.05,.9,9.12,.05,em(x,0,z,RA+HP));pt.push([x,z])}for(let i=1;i<pt.length;i++)for(const o of [-.8,0,.8]){const A=pt[i-1],B=pt[i],n=6;for(let k=0;k<n;k++){const q=t=>new T.Vector3(A[0]+(B[0]-A[0])*t+RN[0]*o,9.2-Math.sin(Math.PI*t)*.9,A[1]+(B[1]-A[1])*t+RN[1]*o),a=q(k/n),b=q((k+1)/n),L=a.distanceTo(b),M4=new T.Matrix4().lookAt(a,b,new T.Vector3(0,1,0)).setPosition(a.clone().add(b).multiplyScalar(.5));cx('fora','preto',-.012,-.012,-L/2,.012,.012,L/2,M4)}}}
// vegetação: árvore grande atrás do posto, coqueiros nos fundos, mata e morros
function copa(x,z,R0,h,n){geo('fora','tronco',cil(R0*.05,R0*.08,h,9),em(x,h/2,z));for(let i=0;i<n;i++){const a=i*2.4,t=i/n,r=R0*Math.sqrt(1-Math.pow(t*2-.75,2)*.55)*(.45+.45*rnd());geo('fora',rnd()<.6?'mato':'mato2',new T.IcosahedronGeometry(R0*(.2+rnd()*.13),2),em(x+Math.cos(a)*r*.85,h+R0*(.95*t-.1),z+Math.sin(a)*r*.85,a))}}
copa(11,-27,9.5,4,46);copa(-7,-30,5,3,26);copa(39,46,3.4,3,20);{const [x,z]=rp(-30,-14);copa(x,z,5,4,24)}{const [x,z]=rp(8,-15);copa(x,z,4.4,4,22)}{const [x,z]=rp(34,-14);copa(x,z,5,4,24)}
for(const a of [[24,-16,5],[30,-19,6],[36,-15,5.4],[27,-27,6],[34,-29,5.5],[41,-24,6],[46,-10,5.5]])palmeira(...a);for(const s of [-18,-4,20]){const [x,z]=rp(s,-12.5);palmeira(x,z,7+s%3)}
{const L=[];for(let i=0;i<900&&L.length<520;i++){const a=rnd()*6.283,r=62+rnd()*85,x=15+Math.cos(a)*r,z=8+Math.sin(a)*r,d=(x-RP[0])*RN[0]+(z-RP[1])*RN[1];if(Math.abs(d)<17||(x<0&&x>-46&&z>-48&&z<20)||Math.hypot(x-11,z+54)<24||[[-17.7,63.6],[13.7,82],[-47.6,22.6],[36,99],[-62,3]].some(c=>Math.hypot(x-c[0],z-c[1])<12))continue;L.push([x,z,1.8+rnd()*2.4,d<0?2.2:0])}
 for(const k of [0,1]){const v=L.filter((_,i)=>i%2==k),m=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M[k?'mato2':'mato'],v.length);v.forEach(([x,z,s,y],i)=>m.setMatrixAt(i,em(x,y+s*.8,z,x).scale(new T.Vector3(s,s*1.25,s))));m.frustumCulled=false;G.fora.add(m)}
 const A=120,Rr=[135,175,220,280,350,430,520],P=[],C=[],I=[],c=new T.Color();for(let j=0;j<Rr.length;j++)for(let i=0;i<=A;i++){const a=i/A*6.283185,x=15+Math.cos(a)*Rr[j],z=8+Math.sin(a)*Rr[j],d=Math.abs((x-RP[0])*RN[0]+(z-RP[1])*RN[1]),v=Math.min(1,Math.max(0,(d-25)/110)),n=.55+.45*Math.sin(a*3+j*.6)+.35*Math.sin(a*7.3+j)+.16*Math.sin(a*17+j*2.1);const y=-.5+v*[0,7,16,27,38,46,40][j]*Math.max(.2,n);P.push(x,y,z);const caf=Math.sin(a*5+j*.8)>.35;c.set(caf?'#4a6a34':'#2f4c26').multiplyScalar(.85+.3*rnd());C.push(c.r,c.g,c.b);if(j&&i<A){const p=j*(A+1)+i,q=p-A-1;I.push(q,q+1,p,q+1,p+1,p)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,remendo(new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide})));m.receiveShadow=false;m.name='morro';G.fora.add(m)}
// carros parados
function carro(x,z,r,m){const M4=em(x,0,z,r),g=(w,h,d,y,o,mm,rr=.18)=>geo('fora',mm,almof(w,h,d,rr),M4.clone().multiply(em(0,y,o)));g(1.74,.62,4,.28,0,m,.3);g(1.5,.55,2.1,.88,.25,'vidroC',.3);g(1.36,.1,1.6,1.4,.3,m,.2);for(const a of [-.8,.8])for(const b of [-1.25,1.25])geo('fora','preto',cil(.31,.31,.2,16).rotateZ(HP),M4.clone().multiply(em(a,.27,b)));solidos[0].push([x-1.3,z-1.3,x+1.3,z+1.3,0,1.4])}
carro(-4.2,-8,.15,'carroB');carro(-7.2,-8.4,.1,'carroP');carro(3.5,28.5,.9,'carroP');

// área livre
for(const x of [5.35,10,14.65])cx('fora','grafite',x,-.05,-4,x+.3,2.6,-3.7),solidos[0].push([x,-4,x+.3,-3.7,0,2.6]);
cx('fora','grafite',5.35,2.6,-4,14.95,2.8,-3.85);cx('fora','grafite',5.35,2.6,-3.85,5.5,2.8,0);cx('fora','grafite',14.8,2.6,-3.85,14.95,2.8,0);for(let x=5.35;x<14.94;x+=.2)cx('fora','tampo',x,2.8,-4.59,x+.05,2.94,0);
// jardim
function arvore(x,z,s){geo('fora','tronco',cil(.09*s,.15*s,2.2*s,8),em(x,.85*s,z));for(let i=0;i<20;i++){const a=i*2.4+x,t=i/20,r=Math.sin(Math.acos(1-1.7*t))*1.05*s,g=new T.IcosahedronGeometry((.42+rnd()*.3)*s,1);geo('fora',rnd()<.5?'folha':'folha2',g,em(x+Math.cos(a)*r,(3.75-1.9*t+rnd()*.2)*s,z+Math.sin(a)*r,a))}}
[[44,18,1.3],[47,27,1.5],[41,8,1.2]].forEach(a=>arvore(...a));


/* ---------- fecha os lotes ---------- */
for(const k in lote){const b=lote[k],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));const m=new T.Mesh(g,M[b.m]);m.name=b.m;m.castShadow=!semSombra.has(b.m);m.receiveShadow=b.m!='luz'&&b.m!='vidro'&&b.m!='vidroF';if(b.m=='vidro'||b.m=='vidroF'||b.m=='guarda')m.renderOrder=2;G[b.g].add(m);b.p=b.n=b.u=null}
// peças repetidas
function inst(ge,mat,lista,f){for(const n of [0,1]){const L=lista.filter(a=>a[4]==n);if(!L.length)continue;const m=new T.InstancedMesh(ge,mat,L.length);L.forEach((a,i)=>m.setMatrixAt(i,f?f(a):em(a[0],a[1],a[2],a[3])));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='inst';G[gr(n)].add(m)}}
function junta(ls){let n=0;ls=ls.map(g=>g.index?g.toNonIndexed():g);ls.forEach(g=>n+=g.attributes.position.count);const o=new T.BufferGeometry();for(const [k,s] of [['position',3],['normal',3],['uv',2]]){const a=new Float32Array(n*s);let i=0;ls.forEach(g=>{a.set(g.attributes[k].array,i);i+=g.attributes[k].array.length});o.setAttribute(k,new T.BufferAttribute(a,s))}return o}
const bx=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
{const enc=almof(.42,.06,.5,.05).rotateX(HP-.13).translate(0,.8,.22),as=almof(.42,.08,.44,.06).translate(0,.42,0);
 inst(junta([as,enc]),mk('#33413d',.95,{map:TX.tecido}),cadeiras);
 const p=[cil(.025,.025,.34,8).translate(0,.25,0)];for(let i=0;i<5;i++){const a=i*Math.PI*.4;p.push(bx(.21,.025,.04,.105,.08,0).rotateY(a));p.push(new T.SphereGeometry(.03,6,5).translate(.2*Math.cos(a),.03,-.2*Math.sin(a)))}p.push(bx(.05,.4,.02,0,.55,.27));for(const s of [-1,1])p.push(bx(.045,.025,.24,s*.225,.66,.02),bx(.03,.22,.03,s*.225,.54,.05));
 inst(junta(p),M.preto,cadeiras);
 inst(junta([almof(.42,.035,.42,.05).translate(0,.44,0),almof(.4,.03,.3,.05).rotateX(HP-.16).translate(0,.8,.2)]),mk('#0f8f73',.6),banquetas);
 const pe=[];for(const a of [-1,1])for(const b of [-1,1])pe.push(bx(.025,.45,.025,a*.17,.225,b*.17));pe.push(bx(.025,.36,.025,-.15,.62,.19),bx(.025,.36,.025,.15,.62,.19));inst(junta(pe),M.tampo,banquetas)}
const matTelas=[0,1,2,3].map(i=>new T.MeshBasicMaterial({map:tela(i),color:'#dddddd'}));
const corpo=junta([bx(.55,.33,.02,0,.33,-.012),bx(.05,.18,.03,0,.12,-.04),bx(.22,.012,.16,0,.006,-.02)]),fr=new T.PlaneGeometry(.53,.31).translate(0,.33,0);
monitores.forEach((l,i)=>{inst(corpo,M.preto,l);inst(fr,matTelas[i],l)});
inst(junta([bx(.42,.02,.13,-.03,.012,0),bx(.06,.025,.1,.27,.014,0)]),M.preto,teclados);
G.terreo.traverse(o=>{if(o.isInstancedMesh&&o.material.isMeshBasicMaterial)o.castShadow=false});

/* ---------- luz pré-calculada: lâmpadas e janelas, com paredes barrando ---------- */
const DW=320,DH=170;// 10 px por metro, começa em (-1,-1)
function raster(l,mrg=0){const a=new Float32Array(DW*DH);for(const [x1,z1,x2,z2] of l)for(let j=Math.max(0,Math.round((z1+1-mrg)*10));j<Math.min(DH,Math.round((z2+1+mrg)*10));j++)for(let i=Math.max(0,Math.round((x1+1-mrg)*10));i<Math.min(DW,Math.round((x2+1+mrg)*10));i++)a[j*DW+i]=1;return a}
function borra(a,w,h,r,v=2){for(let k=0;k<v;k++){const b=new Float32Array(a.length);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let s=0;for(let d=-r;d<=r;d++)s+=a[j*w+Math.min(w-1,Math.max(0,i+d))];b[j*w+i]=s/(2*r+1)}for(let j=0;j<h;j++)for(let i=0;i<w;i++){let s=0;for(let d=-r;d<=r;d++)s+=b[Math.min(h-1,Math.max(0,j+d))*w+i];a[j*w+i]=s/(2*r+1)}}return a}
const opR=[raster(opacos[0]),raster(opacos[1])];
const opaco=(n,x,z)=>{const i=Math.floor((x+1)*10),j=Math.floor((z+1)*10);return i>=0&&j>=0&&i<DW&&j<DH&&opR[n][j*DW+i]>0};
function visivel(n,x1,z1,x2,z2,pula=0){const d=Math.hypot(x2-x1,z2-z1),k=Math.ceil(d/.13);for(let i=1;i<k;i++){const t=i/k;if(d*t<pula)continue;if(opaco(n,x1+(x2-x1)*t,z1+(z2-z1)*t))return false}return true}
const LWt=128,LHt=68;
function calculaLuz(){const luz=new Uint8Array(LWt*LHt*4),ao=new Uint8Array(DW*DH*4);
 for(const n of [0,1]){const fl=[new Float32Array(LWt*LHt),new Float32Array(LWt*LHt)],ok=new Uint8Array(LWt*LHt);const jan=[];
  const js=n?janelas[1]:[...janelas[0],...janelas[1].filter(j=>j[1]>14&&j[0]<20).map(j=>[...j,.45]),[.0,4.3,.15,7.25,1,0,.35]];
  for(const [x1,z1,x2,z2,nx,nz,f=1] of js){const hor=x2-x1>z2-z1,L=hor?x2-x1:z2-z1,k=Math.max(1,Math.round(L/.7));for(let i=0;i<k;i++){const t=(i+.5)*L/k;jan.push([hor?x1+t:(x1+x2)/2+nx*.2,hor?(z1+z2)/2+nz*.2:z1+t,nx,nz,f*L/k])}}
  for(let j=0;j<LHt;j++)for(let i=0;i<LWt;i++){const x=(i+.5)*.25-1,z=(j+.5)*.25-1,q=j*LWt+i;if(x<.1||x>29.9||z<.1||z>14.9||opaco(n,x,z))continue;ok[q]=1;let a=0,b=0;
   for(const [lx,lz,li] of lampadas[n]){const d=Math.hypot(lx-x,lz-z);if(d>6)continue;const e=li*5.2/Math.pow(d*d+3.4,1.5);if(e>.012&&visivel(n,x,z,lx,lz))a+=e}
   for(const [wx,wz,nx,nz,f] of jan){const dx=x-wx,dz=z-wz,d=Math.hypot(dx,dz);if(d>12)continue;const c=(dx*nx+dz*nz)/(d+.001);if(c<=0)continue;const e=f*c*1.25/(d*d+1.6);if(e>.006&&visivel(n,x,z,wx,wz,0))b+=e}
   fl[0][q]=a;fl[1][q]=b}
  for(let c=0;c<2;c++){const A=fl[c];for(let p=0;p<3;p++){const B=A.slice();for(let j=1;j<LHt-1;j++)for(let i=1;i<LWt-1;i++){const q=j*LWt+i;if(ok[q]&&p<2){let s=A[q]*2,k=2;for(const o of [-1,1,-LWt,LWt])if(ok[q+o]){s+=A[q+o];k++}B[q]=s/k}else if(!ok[q]){let s=0,k=0;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const o=q+u*LWt+v;if(ok[o]||A[o]>0){s+=A[o];k++}}B[q]=k?s/k:0}}A.set(B)}for(let q=0;q<A.length;q++)luz[q*4+n*2+c]=Math.min(255,A[q]*127.5)}
  const p=borra(raster(opacos[n]),DW,DH,2,2),m=borra(raster(moveisAO[n]),DW,DH,2,2);for(let q=0;q<p.length;q++){ao[q*4+n*2]=Math.min(255,p[q]*255);ao[q*4+n*2+1]=Math.min(255,m[q]*255)}}
 const mt=(d,w,h)=>{const t=new T.DataTexture(d,w,h,T.RGBAFormat);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t};uni.uL.value=mt(luz,LWt,LHt);uni.uA.value=mt(ao,DW,DH)}
calculaLuz();

/* altura do piso sob um ponto, sem subir mais que um degrau de arquibancada */
function altura(x,z,y,sobe=.56){let h=-9;for(const p of pisos)if(x>=p[0]&&x<=p[2]&&z>=p[1]&&z<=p[3]&&p[4]<=y+sobe&&p[4]>h)h=p[4];return h<-1?0:h}
function colide(x,z,y,r=.24){for(const l of solidos)for(const s of l)if(s[4]<y+1.5&&s[5]>y+.6-(.0)&&x>s[0]-r&&x<s[2]+r&&z>s[1]-r&&z<s[3]+r)return s;return null}
