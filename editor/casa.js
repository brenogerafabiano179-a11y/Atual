// Guarda as edições, o desfazer e as versões, e remonta o prédio.
(()=>{
const $=s=>document.querySelector(s),LOCAL='sede-editavel-v1';
const vazio=()=>({v:1,obj:{},novos:{},pontos:{},salas:{},textos:{},mats:{},equipe:window.EQUIPE_PADRAO?JSON.parse(JSON.stringify(window.EQUIPE_PADRAO)):null});
const ED=vazio();let des=[],ref=[],db=null,leu=false,quando=0,ctl=null,edita=false,salvando=false,sujo=false,tS=0;
const valido=o=>o&&typeof o=='object'&&['obj','novos','pontos','salas','textos','mats'].every(k=>o[k]&&typeof o[k]=='object'&&!Array.isArray(o[k]));
const poe=o=>{if(!valido(o))return false;for(const k of Object.keys(ED))delete ED[k];Object.assign(ED,JSON.parse(JSON.stringify(o)));return true};
const st=(t,e)=>{const d=$('#edSt');if(d){d.textContent=t;d.className=e?'e':''}};
const local=()=>{try{localStorage.setItem(LOCAL,JSON.stringify({quando,json:JSON.stringify(ED)}));return true}catch(e){return false}};
async function grava(){if(salvando){sujo=true;return}salvando=true;sujo=false;st('Salvando');const ok=local();
 if(db&&leu){try{await db.doc('projeto/edicao').set({quando,json:JSON.stringify(ED)});st('Salvo')}catch(e){st(ok?'Salvo só neste navegador. A cópia na nuvem falhou.':'Não consegui salvar. Tente de novo.',1)}}else st(ok?'Salvo neste navegador':'Não consegui salvar neste navegador.',!ok);
 salvando=false;if(sujo)grava()}
const agenda=()=>{quando=Date.now();st('Salvando');clearTimeout(tS);tS=setTimeout(grava,700)};
const HOST=window.HOST={vazio,poe,versoes:[],aba:'obj',guarda(a){des.push(a);if(des.length>150)des.shift();ref=[];agenda()},temDes:()=>des.length>0,temRef:()=>ref.length>0,
 anda(d){const de=d<0?des:ref,pa=d<0?ref:des;if(!de.length)return false;pa.push(JSON.stringify(ED));poe(JSON.parse(de.pop()));agenda();return true},
 async guardaVersao(nome){const q={nome,quando:Date.now(),json:JSON.stringify(ED)};if(db&&leu){try{const id='v'+q.quando;await db.doc('versoes/'+id).set(q);HOST.versoes.unshift({id,...q});return true}catch(e){return false}}HOST.versoes.unshift({id:'l'+q.quando,...q});return lv()},
 async apagaVersao(id){if(id[0]=='v'&&db){try{await db.doc('versoes/'+id).delete()}catch(e){return false}}HOST.versoes=HOST.versoes.filter(q=>q.id!=id);return id[0]=='v'||lv()},
 troca(e){monta(e,{...window.sede.vista,aba:HOST.aba})}};
const lv=()=>{try{localStorage.setItem(LOCAL+'-versoes',JSON.stringify(HOST.versoes.filter(q=>q.id[0]=='l')));return true}catch(e){return false}};
function limpa(){if(window.sede)window.sede.fim();if(ctl)ctl.abort();ctl=new AbortController();for(const s of ['#c','#joy']){const a=$(s),b=a.cloneNode(true);b.classList.remove('on');b.removeAttribute('width');b.removeAttribute('height');b.removeAttribute('style');a.replaceWith(b)}for(const s of ['#rotulos','#l0','#l1'])$(s).textContent='';document.body.classList.remove('editando','comGuia','comFicha');for(const s of ['#ed','#prop','#guia','#ficha','#visor','#legenda','#sobre','#lista'])$(s).hidden=true;for(const b of document.querySelectorAll('[data-cam],#bRX'))b.setAttribute('aria-pressed',false);$('#bGente').setAttribute('aria-pressed',true)}
let montou='';
function monta(e,volta){const m=$('#montando');if(volta)m.hidden=false;return new Promise(ok=>setTimeout(()=>{edita=e;limpa();let certo=true;
 const roda=()=>MONTA(ED,e,ctl.signal,volta);
 try{roda();montou=JSON.stringify(ED)}catch(x){console.error(x);certo=false;const ruim=JSON.stringify(ED);if(montou&&montou!=ruim){des.push(ruim);poe(JSON.parse(montou));limpa();try{roda();certo=true;alerta('A última mudança não pôde ser montada, então voltei para antes dela.')}catch(y){console.error(y)}}}
 if(certo){$('#bEd').onclick=$('#iniEd').onclick=()=>HOST.troca(true);if(e)st(quando?(db&&leu?'Salvo':'Salvo neste navegador'):'As mudanças são salvas sozinhas')}m.hidden=true;ok(certo)},volta?60:0))}
const alerta=t=>{const d=$('#dica');d.textContent=t;d.style.opacity=1;setTimeout(()=>d.style.opacity=0,8000)};
const falha=()=>{$('#carga').hidden=true;$('#notaIni').textContent='Não foi possível montar o 3D neste navegador. Recarregue a página ou abra num navegador com aceleração gráfica (WebGL) ligada.'};
const espera=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('tempo')),ms))]);
async function nuvem(){if(!window.claude||!window.claude.use)return null;const d=await window.claude.use('db');if(!d)return null;let s;for(let i=0;;i++){s=await d.doc('projeto/edicao').get();if(!s.metadata||!s.metadata.fromCache)break;if(i>9)throw Error('sem resposta');await new Promise(r=>setTimeout(r,1500))}db=d;
 try{const v=await d.collection('versoes').get();HOST.versoes=[...v.docs.map(q=>({id:q.id,...q.data()})).filter(q=>typeof q.json=='string').sort((a,b)=>b.quando-a.quando),...HOST.versoes.filter(q=>q.id[0]=='l')]}catch(e){}
 return s.exists?s.data():{quando:0}}
(async()=>{for(const s of ['#logo','#logo2'])$(s).src=LOGO_SRC;const bar=p=>$('#carga i').style.width=p+'%';if(!window.THREE)return falha();
 await new Promise(ok=>{const s=document.createElement('script');s.src='nomes.js';s.onload=s.onerror=ok;document.body.append(s)});poe(vazio());bar(20);
 try{const l=JSON.parse(localStorage.getItem(LOCAL)||'null');if(l&&poe(JSON.parse(l.json)))quando=l.quando;HOST.versoes=JSON.parse(localStorage.getItem(LOCAL+'-versoes')||'[]')}catch(e){}
 const aplica=d=>{if(d&&d.json&&d.quando>quando){try{if(poe(JSON.parse(d.json))){quando=d.quando;local();return true}}catch(e){}}return false};
 const pn=nuvem().then(d=>({d}),e=>({e}));let r=null;try{r=await espera(pn,7000)}catch(e){}bar(45);
 if(r){aplica(r.d);leu=!!r.d}
 // a nuvem respondeu tarde: nunca grava por cima do que está lá sem antes guardar uma cópia
 else{const base=quando;pn.then(async q=>{if(!q.d)return;const d=q.d;if(d.json&&d.quando>base){if(des.length){const v={nome:'Cópia da nuvem, antes das mudanças de agora',quando:d.quando,json:d.json};try{await db.doc('versoes/v'+d.quando).set(v);HOST.versoes.unshift({id:'v'+d.quando,...v})}catch(e){return}}else if(aplica(d)&&window.sede)HOST.troca(edita)}leu=true;if(des.length)grava()})}
 try{await Promise.race([document.fonts.load('600 40px "Space Grotesk"'),new Promise(r=>setTimeout(r,2500))])}catch(e){}bar(70);await new Promise(r=>setTimeout(r,60));
 if(!await monta(false,null)){montou='';poe(vazio());if(!await monta(false,null))return falha();alerta('Não consegui montar as mudanças salvas. Abri o projeto original.')}
})();
})();
