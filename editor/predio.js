// Gerado por monta.py a partir dos arquivos da navegação 3D. MONTA pode ser chamado de novo para reconstruir o prédio com as edições.
function MONTA(ED,EDITA,SINAL,VOLTA){
const addEventListener=(t,f,o)=>window.addEventListener(t,f,{...(o&&typeof o=='object'?o:{}),signal:SINAL});
// Dados tirados do Projeto de Rede R02 (22/12/2026). Metros. x: esquerda->direita, z: fundos->frente (0..15). n: 0 térreo, 1 = 2º andar
const SALAS=[
 {id:'refeitorio',nome:'Refeitório',n:0,r:[5.5,.15,14.8,4.15],area:'34,00 m²',uso:'5 mesas, bancada com pia, fogão e geladeira',pts:'1 TV',ir:[7.2,2.1,12,1.9]},
 {id:'servico',nome:'Área de serviço',n:0,r:[5.5,.15,6.8,2.2],area:'2,65 m²',uso:'Tanque',pts:'Sem ponto de rede',ir:[6.3,1.7,6.1,.3]},
 {id:'wcm',nome:'WC masculino',n:0,r:[.15,.15,3.7,3.35],area:'11,35 m²',uso:'3 cabines e 2 lavatórios',pts:'Sem ponto de rede',ir:[3,2.8,1,1]},
 {id:'wcf',nome:'WC feminino',n:0,r:[.15,3.5,3.7,6.7],area:'11,35 m²',uso:'3 cabines e 2 lavatórios',pts:'Sem ponto de rede',ir:[2.9,4,1,5.6]},
 {id:'pne',nome:'WC PNE',n:0,r:[3.85,.15,5.35,2.2],area:'3,05 m²',uso:'Banheiro acessível',pts:'Sem ponto de rede',ir:[4.8,1.9,4.3,.4]},
 {id:'circ0',nome:'Circulação dos WCs',n:0,r:[3.85,2.35,5.35,6.7],area:'6,50 m²',uso:'Acesso aos banheiros',pts:'Passagem da eletrocalha oeste',ir:[4.6,6.2,4.6,3]},
 {id:'reuniao',nome:'Reunião',n:0,r:[14.95,.15,18.9,4.15],area:'15,80 m²',uso:'Mesa para 6 pessoas',pts:'1 ponto de dados, 1 reserva e TV',ir:[15.7,3.3,18.5,1.7]},
 {id:'ti',nome:'TI e sala técnica',n:0,r:[19.05,.15,21.05,4.15],area:'8,00 m²',uso:'2 postos, racks de 48U e 24U, 2 nobreaks de 3 kVA e 2 ares',pts:'2 pontos de dados, TV e os racks que atendem o prédio inteiro',ir:[20.55,3.7,20.1,.6]},
 {id:'homologacao',nome:'Homologação',n:0,r:[21.2,.15,29.85,4.15],area:'34,60 m²',uso:'Bancada de 10 postos e 1 mesa em L',pts:'11 dados, 1 reserva, TV, impressora e Wi-Fi U6+',ir:[22.5,3.6,28.5,1.9]},
 {id:'atendimento',nome:'Atendimento',n:0,r:[24.7,6.95,29.85,8.95],area:'10,30 m²',uso:'Bancada com 4 postos separados por divisórias',pts:'4 dados e 1 reserva',ir:[24.9,8.6,28.6,7.3]},
 {id:'mkt',nome:'MKT / Comercial',n:0,r:[24.7,9.1,29.85,12.6],area:'18,00 m²',uso:'Ilha de 4 postos e 1 mesa em L',pts:'5 dados, 1 reserva, impressora e Wi-Fi U6+',ir:[24.4,12.1,28.4,10.6]},
 {id:'certificado',nome:'Certificado',n:0,r:[26.1,12.75,29.85,14.85],area:'7,85 m²',uso:'1 posto, com porta própria para a rua',pts:'1 ponto de dados',ir:[26.5,14.1,28.4,13.2]},
 {id:'auditorio',nome:'Auditório',n:0,r:[.15,6.85,6.45,14.85],area:'dentro do salão',uso:'Arquibancada de 6 níveis, poltronas e projetor ou painel de LED (a decidir)',pts:'2 dados, HDMI por HDBaseT e Wi-Fi U7 Pro',ir:[6.3,11.5,2.2,14]},
 {id:'recepcao',nome:'Recepção',n:0,r:[6.45,5.8,11.7,11.6],area:'dentro do salão',uso:'Sofá em U, poltrona e escaninhos com chave',pts:'Sem ponto de rede e sem TV',ir:[7.4,12,10,8]},
 {id:'entrada',nome:'Entrada',n:0,r:[6.45,11.6,13.2,14.85],area:'dentro do salão',uso:'Porta principal, mesa de sinuca e ponto eletrônico',pts:'Ponto eletrônico (dentro) e leitor facial (fora)',ir:[7.9,14.2,12,9]},
 {id:'helpdesk',nome:'Salão: Help Desk',n:0,r:[13.2,5.8,24.7,8.4],area:'254,85 m² (salão)',uso:'Bancada de 10 postos e 1 mesa em L',pts:'11 dados e 1 reserva',ir:[13,8.4,19,6.6]},
 {id:'service',nome:'Salão: Service',n:0,r:[13.2,8.4,24.7,11.2],area:'254,85 m² (salão)',uso:'Bancada de 10 postos e 1 mesa em L',pts:'11 dados e 1 reserva',ir:[13,11.1,19,9.4]},
 {id:'migracao',nome:'Salão: Migração',n:0,r:[13.2,11.2,26,14.85],area:'254,85 m² (salão)',uso:'Bancada de 10 postos e ilha de 4',pts:'14 dados, 2 reservas e impressora',ir:[13,14.2,19,12.3]},
 {id:'salao',nome:'Salão: circulação',n:0,r:[5.5,4.3,25.6,5.8],area:'254,85 m² (salão)',uso:'Passagem sob o mezanino, em frente às salas de vidro',pts:'Wi-Fi U7 Pro na parede, a 3 m',ir:[13.4,5,22,5.4]},
 {id:'escada2',nome:'Escada 02',n:0,r:[25.6,4.3,29.85,6.8],area:'8,85 m²',uso:'Ligação direta com o Desenvolvimento e as Diretorias',pts:'QD-1 no depósito embaixo da escada',ir:[25.2,4.9,28,4.9]},
 {id:'deposito2',nome:'Depósito (escada 02)',n:0,r:[26.05,5.7,29.85,6.8],area:'4,15 m²',uso:'Embaixo do segundo lance da escada 02',pts:'Quadro de energia QD-1',ir:[26.5,6.2,29,6.2]},
 {id:'deposito1',nome:'Depósito (escada 01)',n:0,r:[.15,6.85,6.3,8.2],area:'sob a arquibancada',uso:'Embaixo da escada 01 e da arquibancada',pts:'Sem ponto de rede',ir:[5.8,7.3,1.5,7.6]},
 {id:'livre',nome:'Área livre',n:0,r:[5.35,-4.1,15,0],area:'38,45 m²',uso:'Área externa coberta nos fundos, ligada ao Refeitório',pts:'Sem Wi-Fi; 4 tomadas externas',ir:[12.8,-3.2,7,-1.2]},
 {id:'treinamento',nome:'Reunião / Treinamento',n:1,r:[.15,.15,8.8,4.15],area:'34,65 m²',uso:'Bancada de 12 lugares e armário',pts:'1 dado, 1 reserva, TV e Wi-Fi 7 (U7 Pro) para as turmas',ir:[8,3.4,1,1.6]},
 {id:'dp',nome:'DP',n:1,r:[8.95,.15,14.1,4.15],area:'cerca de 20 m²',uso:'2 mesas em L',pts:'2 pontos de dados, um deles em caixa de piso',ir:[11,3.4,11.6,1.4]},
 {id:'financeiro',nome:'Financeiro',n:1,r:[14.25,.15,19.2,4.15],area:'19,75 m²',uso:'Ilha de 4 postos e 1 mesa em L',pts:'5 dados, 1 reserva, TV e impressora',ir:[15,3.6,18.4,1.3]},
 {id:'dev',nome:'Desenvolvimento',n:1,r:[19.35,.15,29.85,4.15],area:'42,00 m²',uso:'3 ilhas de 4 postos e 1 mesa em L',pts:'13 dados, 3 reservas, TV, impressora e Wi-Fi U6+',ir:[20.6,3.5,27.5,1.3]},
 {id:'dir3',nome:'Diretoria 03',n:1,r:[25.7,6.95,29.85,9.45],area:'10,4 m² (medido)',uso:'1 mesa em L e armário',pts:'1 dado e 1 reserva',ir:[26.5,8.9,29,7.6]},
 {id:'dir2',nome:'Diretoria 02',n:1,r:[25.7,9.6,29.85,12.05],area:'10,4 m² (medido)',uso:'1 mesa em L e armário, paredes de vidro',pts:'1 dado e 1 reserva',ir:[26.5,10.1,29,11.4]},
 {id:'dir1',nome:'Diretoria 01',n:1,r:[24.55,12.2,29.85,14.85],area:'13,8 m² (medido)',uso:'1 mesa em L e armário',pts:'1 dado e 1 reserva',ir:[25.2,13,29,14]},
 {id:'wc2',nome:'WC do 2º andar',n:1,r:[23.05,13.05,24.4,14.85],area:'2,45 m²',uso:'1 banheiro',pts:'Sem ponto de rede',ir:[23.5,13.5,24,14.7]},
 {id:'circ1',nome:'Circulação e mezanino',n:1,r:[.15,4.3,30,15],area:'58,90 m²',uso:'Corredor com vista para o salão e estar das diretorias',pts:'2 pontos de Wi-Fi U6+',ir:[12,5.2,19,9]}
];
// nº, x, z, nível, tipo, local, quantidade
const REDE=[
[1,16.8,7.05,0,'piso','Help Desk: bancada, 10 postos','10 + 1 reserva'],[3,22.35,6.3,0,'piso','Help Desk: mesa em L','1'],
[5,16.8,9.85,0,'piso','Service: bancada, 10 postos','10 + 1 reserva'],[7,22.35,9.1,0,'piso','Service: mesa em L','1'],
[8,16.8,12.65,0,'piso','Migração: bancada, 10 postos','10 + 1 reserva'],[10,22,12.65,0,'piso','Migração: ilha','4 + 1 reserva'],
[11,25.85,14.4,0,'imp','Migração: impressora','1'],[14,3,14.7,0,'dados','Auditório (+ HDMI até o projetor ou painel)','2'],
[15,18.8,1.5,0,'tv','Reunião: TV','1'],[16,18.8,2.9,0,'dados','Reunião: mesa','1 + 1 reserva'],[17,19.15,2.5,0,'tv','TI: TV','1'],
[18,19.15,3.7,0,'dados','TI: bancada','2'],[19,22.3,.25,0,'dados','Homologação: mesa em L','1'],[20,21.3,2.3,0,'imp','Homologação: impressora','1'],
[21,29.75,1.2,0,'tv','Homologação: TV','1'],[22,29.75,2.15,0,'dados','Homologação: bancada','10 + 1 reserva'],
[23,25.5,7.05,0,'dados','Atendimento: posto 1','1'],[24,26.75,7.05,0,'dados','Atendimento: posto 2','1'],[26,28,7.05,0,'dados','Atendimento: posto 3','1'],[27,29.25,7.05,0,'dados','Atendimento: posto 4','1 + 1 reserva'],
[28,25.9,10.85,0,'piso','MKT: ilha','4 + 1 reserva'],[29,29,12.5,0,'dados','MKT: mesa em L','1'],[31,28.5,9.2,0,'imp','MKT: impressora','1'],
[32,27.8,12.85,0,'dados','Certificado: 1 posto','1'],[33,10.2,4.05,0,'tv','Refeitório: TV','1'],
[34,12,4.4,0,'ap','Salão, lado norte: parede, 3 m','UniFi U7 Pro'],[35,6,14.75,0,'ap','Salão, auditório: parede, 3 m','UniFi U7 Pro'],
[36,25.5,3,0,'ap','Homologação: forro','UniFi U6+'],[37,27.3,9.7,0,'ap','MKT: forro','UniFi U6+'],
[60,10,14.75,0,'pe','Entrada: ponto eletrônico (dentro)','1'],[61,9.15,15.3,0,'pe','Entrada: leitor facial (fora)','1'],
[38,.25,1.3,1,'tv','Treinamento: TV','1'],[39,.25,2.2,1,'dados','Treinamento: instrutor','1 + 1 reserva'],[41,9.05,2.15,1,'dados','DP: posto 1','1'],
[42,13.8,2.15,1,'piso','DP: posto 2','1'],[43,15,1.4,1,'piso','Financeiro: mesa em L','1'],[44,19.1,1.1,1,'tv','Financeiro: TV','1'],
[45,19.1,2,1,'dados','Financeiro: ilha','4 + 1 reserva'],[46,19.1,3.3,1,'imp','Financeiro: impressora','1'],[47,19.45,1.3,1,'dados','Desenvolvimento: mesa em L','1'],
[48,22.95,1.4,1,'piso','Desenvolvimento: ilha 1','4 + 1 reserva'],[49,25.65,1.4,1,'piso','Desenvolvimento: ilha 2','4 + 1 reserva'],[50,28.35,1.4,1,'piso','Desenvolvimento: ilha 3','4 + 1 reserva'],
[51,19.45,2.3,1,'tv','Desenvolvimento: TV','1'],[52,29.1,4.05,1,'imp','Desenvolvimento: impressora','1'],[53,28.5,7.05,1,'dados','Diretoria 03','1 + 1 reserva'],
[54,28.5,11.3,1,'piso','Diretoria 02','1 + 1 reserva'],[55,28.5,13.7,1,'piso','Diretoria 01','1 + 1 reserva'],
[56,4.4,3.1,1,'ap','Treinamento: forro','UniFi U7 Pro'],[57,13,4.9,1,'ap','Circulação: forro','UniFi U6+'],[58,25.6,3.1,1,'ap','Desenvolvimento: forro','UniFi U6+'],[59,24.8,11,1,'ap','Circulação das diretorias: forro','UniFi U6+']];
const RAIO_AP={34:7,35:7,36:6,37:6,56:7,57:6,58:6,59:6};
// nº, x, z, direção, ângulo, alcance, modelo, cobertura, grupo
const CAM=[
[1,6.6,4.42,[1,1],95,10,'VIP 3430 D IA','Recepção e bancadas','int'],[2,.65,14.1,[1,-1],95,10,'VIP 3430 D IA','Auditório e recepção','int'],
[3,22.6,5.85,[-1,1],95,10,'VIP 3430 D IA','Help Desk e Service (pilar)','int'],[4,25.8,14,[-1,-1],95,10,'VIP 3430 D IA','Migração e corredor da escada 02','int'],
[5,.2,15.1,[1,1],88,16,'VIP 3830 IA (8 MP)','Frente: canto esquerdo e porta principal','frente'],[6,9.55,15.1,[1,.78],78,13,'VIP 3430 B IA','Frente: da porta para a câmera 7','frente'],
[7,21.65,15.1,[-1,1],95,10,'VIP 3430 D IA','Frente: fachada central','frente'],[8,29.8,15.1,[-1,1],95,10,'VIP 3430 D IA','Frente: canto direito e Certificado','frente'],
[9,.2,-.1,[1,-1],95,10,'VIP 3430 D IA','Fundos: canto esquerdo','fundos'],[10,5.65,-.1,[1,-1],95,10,'VIP 3430 D IA','Área livre: lado esquerdo','fundos'],
[11,14.7,-.1,[-1,-1],95,10,'VIP 3430 D IA','Área livre: lado direito','fundos'],[12,29.8,-.1,[-1,-1],88,16,'VIP 3830 IA (8 MP)','Fundos: da Homologação à Reunião','fundos'],
[13,-.1,.95,[-.63,.77],78,13,'VIP 3430 B IA','Lateral esquerda: dos fundos para a frente','lat'],[14,30.1,.95,[.63,.77],78,13,'VIP 3430 B IA','Lateral direita: dos fundos para a frente','lat'],
[15,-.1,14,[-.63,-.77],78,13,'VIP 3430 B IA','Lateral esquerda: da frente para os fundos','lat'],[16,30.1,14,[.63,-.77],78,13,'VIP 3430 B IA','Lateral direita: da frente para os fundos','lat']];
// Folha 1. nº, px, py na folha, tipo, local, qtd. (40,5 px por metro)
const ELET_PX=[
[1,741,569,'piso','Help Desk: bancada','10 tomadas'],[3,965,539,'piso','Help Desk: mesa em L','3 tomadas'],[5,741,683,'piso','Service: bancada','10 tomadas'],[7,965,652,'piso','Service: mesa em L','3 tomadas'],
[8,741,796,'piso','Migração: bancada','10 tomadas'],[10,951,796,'piso','Migração: ilha','4 tomadas'],[11,1108,867,'par','Migração: impressora','2 tomadas'],[12,533,636,'par','Recepção: escaninho','1 tomada'],
[14,182,882,'par','Auditório: PC e apoio','2 tomadas'],[15,182,688,'ded','Auditório: projetor no alto (se for a opção)','1 tomada'],[16,824,344,'tv','Reunião: TV','2 tomadas'],[17,824,401,'par','Reunião: mesa','4 tomadas'],
[18,836,385,'tv','TI: TV','2 tomadas'],[19,836,433,'par','TI: bancada','2 tomadas'],[20,887,293,'ded','TI: 2 nobreaks de 3 kVA, 20 A cada','2 circuitos'],[21,908,360,'ded','TI: 2 ares-condicionados','2 circuitos'],
[22,963,293,'par','Homologação: mesa em L','3 tomadas'],[23,921,377,'par','Homologação: impressora','2 tomadas'],[24,1266,332,'tv','Homologação: TV','2 tomadas'],[25,1266,371,'par','Homologação: bancada','10 tomadas'],
[26,1093,569,'par','Atendimento: posto 1','1 tomada'],[27,1144,569,'par','Atendimento: posto 2','1 tomada'],[28,1169,569,'tv','Atendimento: TV','2 tomadas'],[29,1194,569,'par','Atendimento: posto 3','1 tomada'],[30,1245,569,'par','Atendimento: posto 4','1 tomada'],
[31,1109,723,'piso','MKT: ilha','4 tomadas'],[32,1235,790,'par','MKT: mesa em L','3 tomadas'],[33,1266,688,'tv','MKT: TV','2 tomadas'],[34,1206,655,'par','MKT: impressora','2 tomadas'],[35,1186,806,'par','Certificado: 1 posto','1 tomada'],
[36,474,446,'tv','Refeitório: TV','2 tomadas'],[37,656,324,'pia','Refeitório: fogão e bancada','2 tomadas'],[38,656,365,'ded','Refeitório: micro-ondas, 20 A','1 tomada'],[39,656,429,'pia','Refeitório: geladeira','1 tomada'],
[40,336,324,'pia','Área de serviço','1 tomada'],[41,208,352,'pia','WC masculino: lavatório','1 tomada'],[42,208,494,'pia','WC feminino: lavatório','1 tomada'],[43,220,360,'pia','PNE: lavatório','1 tomada'],
[44,405,460,'par','Salão: limpeza','2 tomadas'],[45,547,882,'par','Salão: limpeza','2 tomadas'],[67,235,882,'ded','Auditório: painel de LED (se for a opção)','1 circuito'],[68,640,293,'ar','Refeitório: ar','1 circuito'],[69,669,365,'ar','Reunião: ar','1 circuito'],
[70,1227,293,'ar','Homologação: ar','1 circuito'],[71,1266,608,'ar','Atendimento: ar','1 circuito'],[72,1266,729,'ar','MKT: ar','1 circuito'],[73,1266,842,'ar','Certificado: ar','1 circuito'],
[82,466,460,'ar','Salão: ar 1, piso-teto','1 circuito'],[83,70,790,'ar','Salão: ar 2, piso-teto (auditório)','1 circuito'],[84,608,882,'ar','Salão: ar 3, piso-teto','1 circuito'],[85,935,882,'ar','Salão: ar 4, piso-teto','1 circuito'],
[86,466,882,'par','Entrada: ponto eletrônico e leitor facial','2 tomadas'],[87,350,278,'ext','Área livre: parede, lado esquerdo','2 tomadas'],[88,643,278,'ext','Área livre: parede, lado direito','2 tomadas']];
const ELET_PX2=[
[46,212,1064,'piso','Treinamento: 12 mesas, 1 por mesa','12 tomadas'],[47,70,1028,'tv','Treinamento: TV','2 tomadas'],[48,70,993,'par','Treinamento: instrutor','2 tomadas'],[50,424,1064,'par','DP: mesa em L 1','3 tomadas'],
[51,619,1064,'piso','DP: mesa em L 2','3 tomadas'],[52,668,1033,'piso','Financeiro: mesa em L','3 tomadas'],[53,836,1021,'tv','Financeiro: TV','2 tomadas'],[54,836,1057,'par','Financeiro: ilha','4 tomadas'],[55,836,1109,'par','Financeiro: impressora','2 tomadas'],
[56,848,1028,'par','Desenvolvimento: mesa em L','3 tomadas'],[57,990,1033,'piso','Desenvolvimento: ilha 1','4 tomadas'],[58,1099,1033,'piso','Desenvolvimento: ilha 2','4 tomadas'],[59,1208,1033,'piso','Desenvolvimento: ilha 3','4 tomadas'],
[60,848,1069,'tv','Desenvolvimento: TV','2 tomadas'],[61,1239,1138,'par','Desenvolvimento: impressora','2 tomadas'],[62,1214,1262,'par','Diretoria 03: mesa em L','3 tomadas'],[63,1214,1433,'piso','Diretoria 02: mesa em L','3 tomadas'],[64,1214,1531,'piso','Diretoria 01: mesa em L','3 tomadas'],
[65,1045,1519,'pia','WC do 2º andar: lavatório','1 tomada'],[66,1049,1472,'par','Circulação: limpeza','2 tomadas'],[74,182,986,'ar','Treinamento: ar','1 circuito'],[75,424,1109,'ar','DP: ar 1','1 circuito'],[76,583,986,'ar','DP: ar 2, acima da janela','1 circuito'],
[77,836,988,'ar','Financeiro: ar','1 circuito'],[78,1266,1077,'ar','Desenvolvimento: ar','1 circuito'],[79,1133,1262,'ar','Diretoria 03: ar','1 circuito'],[80,1266,1397,'ar','Diretoria 02: ar acima da janela','1 circuito'],[81,1060,1523,'ar','Diretoria 01: ar','1 circuito'],
[90,235,986,'par','Treinamento: parede dos fundos','2 tomadas'],[91,70,1118,'par','Treinamento: parede lateral','2 tomadas']];
const ELET=[...ELET_PX.map(p=>[p[0],(p[1]-61)/40.5,(p[2]-284)/40.5,0,p[3],p[4],p[5]]),...ELET_PX2.map(p=>[p[0],(p[1]-61)/40.5,(p[2]-977)/40.5,1,p[3],p[4],p[5]])];
const RACK1={48:'Painel de escovas',47:'PP-01',46:'-',45:'SW-ACC-01  48G PoE',44:'-',43:'PP-02',42:'PP-03',41:'-',40:'SW-ACC-02  48G',39:'-',38:'PP-04',37:'PP-05',36:'-',35:'SW-ACC-03  48G',34:'-',33:'PP-06',32:'PP-07',31:'-',30:'SW-ACC-04  48G',29:'-',28:'PP-08',26:'PP-CFTV',25:'-',24:'SW-CFTV  24G PoE',22:'SW-CORE  10G',21:'-',20:'OPNsense + 4 ONTs',19:'='};
const RACK2={24:'-',23:'Servidor 01',22:'=',21:'Servidor 02',20:'=',18:'NAS / storage',17:'=',15:'NVR iNVD 7232 FT',14:'=',13:'KVM'};
// Rotas da folha de rede: [nível, y, tipo, [pontos x,z]]
const ROTAS=[
[0,2.82,'calha',[[20.55,1],[20.55,3.98],[5.6,3.98],[5.6,4.2],[.3,4.2]]],[0,2.82,'calha',[[20.55,3.98],[24.55,3.98],[29.7,3.98],[29.7,.4]]],[0,2.82,'calha',[[24.55,3.98],[24.55,14.7]]],[0,2.82,'calha',[[24.55,13.9],[29.6,13.9]]],
[0,.06,'piso',[[20.4,4],[20.4,14.75],[.3,14.75]]],[0,.06,'piso',[[20.4,7.05],[16.8,7.05]]],[0,.06,'piso',[[20.4,7.05],[22.3,7.05],[22.3,6.3]]],[0,.06,'piso',[[20.4,9.85],[16.8,9.85]]],[0,.06,'piso',[[20.4,9.85],[25.9,9.85],[25.9,10.85]]],[0,.06,'piso',[[20.4,12.65],[16.8,12.65]]],[0,.06,'piso',[[20.4,12.65],[22,12.65]]],
[1,2.82,'calha',[[20.4,4],[20.4,4.7],[.4,4.7]]],[1,2.82,'calha',[[20.4,4.7],[24.8,4.7],[24.8,14.6]]],
[1,.06,'piso',[[13.8,4.7],[13.8,2.15]]],[1,.06,'piso',[[15,4.7],[15,1.4]]],[1,.06,'piso',[[22.95,4.7],[22.95,1.4]]],[1,.06,'piso',[[25.65,4.7],[25.65,1.4]]],[1,.06,'piso',[[28.35,4],[28.35,1.4]]],[1,.06,'piso',[[24.8,11.3],[28.5,11.3]]],[1,.06,'piso',[[24.8,13.7],[28.5,13.7]]]];
// Passeio guiado: destino [x,z,nível], olhar para [x,z,altura], texto
const TOUR=[
 {t:'A nova sede',p:[10.6,32.5,0],o:[14.6,15,3.6],x:'776,80 m² em dois pavimentos. A fachada combina chapa metálica, um pórtico escuro sobre a entrada, um volume de pedra e o pano de vidro protegido pelo brise com o letreiro da Atual.'},
 {t:'Entrada',p:[8,13.4,0],o:[12,9,1.6],x:'A equipe passa pelo leitor facial do lado de fora e pelo ponto eletrônico do lado de dentro, cada um com seu ponto de rede.'},
 {t:'Recepção',p:[7.2,11.9,0],o:[10.3,8,.9],x:'Sofá em U, poltrona e escaninhos com chave. Ao lado fica a mesa de sinuca.'},
 {t:'Auditório',p:[6.2,12.3,0],o:[2.4,8.8,1.3],x:'Uma arquibancada de seis níveis encaixada na escada 01, de frente para a parede da frente. A projeção ainda será decidida: projetor ou painel de LED.'},
 {t:'Salão de operações',p:[13,11.2,0],o:[19.5,8.5,1],x:'Help Desk, Service e Migração lado a lado: três bancadas de 10 postos, duas mesas em L e uma ilha de quatro. A rede e a energia sobem pelo piso.'},
 {t:'Atendimento e MKT',p:[24.2,9.6,0],o:[28.6,9.4,1],x:'O Atendimento tem quatro postos com divisórias. O MKT / Comercial tem uma ilha de quatro e uma mesa em L, separados por um pano de vidro.'},
 {t:'Homologação',p:[22.3,3.5,0],o:[28,1.9,1],x:'34,60 m², com bancada de 10 postos e mesa em L. São 15 enlaces de rede, contando a TV, a impressora e o Wi-Fi.'},
 {t:'TI: o coração da rede',p:[20.6,3.8,0],o:[19.95,1.7,1.05],x:'É aqui que o Breno cuida da tecnologia da empresa. Tudo sai daqui: 140 enlaces, 3 km de cabo Cat6, racks de 48U e 24U e 4 links de internet. O cabo mais longo tem 44,7 m, metade do limite da norma.'},
 {t:'Sala de reunião',p:[15.5,3.6,0],o:[18.4,1.8,1],x:'Mesa para seis, TV na parede e divisória de vidro para o salão.'},
 {t:'Refeitório',p:[7.3,2.2,0],o:[13,2,1],x:'34 m², cinco mesas, bancada, fogão e geladeira. A porta de correr abre para a área livre.'},
 {t:'Área livre',p:[12.6,-3,0],o:[8,-.8,1.2],x:'38,45 m² nos fundos do prédio, sob a cobertura desenhada na planta e acompanhados por duas câmeras.'},
 {t:'Mezanino',p:[12.5,5.15,1],o:[18.5,10.5,-.8],x:'No 2º andar, a circulação corre ao longo do vazio do salão. Daqui dá para ver toda a operação.'},
 {t:'Reunião e Treinamento',p:[7.9,3.3,1],o:[1.5,1.8,1],x:'Doze lugares para turmas. É a única área de alta densidade, por isso recebe um access point Wi-Fi 7.'},
 {t:'Financeiro',p:[14.9,3.5,1],o:[18.4,1.5,1],x:'Ilha de quatro, mesa em L, TV e impressora, com vidro voltado para o corredor.'},
 {t:'Desenvolvimento',p:[20.7,3.4,1],o:[27,1.4,1],x:'A maior sala do 2º andar, com 42 m²: três ilhas de quatro postos e uma mesa em L, junto à fachada de vidro dos fundos.'},
 {t:'Diretorias',p:[25.1,12.75,1],o:[28.9,13.9,1],x:'São três salas com divisórias de vidro, ligadas por um estar com vista para o salão. Esta é a Diretoria 01, a maior, com 13,8 m². Fim do passeio: agora explore no seu ritmo.'}
];
// Área que cada access point atende, segundo a seção 8.2 do projeto. Mesma cor no ponto, no cabo e no piso
const ZONA={
 34:{cor:'#3d9bff',por:1,sw:1,nome:'Salão',at:'Salão (lado norte), Help Desk e Service. O sinal também chega em parte ao Refeitório',r:[[5.5,4.3,25.6,5.8],[13.2,5.8,24.55,11.2]]},
 35:{cor:'#b07cff',sw:2,nome:'Auditório',at:'Auditório, Recepção e Entrada',r:[[.15,6.85,6.45,14.85],[6.45,5.8,13.2,14.85]]},
 36:{cor:'#2fd08a',sw:3,nome:'Homologação',at:'Homologação, TI e Reunião',r:[[14.95,.15,18.9,4.15],[19.05,.15,21.05,4.15],[21.2,.15,29.85,4.15]]},
 37:{cor:'#ff9d3d',sw:4,nome:'MKT',at:'MKT / Comercial, Atendimento, Certificado e Depósito. Também ajuda a Migração',r:[[24.7,6.95,29.85,8.95],[24.7,9.1,29.85,12.6],[26.1,12.75,29.85,14.85],[26.05,5.7,29.85,6.8]]},
 56:{cor:'#3d9bff',sw:5,nome:'Treinamento',at:'Reunião / Treinamento, com até 12 notebooks e celulares em turma',r:[[.15,.15,8.8,4.15]]},
 57:{cor:'#b07cff',sw:6,nome:'Circulação',at:'DP, Financeiro e mezanino. Também ajuda o vazio do salão',r:[[8.95,.15,14.1,4.15],[14.25,.15,19.2,4.15],[.15,4.3,25.55,5.75]]},
 58:{cor:'#2fd08a',sw:7,nome:'Desenvolvimento',at:'Desenvolvimento e escada 02',r:[[19.35,.15,29.85,4.15],[25.65,4.3,29.85,6.8]]},
 59:{cor:'#ff9d3d',sw:8,nome:'Diretorias',at:'Diretorias 01, 02 e 03 e WC do 2º andar',r:[[25.7,6.95,29.85,9.45],[25.7,9.6,29.85,12.05],[24.55,12.2,29.85,14.85],[23.05,13.05,24.4,14.85],[23.05,5.8,25.55,12.05]]}};
const ZONA_MEDIR=[13.2,11.2,24.55,14.85],ZONA_SEM=[[5.5,.15,14.8,4.15],[5.35,-4.1,15,0]];
// Capítulos do guia de instalações
const GUIA={
 geral:{t:'Como funciona',liga:['rede','wifi','cftv','elet','ded'],passos:[
  ['A internet chega na TI','São 4 links de internet. Se um cair, os outros assumem sozinhos.','rack'],
  ['O firewall protege','Todo o tráfego passa por ele antes de entrar na rede. Fica no Rack 01.','rack'],
  ['Os switches distribuem','O switch central liga, a 10 Gbps, os servidores e os outros switches: 4 para os andares e 1 só para as câmeras.','rack'],
  ['Cada ponto tem o seu cabo','São 140 cabos, todos saindo da TI. No térreo vão pelo forro ou por dentro do piso. Para o 2º andar, sobem pela parede da TI.','rede'],
  ['O cabo chega ao equipamento','Computador, TV, impressora, Wi-Fi ou câmera. O Wi-Fi e as câmeras recebem até a energia pelo cabo de rede.','wifi'],
  ['A energia vem de dois quadros','QD-1, no depósito da escada 02, atende o térreo. QD-2, ao lado da mesma escada, atende o 2º andar.','elet']]},
 rede:{t:'Rede',liga:['rede'],x:'Todo cabo começa no Rack 01, na sala de TI, e vai direto até um ponto, sem emenda. São 116 cabos para computadores, reservas, TVs, impressoras e controle de acesso.',leg:[['#0f5f4b','Caixa no piso'],['#00a985','Tomada na parede'],['#7f3fa0','TV'],['#d88000','Impressora'],['#c62a2a','Ponto eletrônico e leitor facial']]},
 wifi:{t:'Wi-Fi',liga:['wifi','zonas'],bt:[['zonas','Área atendida'],['alcwifi','Raio estimado'],['wifi','Cabos']],x:'São 8 roteadores (access points), 4 em cada andar. A cor do piso mostra quem atende cada sala. Um só cabo leva rede e energia até cada um.',leg:[['h1','Migração: atendida de longe, medir o sinal depois da obra'],['h2','Refeitório e área livre: sem Wi-Fi próprio, por decisão do projeto']],nota:'O projeto não diz quem atende os WCs do térreo, por isso ficam sem cor.'},
 cftv:{t:'Câmeras',liga:['cftv','alccam'],bt:[['alccam','Área vista'],['cftv','Cabos']],x:'São 16 câmeras: 4 no salão, 4 na frente, 4 nos fundos e 4 nas laterais. Nenhuma fica dentro das salas. Um só cabo leva a energia e traz a imagem, gravada por 30 dias no Rack 02.',leg:[['#c62a2a','Área interna'],['#1d62cc','Frente'],['#d88000','Fundos'],['#7a35a5','Laterais']]},
 elet:{t:'Energia',liga:['elet','ded'],bt:[['elet','Tomadas'],['ded','Ar e dedicados']],x:'São 179 tomadas, cada uma marcada em amarelo, e 23 circuitos só para ar-condicionado e equipamentos pesados. Cada mesa tem 1 tomada para o no-break. As mesas em L têm 3.',leg:[['#0f5f4b','Vem do piso até a mesa'],['#1d62cc','Parede, a 0,35 m'],['#7f3fa0','TV, a 1,60 m'],['#d88000','Pia e bancada, a 1,10 m'],['#744a26','Ar-condicionado'],['#c62a2a','Circuito dedicado'],['#c72f83','Área externa']]}};

/* edições feitas nos dados: pontos, salas e textos */
const MOV={rede:new Set(),cam:new Set(),elet:new Set()},ORIG_P={},ORIG_S={},ORIG_T=TOUR.map(t=>({...t}));for(const e of REDE)ORIG_P['rede:'+e[0]]=e.slice();for(const e of ELET)ORIG_P['elet:'+e[0]]=e.slice();for(const e of CAM)ORIG_P['cam:'+e[0]]=e.slice();for(const s of SALAS)ORIG_S[s.id]={...s};
{const ap=(lista,k,f)=>{for(const id in ED.pontos){const [c,q]=id.split(':');if(c!=k)continue;const m=ED.pontos[id],n=+q;let e=lista.find(e=>e[0]==n);if(m.apagado){if(e)lista.splice(lista.indexOf(e),1);continue}if(!e){if(!m.novo)continue;e=f(n,m);lista.push(e)}if(m.x!=null&&(e[1]!=m.x||e[2]!=m.z||m.novo)){e[1]=m.x;e[2]=m.z;MOV[k].add(n)}if(k=='rede'){if(m.nome)e[5]=m.nome;if(m.qtd)e[6]=m.qtd;if(e[4]=='ap'){if(m.atende&&ZONA[n])ZONA[n].at=m.atende;if(m.raio)RAIO_AP[n]=+m.raio}}if(k=='elet'){if(m.nome)e[5]=m.nome;if(m.qtd)e[6]=m.qtd}if(k=='cam'){if(m.nome)e[7]=m.nome;if(m.dir!=null){const a=m.dir*Math.PI/180;e[3]=[Math.sin(a),Math.cos(a)];}if(m.ang)e[4]=+m.ang;if(m.alc)e[5]=+m.alc}}};
 const CZ=['#3d9bff','#b07cff','#2fd08a','#ff9d3d','#ff6f91','#4fd6e0'];
 ap(REDE,'rede',(n,m)=>{if(m.tipo=='ap'){ZONA[n]={cor:CZ[n%6],sw:null,nome:m.nome||'novo',at:m.atende||'A definir',r:[]};RAIO_AP[n]=6}return[n,m.x,m.z,m.n,m.tipo,m.nome||'Novo ponto',m.qtd||(m.tipo=='ap'?'UniFi U6+':'1')]});
 ap(ELET,'elet',(n,m)=>[n,m.x,m.z,m.n,m.tipo,m.nome||'Nova tomada',m.qtd||(m.tipo=='ar'?'1 circuito':'1 tomada')]);
 ap(CAM,'cam',(n,m)=>[n,m.x,m.z,[0,1],95,10,'VIP 3430 D IA',m.nome||'Nova câmera',m.x>0&&m.x<30&&m.z>0&&m.z<15?'int':m.z>=15?'frente':m.z<=0?'fundos':'lat']);
 for(const id in ED.salas){const m=ED.salas[id];let i=SALAS.findIndex(s=>s.id==id);if(m.apagado){if(i>=0)SALAS.splice(i,1);continue}if(i<0){if(!m.novo)continue;SALAS.unshift({id,nome:'Nova sala',n:m.n,r:m.r,area:'',uso:'',pts:'',ir:[0,0,0,0]});i=0}const s=SALAS[i];for(const k of ['nome','uso','pts','r'])if(m[k]!=null)s[k]=m[k];if(m.r){s.area=((m.r[2]-m.r[0])*(m.r[3]-m.r[1])).toFixed(2).replace('.',',')+' m²';const cx=(m.r[0]+m.r[2])/2,cz=(m.r[1]+m.r[3])/2;s.ir=[cx,m.r[3]-.5,cx,cz]}}
 for(const i in ED.textos)if(TOUR[i]){if(ED.textos[i].t)TOUR[i].t=ED.textos[i].t;if(ED.textos[i].x)TOUR[i].x=ED.textos[i].x}}
// Constrói o prédio a partir das medidas da planta. Uma unidade = 1 metro.
const PLAT=8.6,DG=3.2/19,H=3.2, TOPO=6.1, FORRO=2.7, LAJE=2.95;
const T=THREE,monitores=[[],[],[],[]],cadeiras=[],banquetas=[],teclados=[],quadros=[], solidos=[[],[]], opacos=[[],[]], moveisAO=[[],[]], janelas=[[],[]], lampadas=[[],[]], pisos=[];
const HP=Math.PI/2,cena=new T.Scene();
const G={terreo:new T.Group(),teto0:new T.Group(),sup:new T.Group(),teto1:new T.Group(),fora:new T.Group(),alto:new T.Group()};
Object.values(G).forEach(g=>cena.add(g));
const uni={uL:{value:null},uA:{value:null},uAmb:{value:new T.Color(.3,.3,.3)},uLamp:{value:new T.Color(1,1,1)},uDia:{value:new T.Color(1,1,1)},uFora:{value:new T.Color(1,1,1)},uRX:{value:0}};

/* ---------- texturas desenhadas ---------- */
function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/rep,1/rep)}return t}
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
function ruido(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}}
const TX=window.__TX||(window.__TX={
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
});sem=4242;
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
function W_(n,x1,z1,x2,z2,o={}){const b=n*H,y0=o.y0??b,y1=o.y1??(n?TOPO:LAJE);cx(gr(n),o.m||'parede',x1,y0,z1,x2,y1,z2);
 if(y0<b+1.2&&!o.livre){solidos[n].push([x1,z1,x2,z2,y0,y1]);if(y1>b+1.6)opacos[n].push([x1,z1,x2,z2])}}
function V_(n,x1,z1,x2,z2,o={}){const b=n*H,y0=o.y0??b,y1=o.y1??(b+FORRO),g=o.g||gr(n),hor=x2-x1>z2-z1,L=hor?x2-x1:z2-z1,cz=(z1+z2)/2,cx0=(x1+x2)/2,e=.025,pv=o.passo||1.25;
 if(hor)cx(g,'vidro',x1,y0,cz-.006,x2,y1,cz+.006);else cx(g,'vidro',cx0-.006,y0,z1,cx0+.006,y1,z2);
 const nn=Math.max(1,Math.round(L/pv));for(let i=0;i<=nn;i++){const t=(hor?x1:z1)+Math.min(L-.04,Math.max(0,i*L/nn-.02));hor?cx(g,'perfil',t,y0,cz-e,t+.04,y1,cz+e):cx(g,'perfil',cx0-e,y0,t,cx0+e,y1,t+.04)}
 for(const y of [y0,y1-.05,...(o.trav||[])])hor?cx(g,'perfil',x1,y,cz-e,x2,y+.05,cz+e):cx(g,'perfil',cx0-e,y,z1,cx0+e,y+.05,z2);
 if(y0<b+1.2)solidos[n].push([x1,z1,x2,z2,y0,y1]);
 if(o.acima!==false&&y1<(n?TOPO:LAJE)-.05)cx(g,'parede',x1,y1,z1,x2,n?TOPO:LAJE,z2);
 if(o.jan)janelas[n].push([x1,z1,x2,z2,...o.jan])}
// parede externa com janela: peitoril e verga
function J_(n,x1,z1,x2,z2,p,v,jan){const b=n*H;W(n,x1,z1,x2,z2,{y0:b,y1:b+p,livre:true,m:'ext'});solidos[n].push([x1,z1,x2,z2,b,b+v]);V(n,x1,z1,x2,z2,{y0:b+p,y1:b+v,acima:false,passo:1,jan});W(n,x1,z1,x2,z2,{y0:b+v,y1:n?TOPO:H,livre:true,m:'ext'})}
function vao_(n,x1,z1,x2,z2,o={}){cx(gr(n),o.m||'parede',x1,n*H+(o.h||2.12),z1,x2,o.y1??(n?TOPO:LAJE),z2)}
function P2_(n,x,z,dx,dz,o={}){const b=n*H,L=.8,y=b+2.1;const m=em(x,b,z,Math.atan2(-dz,dx));cx(gr(n),o.m||'porta',0,.01,-.02,L,2.1,.02,m);cx(gr(n),'metal',L-.14,1,-.06,L-.04,1.03,.06,m)}

/* ---------- objetos editáveis: cada chamada que desenha algo vira um objeto com identidade ---------- */
const ELS=[],DEF={},contaEl={},PECAS=[],RECT=new Set(['W','V','J','vao','guarda','mesa','bancada','arm','parede','vidro']);let prof=0;
const VIDROS=new Set(['vidro','vidroF','guarda']);
function hashS(t){let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%2147483647;return h||7}
const num3=a=>typeof a=='number'?+a.toFixed(3):a&&typeof a=='object'?JSON.stringify(a):a;
function el(tipo,nome,n,args,f){if(prof)return f(args);const b=tipo+':'+args.map(num3).join(','),c=contaEl[b]=(contaEl[b]||0)+1;poeEl({id:b+(c>1?'#'+c:''),tipo,nome,n,args,f})}
const grupo=(nome,n,f)=>el('G',nome,n,[nome],f);
function poeEl(e){DEF[e.id]=e;ELS.push(e);capta(e);devolve(e,!EDITA);return e}
const listasEl=()=>[solidos[0],solidos[1],opacos[0],opacos[1],moveisAO[0],moveisAO[1],janelas[0],janelas[1],lampadas[0],lampadas[1],cadeiras,banquetas,...monitores,teclados,quadros];
// roda a função do objeto e recolhe tudo o que ela desenhou
function capta(e){const m=ED.obj[e.id]||{},guardaSem=sem;sem=hashS(e.id);
 const L=listasEl(),l0=L.map(a=>a.length),k0={},g0={};for(const k in lote)k0[k]=[lote[k].p.length,lote[k].u.length];for(const g in G)g0[g]=G[g].children.length;
 let a=e.args.slice();if(m.r&&RECT.has(e.tipo))a.splice(1,4,...m.r);if(m.txt!=null&&e.tipo=='placa')a[1]=m.txt;
 prof++;try{e.f(a)}finally{prof--;sem=guardaSem}
 const c=e.cap={lote:[],listas:L.map((v,i)=>v.splice(l0[i])),filhos:[]};
 for(const k in lote){const b=lote[k],s=k0[k]||[0,0];if(b.p.length>s[0])c.lote.push({g:b.g,m:b.m,p:b.p.splice(s[0]),n:b.n.splice(s[0]),u:b.u.splice(s[1])})}
 for(const g in G)for(const o of G[g].children.slice(g0[g])){G[g].remove(o);c.filhos.push([g,o])}
 c.listas[10].forEach((q,i)=>q.chave=e.id+'/'+i);c.listas[11].forEach((q,i)=>q.chave=e.id+'/'+i);c.listas[16].forEach((q,i)=>q.chave=e.id+'/'+i);
 e.c=e.args2=null;const B=caixaEl(e);e.c=[(B[0]+B[3])/2,(B[2]+B[5])/2];e.dim=[B[3]-B[0],B[4]-B[1],B[5]-B[2]];transf(e,m);if(m.cor)pinta(e,m.cor);e.cx3=caixaEl(e)}
function caixaEl(e){const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],p=(x,y,z)=>{if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(z<b[2])b[2]=z;if(x>b[3])b[3]=x;if(y>b[4])b[4]=y;if(z>b[5])b[5]=z};
 for(const l of e.cap.lote)for(let i=0;i<l.p.length;i+=3)p(l.p[i],l.p[i+1],l.p[i+2]);const L=e.cap.listas;for(const q of [...L[10],...L[11]]){p(q[0]-.24,q[1],q[2]-.24);p(q[0]+.24,q[1]+.95,q[2]+.24)}for(let i=12;i<17;i++)for(const q of L[i]){p(q[0]-.2,q[1],q[2]-.2);p(q[0]+.2,q[1]+.4,q[2]+.2)}
 for(const [,o] of e.cap.filhos){o.updateMatrix();const g=o.geometry;g.computeBoundingBox();const t=g.boundingBox.clone().applyMatrix4(o.matrix);p(t.min.x,t.min.y,t.min.z);p(t.max.x,t.max.y,t.max.z)}
 if(b[0]>1e8)return[0,0,0,0,0,0];return b}
// mover, girar e mudar de tamanho em volta do centro
function transf(e,m){const dx=m.dx||0,dz=m.dz||0,ry=(m.ry||0)*Math.PI/180,sx=m.sx||1,sy=m.sy||1,sz=m.sz||1,C=e.c,by=e.n*H,co=Math.cos(ry),si=Math.sin(ry);
 e.tp=(x,z)=>{x=(x-C[0])*sx;z=(z-C[1])*sz;return[C[0]+dx+x*co+z*si,C[1]+dz-x*si+z*co]};e.giro=ry;
 if(!dx&&!dz&&!ry&&sx==1&&sy==1&&sz==1)return;const fy=y=>(y-by)*sy+by,r=(x,z)=>[x*co+z*si,-x*si+z*co];
 for(const l of e.cap.lote)for(let i=0;i<l.p.length;i+=3){const a=e.tp(l.p[i],l.p[i+2]),b=r(l.n[i],l.n[i+2]);l.p[i]=a[0];l.p[i+1]=fy(l.p[i+1]);l.p[i+2]=a[1];l.n[i]=b[0];l.n[i+2]=b[1]}
 const reto=Math.abs(Math.sin(2*ry))<.01,L=e.cap.listas;
 const caixa=q=>{const v=[];const W=q[2]-q[0],D=q[3]-q[1],k=reto?1:Math.max(1,Math.ceil(Math.max(W,D)/.25)),h=W>D;for(let i=0;i<k;i++){const x1=h?q[0]+W*i/k:q[0],x2=h?q[0]+W*(i+1)/k:q[2],z1=h?q[1]:q[1]+D*i/k,z2=h?q[3]:q[1]+D*(i+1)/k,P=[e.tp(x1,z1),e.tp(x2,z1),e.tp(x1,z2),e.tp(x2,z2)],o=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1])),...q.slice(4)];v.push(o)}return v};
 for(let i=0;i<8;i++)L[i]=L[i].flatMap(q=>{const v=caixa(q);if(i<2)for(const o of v){o[4]=fy(o[4]);o[5]=fy(o[5])}if(i>5)for(const o of v)[o[4],o[5]]=r(o[4],o[5]);return v});
 for(const i of [8,9])for(const q of L[i])[q[0],q[1]]=e.tp(q[0],q[1]);
 for(let i=10;i<17;i++)for(const q of L[i]){[q[0],q[2]]=e.tp(q[0],q[2]);q[1]=i<12?q[1]:fy(q[1]);q[3]+=ry}
 const M4=new T.Matrix4().makeTranslation(C[0]+dx,by,C[1]+dz).multiply(new T.Matrix4().makeRotationY(ry)).multiply(new T.Matrix4().makeScale(sx,sy,sz)).multiply(new T.Matrix4().makeTranslation(-C[0],-by,-C[1]));for(const [,o] of e.cap.filhos){o.updateMatrix();o.applyMatrix4(M4)}}
function areaDe(l){let s=0;for(let i=0;i<l.p.length;i+=9){const a=l.p,ux=a[i+3]-a[i],uy=a[i+4]-a[i+1],uz=a[i+5]-a[i+2],vx=a[i+6]-a[i],vy=a[i+7]-a[i+1],vz=a[i+8]-a[i+2];s+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)}return s}
function pinta(e,cor){const v=e.cap.lote.filter(l=>l.m!='luz').sort((a,b)=>areaDe(b)-areaDe(a))[0];if(!v)return;const alvo=v.m;for(const l of e.cap.lote)if(l.m==alvo){const k=(VIDROS.has(alvo)?alvo+'_':'cor_')+cor;if(!M[k]){if(VIDROS.has(alvo)){M[k]=M[alvo].clone();M[k].color.set(cor);M[k].opacity=.4;VIDROS.add(k)}else M[k]=mk(cor,.75);if(VIDROS.has(alvo))semSombra.add(k)}l.m=k}}
// devolve o que foi recolhido: tudo no lote geral, ou em malhas próprias no modo de edição
function devolve(e,junto){if((ED.obj[e.id]||{}).apagado){if(EDITA)e.partes=[];return}const L=listasEl(),c=e.cap;c.listas.forEach((v,i)=>{if(junto||i<10||i==17)for(const q of v)L[i].push(q)});
 if(junto){for(const l of c.lote){const b=lt(l.g,l.m);for(const k of ['p','n','u']){const d=b[k],s=l[k];for(let i=0;i<s.length;i++)d.push(s[i])}}for(const [g,o] of c.filhos)G[g].add(o);if(e.tipo!='copia')c.lote=[]}}
function malha(l){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(l.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(l.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(l.u,2));const m=new T.Mesh(g,M[l.m]);m.name=VIDROS.has(l.m)?(M[l.m]?l.m.split('_')[0]:l.m):l.m;m.castShadow=!semSombra.has(l.m);m.receiveShadow=l.m!='luz'&&!VIDROS.has(l.m);if(VIDROS.has(l.m))m.renderOrder=2;return m}
function montaEl(e){for(const p of e.partes||[])p.removeFromParent();e.partes=[];if((ED.obj[e.id]||{}).apagado)return;const P={},pai=g=>{if(!P[g]){const o=P[g]=new T.Group();o.userData.el=e;G[g].add(o);e.partes.push(o)}return P[g]};
 for(const l of e.cap.lote)pai(l.g).add(malha(l));for(const [g,o] of e.cap.filhos)pai(g).add(o);const L=e.cap.listas,I=[cadeiras,banquetas,...monitores,teclados];
 for(const [ge,mat,lista] of PECAS){const i=I.indexOf(lista);if(i<0)continue;for(const q of L[10+i]){const m=new T.Mesh(ge,mat);m.applyMatrix4(em(q[0],q[1],q[2],q[3]));m.castShadow=m.receiveShadow=true;pai(gr(e.n)).add(m)}}}
const refazEl=e=>{capta(e);montaEl(e)};
/* ---------- catálogo do que dá para acrescentar ---------- */
const CAT={
 parede:{t:'Parede',f:([n,...r])=>W_(n,...r),r:[-1,-.075,1,.075]},
 vidro:{t:'Parede de vidro',f:([n,...r])=>V_(n,...r),r:[-1,-.075,1,.075]},
 porta:{t:'Porta',f:([n,x,z])=>{vao_(n,x-.4,z-.075,x+.4,z+.075);P2_(n,x-.38,z,0,-1)}},
 mesa:{t:'Mesa',f:([n,...r])=>mesa_(n,...r),r:[-.7,-.35,.7,.35]},
 posto1:{t:'Mesa com computador',f:([n,x,z])=>{mesa_(n,x-.65,z-.35,x+.65,z+.35);posto_(n,x,z+.05,0,-1);cad_(n,x,z+.65,0)}},
 mesaL:{t:'Mesa em L',f:([n,x,z])=>{mesa_(n,x-.85,z-.05,x+.85,z+.65);mesa_(n,x-.85,z-.95,x-.15,z-.05);posto_(n,x+.3,z+.2,0,1,{um:1});cad_(n,x+.35,z-.42,Math.PI);cad_(n,x-.35,z+.92,0);cad_(n,x+.4,z+.92,0)}},
 bancada4:{t:'Bancada de 4 postos',f:([n,...r])=>bancada_(n,...r.slice(0,4),2),r:[-1.2,-.7,1.2,.7]},
 bancada10:{t:'Bancada de 10 postos',f:([n,...r])=>bancada_(n,...r.slice(0,4),5),r:[-3,-.7,3,.7]},
 reuniao:{t:'Mesa de reunião',f:([n,x,z])=>{mesa_(n,x-1.25,z-.5,x+1.25,z+.5);for(const k of [-.85,0,.85]){cad_(n,x+k,z-.78,Math.PI);cad_(n,x+k,z+.78,0)}}},
 cadeira:{t:'Cadeira',f:([n,x,z])=>cad_(n,x,z,0)},
 poltrona:{t:'Poltrona',f:([n,x,z])=>poltN(n,x,z,'bege')},
 armario:{t:'Armário',f:([n,...r])=>arm_(n,...r.slice(0,4),1.8),r:[-.6,-.22,.6,.22]},
 tv:{t:'TV',f:([n,x,z])=>tv_(n,x,z,0)},
 impressora:{t:'Impressora',f:([n,x,z])=>imp_(n,x,z,0)},
 ar:{t:'Ar-condicionado',f:([n,x,z])=>ac_(n,x,z,0)},
 planta:{t:'Vaso com planta',f:([n,x,z])=>plantaN(n,x,z)},
 divisoria:{t:'Divisória baixa',f:([n,x,z])=>{cx(gr(n),'divisoria',x-.75,n*H,z-.025,x+.75,n*H+1.4,z+.025);solidos[n].push([x-.75,z-.025,x+.75,z+.025,n*H,n*H+1.4])}},
 tapete:{t:'Tapete',f:([n,x,z])=>cx(gr(n),'tapete',x-1,n*H,z-.75,x+1,n*H+.012,z+.75)},
 placa:{t:'Placa com texto',f:([n,x,z])=>0},
 caixa:{t:'Caixa livre',f:([n,x,z])=>{cx(gr(n),'branco',x-.4,n*H,z-.4,x+.4,n*H+.8,z+.4);mover(n,x-.4,z-.4,x+.4,z+.4,.8)}}};
CAT.placa.f=([n,txt,x,z])=>placa_(n,txt,x,z,0);
function poltN(n,x,z,m){const M4=em(x,n*H,z).scale(new T.Vector3(1.1,1.05,1.02)),P=(a,b,c,d,e,f)=>geo(gr(n),m,almof(a,b,c,.1),M4.clone().multiply(em(d,e,f)));P(.62,.34,.66,0,.1,-.03);P(.18,.5,.8,-.4,.08,0);P(.18,.5,.8,.4,.08,0);geo(gr(n),m,almof(.7,.18,.72,.09),M4.clone().multiply(new T.Matrix4().makeRotationX(Math.PI/2-.15).setPosition(0,.62,.28)));mover(n,x-.45,z-.45,x+.45,z+.45,.7)}
function plantaN(n,x,z){const g=gr(n),y=n*H;geo(g,'vasoP',cil(.2,.15,.42,20),em(x,y+.21,z));geo(g,'terra',cil(.18,.18,.02,16),em(x,y+.42,z));for(let i=0;i<70;i++){const a=i*2.4,h=.45+rnd()*.75,k=.1+rnd()*.24,f=quadF(.09,.34);eul3.set(rnd()*1.2-.2,a,rnd()*.8-.4);geo(g,i%3?'fo1':'fo2',f,new T.Matrix4().makeRotationFromEuler(eul3).setPosition(x+Math.cos(a)*k,y+h,z+Math.sin(a)*k))}mover(n,x-.22,z-.22,x+.22,z+.22,1.2)}
function novoEl(id){const q=ED.novos[id];if(q.tipo=='copia'){const d=DEF[q.de];if(!d)return null;return{id,tipo:d.tipo,nome:d.nome,n:d.n,args:d.args,f:d.f}}const c=CAT[q.tipo];if(!c)return null;const {n,x,z}=q;return{id,tipo:q.tipo=='placa'?'placa':c.r?({parede:'W',vidro:'V',mesa:'mesa',armario:'arm'})[q.tipo]||'bancada':q.tipo,nome:c.t,n,args:c.r?[n,x+c.r[0],z+c.r[1],x+c.r[2],z+c.r[3]]:q.tipo=='placa'?[n,'Nova placa',x,z]:[n,x,z],f:c.f}}
function W(...a){return el('W','Parede',a[0],a,q=>W_(...q))}
function V(...a){return el('V','Parede de vidro',a[0],a,q=>V_(...q))}
function J(...a){return el('J','Parede com janela',a[0],a,q=>J_(...q))}
function vao(...a){return el('vao','Verga da porta',a[0],a,q=>vao_(...q))}
function P2(...a){return el('P2','Folha da porta',a[0],a,q=>P2_(...q))}
function guarda(...a){return el('guarda','Guarda-corpo',a[0],a,q=>guarda_(...q))}
function mesa(...a){return el('mesa','Mesa',a[0],a,q=>mesa_(...q))}
function bancada(...a){return el('bancada','Bancada',a[0],a,q=>bancada_(...q))}
function posto(...a){return el('posto','Computador',a[0],a,q=>posto_(...q))}
function cad(...a){return el('cad','Cadeira',a[0],a,q=>cad_(...q))}
function arm(...a){return el('arm','Armário',a[0],a,q=>arm_(...q))}
function vasoS(...a){return el('vasoS','Vaso sanitário',a[0],a,q=>vasoS_(...q))}
function lav(...a){return el('lav','Lavatório',a[0],a,q=>lav_(...q))}
function tv(...a){return el('tv','TV',a[0],a,q=>tv_(...q))}
function imp(...a){return el('imp','Impressora',a[0],a,q=>imp_(...q))}
function ac(...a){return el('ac','Ar-condicionado',a[0],a,q=>ac_(...q))}
function placa(...a){return el('placa','Placa',a[0],a,q=>placa_(...q))}
function rack(...a){return el('rack','Rack',0,a,q=>rack_(...q))}
function polt(...a){return el('polt','Poltrona',0,a,q=>polt_(...q))}
function vasoB(...a){return el('vasoB','Vaso com planta',0,a,q=>vasoB_(...q))}
function palmeira(...a){return el('palmeira','Palmeira',0,a,q=>palmeira_(...q))}
function arbusto(...a){return el('arbusto','Arbusto',0,a,q=>arbusto_(...q))}
function carro(...a){return el('carro','Carro',0,a,q=>carro_(...q))}
function eleL(...a){return el('eleL','Mesa em L',1,a,q=>eleL_(...q))}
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
W(1,8.8,.15,8.95,4.3);V(1,14.1,.15,14.25,4.15);W(1,19.2,.15,19.35,4.3);W(1,26.6,4.15,29.85,4.3);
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
function guarda_(n,x1,z1,x2,z2){const b=n*H;cx(gr(n),'guarda',x1,b+.04,z1,x2,b+1.05,z2);const e=.02;cx(gr(n),'perfil',x1-(x2-x1<.1?e:0),b+1.05,z1-(z2-z1<.1?e:0),x2+(x2-x1<.1?e:0),b+1.09,z2+(z2-z1<.1?e:0));solidos[n].push([x1,z1,x2,z2,b,b+1.1])}
guarda(1,.15,5.72,5.15,5.74);guarda(1,6.38,5.72,22.93,5.74);guarda(1,22.93,5.72,22.95,12.9);guarda(1,26.66,4.3,26.68,5.62);
{const L=Math.hypot(2.7,10*DG),b=(z,c,y)=>cx('terreo','perfil',-L/2,-.02,-.02,L/2,.02,.02,new T.Matrix4().makeRotationZ(c).setPosition(27.25,y,z));b(5.5,Math.atan2(10*DG,2.7),5.5*DG+.92)}{const L=Math.hypot(1.89,7*DG);cx('terreo','perfil',-L/2,-.02,-.02,L/2,.02,.02,new T.Matrix4().makeRotationZ(-Math.atan2(7*DG,1.89)).setPosition(27.655,15*DG+1.02,5.64))}for(let i=12;i<=18;i++){const x2=28.6-(i-12)*.27,y=i*DG;cx('terreo','guarda',x2-.27,y,5.63,x2,y+1,5.645)}

/* ---------- móveis ---------- */

function cad_(n,x,z,r){cadeiras.push([x,n*H,z,r,n]);moveisAO[n].push([x-.24,z-.24,x+.24,z+.24])}
// posto: pessoa olha para (dx,dz)
function posto_(n,x,z,dx,dz,o={}){const r=Math.atan2(-dx,-dz),y=n*H+.75,um=o.um;const L=[-1,1];(um?[0]:L).forEach(s=>{const w=s*.29,px=x+dx*.16+Math.cos(r)*w,pz=z+dz*.16-Math.sin(r)*w;monitores[Math.floor(rnd()*4)].push([px,y,pz,r-s*.16,n])});teclados.push([x-dx*.13,y,z-dz*.13,r,n])}
function mesa_(n,x1,z1,x2,z2,m='tampo',pe=true){const g=gr(n),b=n*H;cx(g,m,x1,b+.72,z1,x2,b+.75,z2);if(pe)for(const x of [x1+.05,x2-.09])for(const z of [z1+.05,z2-.09])cx(g,'perfil',x,b,z,x+.04,b+.72,z+.04);mover(n,x1,z1,x2,z2)}
function bancada_(n,x1,z1,x2,z2,k,vert){const g=gr(n),b=n*H;mesa(n,x1,z1,x2,z2);const cz=(z1+z2)/2,mx=(x1+x2)/2;
 if(!vert){cx(g,'divisoria',x1+.06,b+.75,cz-.015,x2-.06,b+1.13,cz+.015);const p=(x2-x1)/k;for(let i=0;i<k;i++){const x=x1+p*(i+.5);if(i)cx(g,'perfil',x1+p*i-.002,b+.7501,z1,x1+p*i+.002,b+.7505,z2);posto(n,x,cz-.33,0,1);posto(n,x,cz+.33,0,-1);cad(n,x1+p*i+.535,z1-.25,Math.PI);cad(n,x1+p*i+.585,z2+.27,0)}cx(g,'perfil',mx-.2,b,cz-.03,mx+.2,b+.72,cz+.03)}
 else{cx(g,'divisoria',mx-.015,b+.75,z1+.06,mx+.015,b+1.13,z2-.06);const p=(z2-z1)/k;for(let i=0;i<k;i++){const z=z1+p*(i+.5);posto(n,mx-.33,z,1,0);posto(n,mx+.33,z,-1,0);cad(n,x1-.25,z1+p*i+.58,-Math.PI/2);cad(n,x2+.28,z1+p*i+.53,Math.PI/2)}}}
const MX=[13.8,19.8];[[6.35,7.75],[9.15,10.55],[11.95,13.35]].forEach(z=>bancada(0,MX[0],z[0],MX[1],z[1],5));
bancada(0,20.8,11.95,23.2,13.35,2);bancada(0,24.7,10.15,27.1,11.55,2);bancada(0,23.85,1.45,29.85,2.85,5);
for(const d of [0,2.8])grupo('Mesa em L',0,()=>{mesa(0,21.5,5.95+d,23.2,6.65+d);mesa(0,21.5,6.65+d,22.2,7.65+d);posto(0,21.95,7.15+d,-1,0,{um:1});cad(0,22.55,7.18+d,Math.PI/2);cad(0,21.2,6.43+d,-Math.PI/2);cad(0,21.2,7.23+d,-Math.PI/2)});
grupo('Mesa em L',0,()=>{mesa(0,21.2,1.15,22.9,1.85);mesa(0,21.2,.15,21.9,1.15);posto(0,22.44,1.4,0,1,{um:1});cad(0,22.44,.8,Math.PI);cad(0,21.68,2.15,0);cad(0,22.48,2.15,0);});
grupo('Mesa de reunião',0,()=>{mesa(0,16.4,1.75,18.9,2.75);for(const x of [16.77,17.67,18.57]){cad(0,x,1.47,Math.PI);cad(0,x,3.03,0)}});
grupo('Bancada da TI',0,()=>{mesa(0,19.05,2.15,19.75,4.12);posto(0,19.35,2.7,-1,0);cad(0,20.05,2.71,Math.PI/2);posto(0,19.35,3.65,-1,0,{um:1});});
grupo('Mesa em L',0,()=>{mesa(0,28.15,10.9,28.85,12.58);mesa(0,28.85,12.1,29.85,12.58);posto(0,28.6,11.4,-1,0,{um:1});cad(0,29.25,11.37,Math.PI/2);});
grupo('Mesa do Certificado',0,()=>{mesa(0,27.45,12.77,28.15,13.95);posto(0,27.95,13.4,-1,0,{um:1});cad(0,28.42,13.43,Math.PI/2);cad(0,27.2,13.22,-Math.PI/2);cad(0,27.17,13.75,-1.42);});
// Atendimento
grupo('Balcão do Atendimento',0,()=>{cx('terreo','tampo',24.9,.72,6.95,29.85,.75,7.65);mover(0,24.85,6.95,29.85,7.7,1.3);for(const x of [24.85,26.1,27.35,28.6])cx('terreo','divisoria',x,0,6.95,x+.05,1.35,7.75);
for(const x of [25.5,26.75,28,29.25]){posto(0,x,7.35,0,-1);cad(0,x-.02,8,0)}});
// armários
function arm_(n,x1,z1,x2,z2,h,m='branco'){const b=n*H,g=gr(n);cx(g,m,x1,b+.06,z1,x2,b+h,z2);cx(g,'preto',x1+.03,b,z1+.03,x2-.03,b+.06,z2-.03);mover(n,x1,z1,x2,z2,h);const hor=x2-x1>z2-z1,L=hor?x2-x1:z2-z1,k=Math.max(1,Math.round(L/.45));for(let i=1;i<k;i++){const t=i*L/k;hor?cx(g,'preto',x1+t-.003,b+.08,z1-.002,x1+t+.003,b+h-.02,z2+.002):cx(g,'preto',x1-.002,b+.08,z1+t-.003,x2+.002,b+h-.02,z1+t+.003)}}
arm(0,29.35,12.77,29.83,14.83,2.1);
// escaninhos com chave
grupo('Escaninhos',0,()=>{arm(0,11.12,6.73,11.6,10.23,1.45,'escuro');for(let j=0;j<9;j++)for(let i=0;i<4;i++){const z=6.765+j*.384,y=.1+i*.335;cx('terreo',(i*3+j*5)%7==0?'verde':'branco',11.6,y,z,11.625,y+.32,z+.36);cx('terreo','metal',11.625,y+.15,z+.3,11.635,y+.19,z+.325)}});
// sofá em U (medidas da planta: encosto de 15 cm)
grupo('Sofá em U',0,()=>{cx('terreo','bege',7.58,.08,6.73,11.07,.78,6.88);cx('terreo','bege',10.92,.08,6.73,11.07,.78,10.23);cx('terreo','bege',7.58,.08,6.73,7.73,.6,7.83);cx('terreo','bege',9.97,.08,10.08,11.07,.6,10.23);
for(let i=0;i<3;i++)geo('terreo','bege',almof(1.05,.38,.93,.09),em(8.27+i*1.07,.06,7.36));for(let i=0;i<2;i++)geo('terreo','bege',almof(.93,.38,1.1,.09),em(10.44,.06,8.39+i*1.13));
moveisAO[0].push([7.6,6.75,11.05,7.85],[9.97,7.85,11.05,10.2]);solidos[0].push([7.6,6.75,11.05,7.8,0,.8],[9.97,7.8,11.05,10.2,0,.8]);});
grupo('Tapete',0,()=>{geo('terreo','tapete',cil(1.99,1.99,.012,64),em(8.84,.006,8.96));});
function polt_(x,z,r,m){const M4=em(x,0,z,r).scale(new T.Vector3(1.1,1.05,1.02));const P=(a,b,c,d,e,f,g)=>geo('terreo',m,almof(a,b,c,.1),M4.clone().multiply(em(d,e,f,g||0)));P(.62,.34,.66,0,.1,-.03);P(.18,.5,.8,-.4,.08,0);P(.18,.5,.8,.4,.08,0);const e=M4.clone().multiply(new T.Matrix4().makeRotationX(Math.PI/2-.15).setPosition(0,.62,.28));geo('terreo',m,almof(.7,.18,.72,.09),e);mover(0,x-.45,z-.45,x+.45,z+.45,.7)}
polt(8.72,10.95,-.1,'caramelo');polt(1.1,13.72,-.6,'bege');polt(2.75,13.85,.05,'bege');polt(4.47,13.98,-.05,'bege');polt(5.63,13.25,.55,'bege');
// sinuca
grupo('Mesa de sinuca',0,()=>{cx('terreo','caramelo',9.95,.62,12.6,12.3,.84,13.9);cx('terreo','feltro',10.07,.78,12.72,12.18,.842,13.78);for(const x of [10.05,12.06])for(const z of [12.7,13.66])cx('terreo','caramelo',x,0,z,x+.14,.62,z+.14);mover(0,9.95,12.6,12.3,13.9,.85);
{const cs=['#e0a91a','#1f4fb0','#c8281e','#5a2d82','#e07a1a','#1b7d46','#7a1f1f','#151515','#e0a91a','#1f4fb0'];let k=0;const bola=(x,z,c,i)=>{M['b'+i]=mk(c,.15);geo('terreo','b'+i,new T.SphereGeometry(.033,14,10),em(x,.875,z))};for(let a=0;a<4;a++)for(let b=0;b<=a;b++)bola(11.89+a*.075,13.25+(b-a/2)*.085,cs[k],k++);bola(10.42,13.25,'#ffffff',10)}
{const m=new T.Matrix4().makeRotationZ(Math.PI/2).premultiply(new T.Matrix4().makeRotationY(-.673)).setPosition(11.145,.87,13.255);geo('terreo','tampo',cil(.006,.013,1.01,8),m)}});
// espera da Migração
for(const x of [25.07,25.62])cad(0,x,14.5,0);
// Refeitório
[[7.95,.17],[9.85,.17],[7.95,2.95],[9.85,2.95],[11.75,2.95]].forEach(([x,z])=>grupo('Mesa do refeitório',0,()=>{mesa(0,x,z,x+.7,z+1.18,'branco');for(const k of [.3,.87])for(const [X,q] of [[x-.29,-1],[x+1,1]]){banquetas.push([X,0,z+k,q*Math.PI/2,0]);moveisAO[0].push([X-.2,z+k-.2,X+.2,z+k+.2])}}));
grupo('Bancada da cozinha',0,()=>{arm(0,14.2,.17,14.78,3.33,.86);cx('terreo','pedra',14.17,.86,.17,14.8,.9,3.36);cx('terreo','preto',14.25,.9,.85,14.72,.912,1.32);for(const a of [[14.37,.97],[14.6,.97],[14.37,1.2],[14.6,1.2]])geo('terreo','metal',new T.TorusGeometry(.07,.01,6,18),new T.Matrix4().makeRotationX(Math.PI/2).setPosition(a[0],.92,a[1]));
cx('terreo','metal',14.32,.895,2.32,14.68,.903,2.82);geo('terreo','metal',cil(.015,.015,.28,10),em(14.72,1.03,2.57));cx('terreo','preto',14.4,.9,1.65,14.75,1.18,2.1);});
grupo('Geladeira',0,()=>{arm(0,14.1,3.42,14.78,4.1,1.8,'metal');});
// banheiros
function vasoS_(n,x,z,r){const y=n*H,m=em(x,y,z,r),g=gr(n);cx(g,'louca',-.18,.36,-.36,.18,.76,-.2,m);geo(g,'louca',new T.CylinderGeometry(.19,.13,.4,20).scale(1,1,1.45),m.clone().multiply(em(0,.2,.05)));geo(g,'louca',new T.TorusGeometry(.15,.045,8,22),m.clone().multiply(new T.Matrix4().makeRotationX(Math.PI/2).scale(new T.Vector3(1,1.4,1)).setPosition(0,.41,.05)));mover(n,x-.25,z-.25,x+.25,z+.25,.7)}
[.65,1.7,2.85,4,5.15,6.2].forEach(z=>vasoS(0,.55,z,Math.PI/2));vasoS(0,4.2,.55,Math.PI/2);vasoS(1,24.05,14.45,-Math.PI/2);
grupo('Divisórias dos banheiros',0,()=>{[1.17,2.26,4.57,5.67].forEach(z=>{cx('terreo','branco',.15,.12,z-.015,1.17,2,z+.015);solidos[0].push([.15,z-.03,1.17,z+.03,0,2])});
[[.78,1.57],[2.16,2.37],[2.86,3.35],[3.5,3.88],[4.48,4.69],[5.27,6.08]].forEach(a=>{cx('terreo','branco',1.155,.12,a[0],1.185,2,a[1]);solidos[0].push([1.155,a[0],1.185,a[1],0,2])});
[.19,2.16,2.37,4.48,4.69,6.67].forEach(z=>cx('terreo','branco',1.17,.12,z-.015,1.78,2,z+.015));});
function lav_(n,x1,z1,x2,z2,c){const b=n*H,g=gr(n);cx(g,'pedra',x1,b+.8,z1,x2,b+.86,z2);c.forEach(([x,z])=>{geo(g,'louca',cil(.19,.13,.1,24),em(x,b+.9,z));geo(g,'metal',cil(.012,.012,.2,8),em(x+(x2>x?.21:-.21),b+.96,z))});mover(n,x1,z1,x2,z2,.9)}
lav(0,3.2,.15,3.7,2.35,[[3.43,.85],[3.43,1.65]]);lav(0,3.2,4.5,3.7,6.7,[[3.43,5.2],[3.43,6]]);lav(0,3.85,1.75,4.25,2.18,[[4.03,1.97]]);lav(1,24,13.07,24.4,14,[[24.2,13.4]]);
grupo('Espelhos e tanque',0,()=>{cx('terreo','metal',3.68,1.05,.4,3.695,1.95,2.2);cx('terreo','metal',3.68,1.05,4.7,3.695,1.95,6.5);cx('terreo','pedra',5.5,.8,.15,6.8,.84,.75);cx('terreo','branco',5.5,.5,.15,5.53,.8,.75);cx('terreo','louca',5.85,.45,.2,6.45,.86,.7);cx('terreo','vaso',5.9,.861,.25,6.4,.863,.65);mover(0,5.5,.15,6.8,.75,.85);});
// 2º andar
grupo('Mesa de treinamento',1,()=>{{const g='sup';mesa(1,.17,1.45,7.35,2.85);for(let i=1;i<6;i++)cx(g,'perfil',.15+i*1.2-.002,H+.7501,1.45,.15+i*1.2+.002,H+.7505,2.85);for(let i=0;i<6;i++){cad(1,.69+i*1.2,1.2,Math.PI);cad(1,.73+i*1.2,3.1,0)}}});
arm(1,8.4,.17,8.78,2.83,1.6);
grupo('Mesa em L',1,()=>{mesa(1,8.97,1.25,9.45,2.65);mesa(1,9.45,1.95,10.65,2.65);posto(1,10,2.2,0,1,{um:1});cad(1,10.09,1.68,Math.PI);cad(1,10.09,2.9,0);});arm(1,8.97,.2,10.15,.65,1.1);
grupo('Mesa em L',1,()=>{mesa(1,13.6,1.25,14.08,2.65);mesa(1,12.4,1.95,13.6,2.65);posto(1,13,2.2,0,1,{um:1});cad(1,13,1.68,Math.PI);cad(1,13,2.9,0);});arm(1,12.9,.2,14.08,.65,1.1);
function eleL_(x){mesa(1,x,1.15,x+1.7,1.85);mesa(1,x,.22,x+.7,1.15);posto(1,x+1.15,1.4,0,1,{um:1});cad(1,x+1.22,.79,Math.PI);cad(1,x+.47,2.12,0);cad(1,x+1.27,2.12,0)}eleL(14.27);eleL(19.37);
bancada(1,16.8,1.15,19.2,2.55,2);[22.25,24.95,27.65].forEach(x=>bancada(1,x,.15,x+1.4,2.55,2,true));
arm(1,26.6,3.55,29.83,4.13,.8);
[[7,9.45,0],[10.35,12.05,1],[13.15,14.85,1]].forEach(([a,b,inv],i)=>grupo('Mesa da Diretoria',1,()=>{const z0=i==0?6.97:i==1?10.4:13.15,z1=i==0?8.65:i==1?12.03:14.8;mesa(1,28.05,z0,28.75,z1,'tampo');i==0?mesa(1,28.75,6.97,29.83,7.65):mesa(1,28.75,z1-.63,29.83,z1);const cz=i==0?8.17:i==1?10.86:13.61;posto(1,28.5,cz,-1,0,{um:1});cad(1,29.22,cz,Math.PI/2);cad(1,27.77,i==0?7.56:i==1?10.66:13.41,-Math.PI/2);cad(1,27.77,i==0?8.36:i==1?11.46:14.21,-Math.PI/2)}));
arm(1,25.72,6.97,26.15,8.35,1.2);arm(1,25.72,10.7,26.15,12.03,1.2);arm(1,24.57,14.35,26.15,14.83,.8);arm(1,25.1,6.97,25.53,8.35,.85);
// estar das diretorias
grupo('Sofá',1,()=>{cx('sup','bege',23.04,H+.1,7.08,23.18,H+.8,8.38);for(let i=0;i<2;i++)geo('sup','bege',almof(.53,.36,.54,.08),em(23.44,H+.08,7.46+i*.54));cx('sup','bege',23.04,H+.1,7.08,23.71,H+.6,7.18);cx('sup','bege',23.04,H+.1,8.28,23.71,H+.6,8.38);mover(1,23.04,7.08,23.71,8.38,.7);});
for(const z of [6.75,8.7])grupo('Mesa lateral',1,()=>{geo('sup','tampo',cil(.25,.25,.03,28),em(23.4,H+.5,z));geo('sup','perfil',cil(.02,.14,.48,12),em(23.4,H+.25,z));mover(1,23.15,z-.22,23.65,z+.22,.5)});

/* TVs, impressoras, ares, racks */


function plano(g,w,h,t,x,y,z,r,emis){const m=emis?new T.MeshBasicMaterial({map:t,toneMapped:false}):mk('#fff',.7,{map:t,transparent:true});const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=r;G[g].add(q);if(emis)quadros.push(q);return q}
const txTV=texLogo(512,288,'#0e2620',true,.55);
function tv_(n,x,z,r){const m=em(x,n*H+1.6,z,r);cx(gr(n),'preto',-.56,-.32,-.01,.56,.32,.035,m);const s=Math.sin(r),c=Math.cos(r);plano(gr(n),1.08,.6,txTV,x+s*.037,n*H+1.6,z+c*.037,r,true)}
tv(0,18.88,1.5,-HP);tv(0,19.07,2.5,HP);tv(0,29.83,1.2,-HP);tv(0,10.2,4.13,Math.PI);tv(0,27.35,6.97,0);tv(0,29.82,9.98,-HP);tv(1,.175,1.28,HP);tv(1,19.18,1.1,-HP);tv(1,19.37,2.3,HP);
function imp_(n,x,z,r,y=0){const g=gr(n),m=em(x,n*H+y,z,r);if(!y){cx(g,'branco',-.27,0,-.25,.27,.55,.25,m);mover(n,x-.28,z-.28,x+.28,z+.28,1)}const b=y?0:.55;cx(g,'vaso',-.25,b,-.23,.25,b+.3,.23,m);cx(g,'preto',-.2,b+.1,.23,.2,b+.13,.3,m);cx(g,'preto',-.25,b+.3,-.2,.25,b+.38,.15,m);cx(g,'verde',.1,b+.24,.231,.2,b+.27,.235,m)}
imp(0,21.5,2.95,HP);imp(0,28.5,9.4,0);imp(0,25.62,13.85,-HP);imp(1,18.9,3.3,-HP);imp(1,29.1,3.85,Math.PI,.8);
function ac_(n,x,z,r,y=2.2){const m=em(x,n*H+y,z,r),g=gr(n);cx(g,'louca',-.45,0,0,.45,.29,.21,m);cx(g,'preto',-.4,.02,.205,.4,.05,.213,m)}
[[14.3,.17,0,0],[14.97,2,HP,0],[28.8,.17,0,0],[29.83,8,-HP,0],[29.82,11,-HP,0],[29.83,13.78,-HP,0],[21.03,1.55,-HP,0],[21.03,2.55,-HP,0],[3,.17,0,1],[8.97,3.26,HP,1],[12.9,.17,0,1],[19.18,.62,-HP,1],[29.82,2.47,-HP,1],[26.47,6.97,0,1],[29.83,10.37,-HP,1],[24.57,13.48,HP,1]].forEach(a=>ac(a[3],a[0],a[1],a[2]));
[[10,4.32,0],[.17,12.5,HP],[13.5,14.83,Math.PI],[21.6,14.83,Math.PI]].forEach(([x,z,r])=>grupo('Ar piso-teto',0,()=>{const m=em(x,0,z,r);cx('terreo','louca',-.55,0,0,.55,1.75,.3,m);cx('terreo','preto',-.45,1.35,.3,.45,1.62,.305,m);const s=Math.sin(r),c=Math.cos(r);mover(0,x-.55*Math.abs(c)+(s>0?0:s*.3),z-.55*Math.abs(s)+(c>0?0:c*.3),x+.55*Math.abs(c)+(s>0?.3*s:0),z+.55*Math.abs(s)+(c>0?.3*c:0),1.7)}));
function rack_(x,z,us,mapa,nome){const h=us*.04445,g='terreo';const w=.3;cx(g,'preto',x-w,0,z-.45,x-w+.04,h+.16,z+.45);cx(g,'preto',x+w-.04,0,z-.45,x+w,h+.16,z+.45);cx(g,'preto',x-w,0,z-.45,x+w,.08,z+.45);cx(g,'preto',x-w,h+.08,z-.45,x+w,h+.16,z+.45);cx(g,'preto',x-w,0,z-.45,x+w,h+.16,z-.42);
 const t=tex(512,us*32,(c,W0,H0)=>{c.fillStyle='#0a0d0e';c.fillRect(0,0,W0,H0);for(let u=us;u>=1;u--){const v=mapa[u],y=(us-u)*32;c.fillStyle='#46514e';c.font='13px Inter,sans-serif';c.fillText(u,4,y+21);if(!v||v=='='){if(!v){c.fillStyle='#121718';c.fillRect(30,y+1,452,30)}continue}
   const alto=mapa[u-1]=='='?64:32;const sw=/SW-/.test(v),pp=/PP-/.test(v);c.fillStyle=v=='-'?'#1b2122':sw?'#dfe4e2':pp?'#20282a':'#2b3436';c.fillRect(30,y+1,452,alto-2);
   if(v=='-'){for(let i=0;i<22;i++){c.fillStyle='#0d1112';c.fillRect(38+i*20,y+8,12,16)}continue}
   const cor=sw?'#14302a':'#e4ece9';if(sw||pp){for(let i=0;i<24;i++){c.fillStyle='#0b0f10';c.fillRect(190+i*12,y+6,9,8);c.fillRect(190+i*12,y+17,9,8);if(sw){c.fillStyle=rnd()<.8?'#19e0a0':'#f0b429';c.fillRect(191+i*12,y+4,3,2)}else{c.fillStyle='#1fb48f';c.fillRect(192+i*12,y+15,5,2)}}}else{for(let i=0;i<8;i++){c.fillStyle='#161c1e';c.fillRect(300+i*21,y+6,18,alto-13);c.fillStyle='#19e0a0';c.fillRect(303+i*21,y+alto-12,3,3)}}
   c.fillStyle=cor;c.font='600 14px '+FONTE;c.fillText(v,38,y+21)}});
 const p=new T.Mesh(new T.PlaneGeometry(.52,h),new T.MeshBasicMaterial({map:t,color:'#c8c8c8'}));p.position.set(x,.08+h/2,z+.36);G.terreo.add(p);
 const l=tex(256,40,(c)=>{c.fillStyle='#14302a';c.fillRect(0,0,256,40);c.fillStyle='#fff';c.font='600 22px '+FONTE;c.textAlign='center';c.fillText(nome,128,28,240)});const q=new T.Mesh(new T.PlaneGeometry(.5,.075),new T.MeshBasicMaterial({map:l}));q.position.set(x,h+.12,z+.452);G.terreo.add(q);mover(0,x-.32,z-.47,x+.32,z+.47,2)}
rack(20.55,.66,48,RACK1,'Rack 01 · Rede · 48U');rack(19.55,.66,24,RACK2,'Rack 02 · Servidores · 24U');
grupo('Nobreaks',0,()=>{cx('terreo','preto',19.3,1.23,.35,19.53,1.63,.95);cx('terreo','preto',19.58,1.23,.35,19.81,1.63,.95);});
grupo('Quadro de energia QD-1',0,()=>cx('terreo','branco',29.7,1.09,5.99,29.85,1.81,6.51));if(!EDITA||1)cx('sup','branco',26.23,H+1.08,6.735,26.67,H+1.82,6.8);
// ponto eletrônico e leitor facial
grupo('Ponto eletrônico',0,()=>{cx('terreo','preto',9.86,1.25,14.79,10.08,1.5,14.85);cx('terreo','verde',9.89,1.36,14.785,10.05,1.48,14.79);cx('fora','preto',9.36,1.3,15.14,9.4,1.55,15.26);cx('fora','verde',9.355,1.4,15.16,9.36,1.52,15.24);});
// painel do auditório
grupo('Painel do auditório',0,()=>{cx('terreo','preto',.55,1.2,14.74,6.05,4.3,14.85);plano('terreo',5.4,3,texLogo(1280,711,'#0c2a22',true,.5,(g,w,h)=>{g.fillStyle='rgba(0,169,133,.9)';g.fillRect(0,h-16,w,16)}),3.3,2.75,14.735,Math.PI,true);});
// painéis de cor e ripado (sugestão de acabamento)
for(const [n,x1,z1,x2,z2] of [[0,29.838,9.1,29.85,12.6],[0,29.838,.15,29.85,4.15],[1,.15,.15,.162,4.15],[1,29.838,.15,29.85,4.15],[1,8.95,.15,8.962,4.15]])grupo('Painel de cor na parede',n,()=>cx(gr(n),'verde',x1,n*H,z1,x2,n*H+FORRO,z2));
// parede verde e logo no salão (mezanino e recepção)
grupo('Logo na parede',0,()=>{plano('terreo',1.5,1.16,texLogo(640,494,null,false,.98),7.95,1.7,4.306,0)});

/* placas das salas */
function placa_(n,txt,x,z,r,y=2.28){const t=tex(512,96,(g,w,h)=>{g.fillStyle=ESC;g.fillRect(0,0,w,h);g.fillStyle=VERDE;g.fillRect(0,0,12,h);g.fillStyle='#fff';g.font='500 44px '+FONTE;g.textBaseline='middle';let s=44;while(g.measureText(txt).width>w-60&&s>20){s-=2;g.font='500 '+s+'px '+FONTE}g.fillText(txt,36,h/2+3)});const q=new T.Mesh(new T.PlaneGeometry(.96,.18),mk('#fff',.6,{map:t}));q.position.set(x+Math.sin(r)*.012,n*H+y,z+Math.cos(r)*.012);q.rotation.y=r;G[gr(n)].add(q)}
[[0,'Refeitório',6,4.3,0],[0,'Reunião',15.45,4.3,0],[0,'TI',20.55,4.3,0],[0,'Homologação',21.7,4.3,0],[0,'WC Masculino',3.85,2.85,HP],[0,'WC Feminino',3.85,4,HP],[0,'WC PNE',4.85,2.35,0],[0,'Área de serviço',6.95,1.7,HP],[0,'Certificado',26.6,15,0],[0,'Certificado',25.95,13.25,-HP],[0,'Depósito',25.9,6.3,-HP],
 [1,'Treinamento',8.3,4.3,0],[1,'DP',12.1,4.3,0],[1,'Financeiro',14.75,4.3,0],[1,'Desenvolvimento',19.85,4.3,0],[1,'Diretoria 03',25.55,8.95,-HP],[1,'Diretoria 02',25.55,10.1,-HP],[1,'Diretoria 01',25,12.05,Math.PI],[1,'WC',23.48,12.9,Math.PI]].forEach(a=>placa(...a));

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
function arbusto_(x,z,R){geo('fora','folha',new T.IcosahedronGeometry(R*.8,2).scale(1,.85,1),em(x,R*.6,z));moita(x,R*.62,z,R,Math.round(520*R*R),['fo1','fo1','fo2'],.85,.13)}
[[16.45,24.4,.62],[24.8,20.1,.6],[26,20.8,.7],[25.2,22.4,.6],[28.5,20.2,.65],[31.5,19.9,.7]].forEach(a=>arbusto(...a));
function vasoB_(x,z){const p=[[0,0],[.17,0],[.2,.04],[.3,.4],[.33,.62],[.3,.78],[.24,.86],[.27,.9],[.23,.9],[.2,.82]].map(a=>new T.Vector2(...a));geo('fora','vasoP',new T.LatheGeometry(p,28),em(x,-.02,z));geo('fora','terra',cil(.21,.21,.02,18),em(x,.82,z));for(let i=0;i<9;i++){const a=i*2.4,m=new T.Matrix4().makeRotationFromEuler(eul3.set(Math.sin(a)*.16,0,Math.cos(a)*.16)).setPosition(x+Math.cos(a)*.08,1.2,z-Math.sin(a)*.08);geo('fora','bambu',cil(.016,.02,.8,6),m)}moita(x,1.95,z,.52,330,['fo1','fo1','fo2'],.9,.2);moita(x,1.9,z,.3,120,['fo1'],.9,.2);solidos[0].push([x-.3,z-.3,x+.3,z+.3,0,1.5])}
vasoB(4.15,15.85);vasoB(5.45,15.85);
function palmeira_(x,z,h){for(let i=0;i<12;i++){const y=i*h/12;geo('fora','estipe',cil(.085-.002*i,.095-.002*i+(i%3?0:.006),h/12,14),em(x,y+h/24,z))}geo('fora','palmito',cil(.06,.085,.95,14),em(x,h+.45,z));solidos[0].push([x-.15,z-.15,x+.15,z+.15,0,3]);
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
function carro_(x,z,r,m){const M4=em(x,0,z,r),g=(w,h,d,y,o,mm,rr=.18)=>geo('fora',mm,almof(w,h,d,rr),M4.clone().multiply(em(0,y,o)));g(1.74,.62,4,.28,0,m,.3);g(1.5,.55,2.1,.88,.25,'vidroC',.3);g(1.36,.1,1.6,1.4,.3,m,.2);for(const a of [-.8,.8])for(const b of [-1.25,1.25])geo('fora','preto',cil(.31,.31,.2,16).rotateZ(HP),M4.clone().multiply(em(a,.27,b)));solidos[0].push([x-1.3,z-1.3,x+1.3,z+1.3,0,1.4])}
carro(-4.2,-8,.15,'carroB');carro(-7.2,-8.4,.1,'carroP');carro(3.5,28.5,.9,'carroP');

// área livre
for(const x of [5.35,10,14.65])cx('fora','grafite',x,-.05,-4,x+.3,2.6,-3.7),solidos[0].push([x,-4,x+.3,-3.7,0,2.6]);
cx('fora','grafite',5.35,2.6,-4,14.95,2.8,-3.85);cx('fora','grafite',5.35,2.6,-3.85,5.5,2.8,0);cx('fora','grafite',14.8,2.6,-3.85,14.95,2.8,0);for(let x=5.35;x<14.94;x+=.2)cx('fora','tampo',x,2.8,-4.59,x+.05,2.94,0);
// jardim
function arvore(x,z,s){geo('fora','tronco',cil(.09*s,.15*s,2.2*s,8),em(x,.85*s,z));for(let i=0;i<20;i++){const a=i*2.4+x,t=i/20,r=Math.sin(Math.acos(1-1.7*t))*1.05*s,g=new T.IcosahedronGeometry((.42+rnd()*.3)*s,1);geo('fora',rnd()<.5?'folha':'folha2',g,em(x+Math.cos(a)*r,(3.75-1.9*t+rnd()*.2)*s,z+Math.sin(a)*r,a))}}
[[44,18,1.3],[47,27,1.5],[41,8,1.2]].forEach(a=>arvore(...a));


for(const id in ED.novos){const e=novoEl(id);if(e)poeEl(e)}
/* ---------- fecha os lotes ---------- */
for(const k in lote){const b=lote[k],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));const m=new T.Mesh(g,M[b.m]);m.name=VIDROS.has(b.m)?b.m.split('_')[0]:b.m;m.castShadow=!semSombra.has(b.m);m.receiveShadow=b.m!='luz'&&!VIDROS.has(b.m);if(VIDROS.has(b.m))m.renderOrder=2;G[b.g].add(m);b.p=[];b.n=[];b.u=[]}
// peças repetidas
function inst(ge,mat,lista,f){if(!f)PECAS.push([ge,mat,lista]);for(const n of [0,1]){const L=lista.filter(a=>a[4]==n);if(!L.length)continue;const m=new T.InstancedMesh(ge,mat,L.length);L.forEach((a,i)=>m.setMatrixAt(i,f?f(a):em(a[0],a[1],a[2],a[3])));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='inst';G[gr(n)].add(m)}}
function junta(ls){let n=0;ls=ls.map(g=>g.index?g.toNonIndexed():g);ls.forEach(g=>n+=g.attributes.position.count);const o=new T.BufferGeometry();for(const [k,s] of [['position',3],['normal',3],['uv',2]]){const a=new Float32Array(n*s);let i=0;ls.forEach(g=>{a.set(g.attributes[k].array,i);i+=g.attributes[k].array.length});o.setAttribute(k,new T.BufferAttribute(a,s))}return o}
const bx=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
{const enc=almof(.42,.06,.5,.05).rotateX(HP-.13).translate(0,.8,.22),as=almof(.42,.08,.44,.06).translate(0,.42,0);
 inst(junta([as,enc]),(M.cadeira=mk('#33413d',.95,{map:TX.tecido})),cadeiras);
 const p=[cil(.025,.025,.34,8).translate(0,.25,0)];for(let i=0;i<5;i++){const a=i*Math.PI*.4;p.push(bx(.21,.025,.04,.105,.08,0).rotateY(a));p.push(new T.SphereGeometry(.03,6,5).translate(.2*Math.cos(a),.03,-.2*Math.sin(a)))}p.push(bx(.05,.4,.02,0,.55,.27));for(const s of [-1,1])p.push(bx(.045,.025,.24,s*.225,.66,.02),bx(.03,.22,.03,s*.225,.54,.05));
 inst(junta(p),M.preto,cadeiras);
 inst(junta([almof(.42,.035,.42,.05).translate(0,.44,0),almof(.4,.03,.3,.05).rotateX(HP-.16).translate(0,.8,.2)]),(M.banqueta=mk('#0f8f73',.6)),banquetas);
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
const CORM={};for(const k in M)if(M[k].color)CORM[k]='#'+M[k].color.getHexString();function pintaMats(){for(const k in CORM)if(k!='luz')M[k].color.set(ED.mats[k]||CORM[k])}pintaMats();if(EDITA)for(const e of ELS)montaEl(e);
calculaLuz();

/* altura do piso sob um ponto, sem subir mais que um degrau de arquibancada */
function altura(x,z,y,sobe=.56){let h=-9;for(const p of pisos)if(x>=p[0]&&x<=p[2]&&z>=p[1]&&z<=p[3]&&p[4]<=y+sobe&&p[4]>h)h=p[4];return h<-1?0:h}
function colide(x,z,y,r=.24){for(const l of solidos)for(const s of l)if(s[4]<y+1.5&&s[5]>y+.6-(.0)&&x>s[0]-r&&x<s[2]+r&&z>s[1]-r&&z<s[3]+r)return s;return null}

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
// as mesas podem ter sido movidas: leva as posições junto
{const alvo={};for(const e of ELS)if(e.tipo=='bancada'||(e.tipo=='G'&&e.nome=='Mesa de treinamento'))alvo[e.tipo=='G'?'trein':e.args.slice(1,5).map(v=>+v.toFixed(2)).join()]=e;
 const R4={help:'13.8,6.35,19.8,7.75',serv:'13.8,9.15,19.8,10.55',mig:'13.8,11.95,19.8,13.35',ilhaM:'20.8,11.95,23.2,13.35',mkt:'24.7,10.15,27.1,11.55',homol:'23.85,1.45,29.85,2.85',fin:'16.8,1.15,19.2,2.55',d1:'22.25,0.15,23.65,2.55',d2:'24.95,0.15,26.35,2.55',d3:'27.65,0.15,29.05,2.55',trein:'trein'};
 for(const k in R4){const e=alvo[R4[k]],m=e&&ED.obj[e.id];if(!e||m?.apagado){POSTOS[k]=[];continue}if(!m)continue;const a=e.args;POSTOS[k]=POSTOS[k].map(([x,z])=>{if(m.r){x=m.r[0]+(x-a[1])/(a[3]-a[1])*(m.r[2]-m.r[0]);z=m.r[1]+(z-a[2])/(a[4]-a[2])*(m.r[3]-m.r[1])}return e.tp(x,z)})}}
const MESAR={1:'help',5:'serv',8:'mig',10:'ilhaM',28:'mkt',22:'homol',45:'fin',48:'d1',49:'d2',50:'d3'},MESAE={1:'help',5:'serv',8:'mig',10:'ilhaM',31:'mkt',25:'homol',54:'fin',57:'d1',58:'d2',59:'d3',46:'trein'};
// ---- rotas de rede
const RK=[20.55,2.3,.66],SH=[20.35,3.99];// rack e shaft da prumada
function rotaLivre(x,z,a,t,l,alt){const p=[RK],P=(X,Y,Z)=>p.push([X,Y,Z]),Y=a*H;if(!a){if(t=='piso'){P(20.35,2.3,1.2);P(20.35,PISO,1.2);P(20.35,PISO,z);P(x,PISO,z);P(x,.7,z)}else{P(RK[0],TETO,RK[2]);P(RK[0],TETO,3.99);P(x,TETO,3.99);P(x,TETO,z);P(x,alt,z)}}else{P(RK[0],TETO,RK[2]);P(RK[0],TETO,3.99);P(SH[0],TETO,SH[1]);const q=t=='piso'?H+PISO:H+TETO;P(SH[0],q,SH[1]);P(SH[0],q,4.62);if(z>6){P(24.75,q,4.62);P(24.75,q,z)}else P(x,q,4.62);P(x,q,z);P(x,Y+(t=='piso'?.7:alt),z)}return p.filter((q,i)=>!i||Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1],q[2]-p[i-1][2])>.01)}
function rotaRede(n,x,z,a,t,l){
 const y0=a*H,alt={dados:.35,imp:.35,tv:1.6,pe:n==61?1.4:1.25,ap:/parede/.test(l||'')?3:2.72,cam:n>100?2.98:2.6}[t]??.35;
 if(n>100?MOV.cam.has(n-100):MOV.rede.has(n))return rotaLivre(x,z,a,t,l,alt);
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
 if(MOV.elet.has(n)){const Y=a*H+TETOE,F=a*H+PISO;P(...(a?Q2:Q1));P(a?26.45:29.6,Y,a?6.72:6.14);P(25.2,Y,a?6.72:6.14);const Z=a?4.87:4.74;if(a&&z>6)P(25.2,Y,z);else{P(25.2,Y,Z);P(x,Y,Z)}if(t=='piso'){const u=p[p.length-1];P(u[0],F,u[2]);P(x,F,z);P(x,a*H+.7,z)}else{P(x,Y,z);P(x,a*H+alt,z)}return p}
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
const PCS=teclados.map(q=>{const [x,y,z,r,n]=q;const dx=-Math.sin(r),dz=-Math.cos(r),lx=Math.cos(r),lz=-Math.sin(r),px=x+dx*.2+lx*.42,pz=z+dz*.2+lz*.42;return{x:px,z:pz,n,r,kx:x,kz:z,bx:px+dx*.2,bz:pz+dz*.2,ponto:null,chave:q.chave}});
{const pega=(n,x,z,a,c,l,filtro)=>{PCS.filter(p=>p.n==a&&!p.ponto&&(!filtro||filtro(p))).sort((p,q)=>Math.hypot(p.kx-x,p.kz-z)-Math.hypot(q.kx-x,q.kz-z)).slice(0,c).sort((p,q)=>p.kz-q.kz>.5?1:q.kz-p.kz>.5?-1:p.kx-q.kx).forEach((p,i)=>{p.ponto=n;p.i=i;p.c=c;p.local=l;p.fio=n+(i+1)*.01})};
 const v=REDE.filter(e=>e[4]=='piso'||e[4]=='dados'),so=q=>+/^\d+/.exec(q)[0];
 v.filter(e=>MESAR[e[0]]).forEach(([n,x,z,a,t,l,q])=>{const m=POSTOS[MESAR[n]];pega(n,x,z,a,so(q),l,p=>m.some(u=>Math.hypot(u[0]-p.kx,u[1]-p.kz)<.42))});
 v.filter(e=>!MESAR[e[0]]&&![14,16,39].includes(e[0])).forEach(([n,x,z,a,t,l,q])=>pega(n,x,z,a,Math.min(so(q),PCS.filter(p=>!p.ponto&&p.n==a&&Math.hypot(p.kx-x,p.kz-z)<3.5).length),l));
 // quem sobrou usa a tomada livre mais próxima
 for(const p of PCS)if(!p.ponto){let b=null,d=5;for(const e of v){if(e[3]!=p.n||[14,16,39].includes(e[0]))continue;const u=PCS.filter(o=>o.ponto==e[0]).length,k=Math.hypot(e[1]-p.kx,e[2]-p.kz);if(u<qtd(e[6])&&k<d){d=k;b=[e,u]}}if(b){p.ponto=b[0][0];p.i=b[1];p.c=qtd(b[0][6]);p.local=b[0][5];p.fio=b[0][0]+(b[1]+1)*.01}}
 for(const p of PCS)if(!p.ponto)p.local='Sem ponto de rede perto'}
const pcMalhas=[0,1].map(a=>{const v=PCS.filter(p=>p.n==a),f=(g,m,pai,nome)=>{const o=new T.InstancedMesh(g,m,v.length);v.forEach((p,i)=>o.setMatrixAt(i,em(p.x,a*H,p.z,p.r)));o.frustumCulled=false;o.name=nome;o.userData={n:a,pcs:v};pai.add(o);return o};
 const gab=f(bx(.18,.38,.38,0,.2,0),mk('#1b2023',.45,{metalness:.3}),G[gr(a)],'pc');gab.castShadow=true;f(junta([bx(.17,.36,.006,0,.2,.192)]),mk('#30383b',.35),G[gr(a)],'pc');f(bx(.03,.012,.006,0,.34,.197),new T.MeshBasicMaterial({color:'#19e0a0'}),G[gr(a)],'pc');
 return{gab,brilho:f(bx(.19,.39,.39,0,.2,0),new T.MeshLambertMaterial({color:'#ffffff'}),cenaI,'pcx')}});

function corPC(fio){const c=new T.Color();for(const m of pcMalhas){m.brilho.userData.pcs.forEach((p,i)=>m.brilho.setColorAt(i,c.set(fio==null?'#2c9a80':p.fio==fio?'#ffffff':'#16302b')));if(m.brilho.instanceColor)m.brilho.instanceColor.needsUpdate=true}}
corPC();
const INST={rede:[],wifi:[],cftv:[],elet:[],ded:[],calha:[]},METROS={};
function qtd(q){const m=/^(\d+)(?: \+ (\d+))?/.exec(q);return m?+m[1]+(+m[2]||0):1}
const compr=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return s};
{let k=0;const L={rede:[[],[]],wifi:[[],[]],cftv:[[],[]]},off=()=>{const i=k++;return[((i%12)-5.5)*.0075,(Math.floor(i/12)%6)*.0075]};
 REDE.forEach(([n,x,z,a,t,l,q])=>{const w=t=='ap'?'wifi':'rede',b=rotaRede(n,x,z,a,t,l),c=t=='ap'?1:qtd(q),pos=POSTOS[MESAR[n]];METROS[n]=[b,c];
  // um cabo por computador; as reservas terminam na caixa
  const meus=PCS.filter(p=>p.ponto==n).sort((p,q)=>p.i-q.i);
  for(let i=0;i<c;i++){const p=b.slice(),pc=meus[i];if(pc){const f=p[p.length-1],baixa=t=='dados'&&!pos,y=baixa?f[1]:a*H+.69;if(n==22||n==45){const m=n==45?1.85:2.15;p.push([f[0],y,f[2]],[f[0]-.05,y,m],[pc.bx,y,m])}else{if(Math.abs(f[1]-y)>.02)p.push([f[0],y,f[2]]);p.push([pc.bx,y,f[2]])}p.push([pc.bx,y,pc.bz],[pc.bx,a*H+.3,pc.bz],[pc.x,a*H+.3,pc.z]);pc.metros=compr(p)*1.1+3}
   L[w][a].push({p:p.filter((q,k)=>!k||Math.hypot(q[0]-p[k-1][0],q[1]-p[k-1][1],q[2]-p[k-1][2])>.005),r:.0035,cor:t=='ap'?ZONA[n].cor:CORC[w],off:off(),id:pc?pc.fio:c>1?n+(i+1)*.01:n})}});
 CAM.forEach(([n,x,z])=>{const o6=n==6&&!MOV.cam.has(6);if(o6)x=9.66;const p=rotaRede(100+n,x,z,0,'cam');if(o6)p.push([9.66,2.98,16.42]);METROS[100+n]=[p,1];L.cftv[0].push({p,r:.0035,cor:CORC.cftv,off:off(),id:100+n})});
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
  if(pos){pos.slice(0,k).forEach(u=>{TOMADAS.push([u[0],.79,u[1],0,a,n]);mesaT.push([u[0],a*H+.785,u[1],0,a])})}
  else if(t=='piso')vezes(k,i=>{const X=x+(i-(k-1)/2)*.16;TOMADAS.push([X,.79,z,0,a,n]);mesaT.push([X,a*H+.785,z,0,a])});
  else{const h={par:.35,pia:1.1,tv:1.28,ext:.35,ded:n==15?TOPO-.7:n==38?1.1:.35}[t],i0=TOMADAS.length;if(t=='ext'||n==15)vezes(k,i=>TOMADAS.push([x+i*.12,h,t=='ext'?-.06:z,0,a]));else junto(TOMADAS,a,x,z,h,k,-1);for(let i=i0;i<TOMADAS.length;i++){const o=TOMADAS[i];o[5]=n;if(i>i0||t=='ext'||n==15)pl.push([o[0],a*H+h,o[2],t=='ext'?Math.PI:o[3],a])}}});
 inst(new T.BoxGeometry(.11,.05,.06),mk('#eef0ee',.4),mesaT);
 // brilho de cada ponto, visível no raio-X
 [[TOMADAS,CORC.elet,'elet'],[SAIDAS,'#7dffe0','rede']].forEach(([v,cor,w])=>[0,1].forEach(a=>{const u=v.filter(o=>o[4]==a),m=new T.InstancedMesh(new T.BoxGeometry(.1,.13,.07),new T.MeshLambertMaterial({color:cor,emissive:cor,emissiveIntensity:.35}),u.length);u.forEach((o,i)=>m.setMatrixAt(i,em(o[0],a*H+o[1],o[2],o[3])));m.frustumCulled=false;m.userData.n=a;cenaI.add(m);INST[w].push(m)}));
 inst(new T.BoxGeometry(.078,.118,.008),mk('#fbfbf8',.35),pl);inst(new T.BoxGeometry(.24,.012,.24),M.metal,cp);
 for(const n of [0,1]){const v=led.filter(l=>l[4]==n),m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),v.length);v.forEach((l,i)=>{m.setMatrixAt(i,em(l[0],l[1],l[2],l[3]).scale(new T.Vector3(l[6],l[7],l[8])));m.setColorAt(i,new T.Color(l[5]))});m.frustumCulled=false;G[gr(n)].add(m)}
 // quadros de energia com etiqueta
 [[0,'QD-1',29.69,1.45,6.25,-HP,.5,.7],[1,'QD-2',26.45,1.45,6.73,Math.PI,.42,.72]].forEach(([n,t,x,y,z,r,w,h])=>{const q=tex(256,360,(g,W0,H0)=>{g.fillStyle='#dfe4e2';g.fillRect(0,0,W0,H0);g.strokeStyle='#8b9794';g.lineWidth=6;g.strokeRect(12,12,W0-24,H0-24);g.fillStyle='#ffc21a';g.beginPath();g.moveTo(128,60);g.lineTo(178,146);g.lineTo(78,146);g.fill();g.fillStyle='#1d1d1d';g.font='700 60px '+FONTE;g.textAlign='center';g.fillText('⚡',128,136);g.font='700 58px '+FONTE;g.fillText(t,128,230);g.fillStyle='#48554f';g.fillRect(200,170,12,50)});const m=new T.Mesh(new T.PlaneGeometry(w,h),mk('#ffffff',.5,{map:q}));m.position.set(x,n*H+y,z);m.rotation.y=r;G[gr(n)].add(m)})}

// Pessoas: cada posto com computador ganha alguém trabalhando. Algumas levantam para reunião, café ou falar com a TI.
// Com o arquivo nomes.js, só aparece quem está na lista, no próprio lugar. Sem ele, as pessoas são fictícias.
// A aparência é sempre genérica: não representa como cada um é.
const GENTE=(()=>{
const EQ=ED.equipe,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,toque=matchMedia('(pointer:coarse)').matches;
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
PCS.forEach((pc,i)=>{const eq=EQ&&EQ.find(e=>e.lugar==pc.chave);if(EQ&&!eq)return;let c=null,d=.95;for(const q of cadeiras){if(q[4]!=pc.n||Math.cos(q[3]-pc.r)<.8)continue;const e=Math.hypot(q[0]-pc.kx,q[2]-pc.kz);if(e<d){d=e;c=q}}if(!c)return;
 const ti=eq?eq.setor=='TI':pc.ponto==18,s=pc.local||'',dir=/Diretoria/.test(eq?eq.setor:s),fem=eq?!!eq.f:!ti&&rd()<.45,h=c[3]+Math.PI,dx=pc.kx-c[0],dz=pc.kz-c[2],lx=Math.cos(h)*dx-Math.sin(h)*dz,lz=Math.sin(h)*dx+Math.cos(h)*dz;
 pessoas.push({ti,nome:eq?eq.nome:ti?'TI':'',funcao:eq?eq.funcao||'':'',setor:eq?eq.setor:s.split(':')[0],fixo:/mesa em L|posto/.test(s)&&!/postos/.test(s)||dir||(eq&&eq.setor=='Migração'),fem,casa:{...vaga(c[0],c[2],c[3],pc.n),tec:[lx,lz]},f:rd()*50,esc:ti?1.02:fem?.94+rd()*.06:.98+rd()*.07,
  pele:cor(ti?'#e3b08a':um(eq?['#dcae8a','#d3a27d','#c99870']:PELE)),cab:cor(eq&&eq.cabelo?eq.cabelo:ti?'#1d1410':eq?um(CAB.slice(0,4)):rd()<.1?'#8d8c88':um(CAB)),calca:cor(ti?'#23272b':um(CALCA)),blusa:cor(eq&&eq.camisa?eq.camisa:ti?'#0b8a6c':dir?um(SOCIAL):um(CAMISA)),manga:dir||rd()<.2,sap:cor(um(['#15171a','#2c211a','#e8e8e6'])),
  estilo:ti?'curto':fem?(rd()<.65?'longo':'coque'):eq||rd()<.9?'curto':null,barba:eq?!!eq.barba:!ti&&!fem&&rd()<.4,fone:!ti&&/Help|Service|Migra|Atendimento/.test(s)&&!(eq&&!/Suporte|Service|Migra/.test(eq.setor))&&rd()<.75,cracha:!dir,faz:rd()})});
// deixa alguns lugares vazios, como num dia normal, mas nenhum setor fica sem gente
if(!EQ){const q={};pessoas.forEach(p=>q[p.setor]=(q[p.setor]||0)+1);for(let i=pessoas.length-1;i>=0;i--){const p=pessoas[i];if(!p.ti&&q[p.setor]>=9&&i%9==4){q[p.setor]--;pessoas.splice(i,1)}}}
/* ---------- quem levanta, para onde e quando (segundos) ---------- */
const de=(s,k,pula=0)=>pessoas.filter(p=>p.setor==s&&!p.ag&&!(EQ&&p.fixo)).slice(pula,pula+k),agenda=(ps,lug,ini,dur,per,tipo)=>ps.forEach((p,i)=>{const l=lug[i];if(l)p.ag={dest:l,ini:ini+i*2.4,dur,per,tipo}});
const assentos=(ini,mesmo,v)=>v.filter(q=>q.chave&&q.chave.startsWith(ini)),meio=l=>[l.reduce((s,q)=>s+q[0],0)/l.length,l.reduce((s,q)=>s+q[2],0)/l.length];
const R=(x,z,r)=>vaga(x,z,r,0,{olha:[17.65,2.25],mesa:1}),TR=(x,z,r)=>vaga(x,z,r,1,{olha:[.3,1.6],mesa:1});
const gA=EQ?[...de('Suporte',2,3),...de('Service Desk',1,1),...de('Comercial',1,1),...de('Homologação',1,2)]:[...de('Help Desk',1,2),...de('Service',1,3),...de('Migração',1,4),...de('MKT',1,1),...de('Homologação',1,3)];
agenda(gA,(l=>[2,1,3,0,5].map(i=>l[i]).filter(Boolean).map(q=>vaga(q[0],q[2],q[3],q[4],{olha:meio(l),mesa:1})))(assentos('G:Mesa de reunião',1,cadeiras)),14,75,170,'reuniao');
const lugT=(l=>[2,4,3,5,6,7].map(i=>l[i]).filter(Boolean).map(q=>vaga(q[0],q[2],q[3],q[4],{olha:[q[0]-2,meio(l)[1]],mesa:1})))(assentos('G:Mesa de treinamento',1,cadeiras));
const gB=EQ?[...de('Desenvolvimento',3,1),...de('Financeiro',1,1),...de('Suporte',2,6)]:[...de('Desenvolvimento',3,2),...de('Financeiro',1,1),...de('Help Desk',1,5),...de('Service',1,6)];
agenda(gB,lugT,0,60,190,'reuniao');gB.forEach(p=>{if(p.ag)p.ja=1});
const BQ=(...a)=>{let m=null,d=1.2;for(const q of banquetas){const k=Math.hypot(q[0]-a[0],q[2]-a[1]);if(k<d){d=k;m=q}}return m&&vaga(m[0],m[2],m[3],m[4],{olha:[m[0]-Math.sin(m[3])*1.2,m[2]-Math.cos(m[3])*1.2],mesa:1,cafe:1})};
agenda(EQ?[...de('Suporte',1,0),...de('Comercial',1,0)]:de('Migração',2,2),[BQ(9.56,3.25,-1),BQ(10.85,3.25,1)],34,45,150,'cafe');agenda(de('Homologação',1,1),[BQ(7.66,3.82,-1)],0,38,140,'cafe');
const breno=pessoas.find(p=>p.ti),VIS=breno?[breno.casa.x+.67,breno.casa.z-.76]:null;
if(VIS&&!colide(VIS[0],VIS[1],breno.casa.n*H,.15))agenda(de('Desenvolvimento',1,1),[{x:VIS[0],z:VIS[1],h:Math.atan2(-.67,.76),n:breno.casa.n,empe:1,olha:[breno.casa.x,breno.casa.z]}],48,26,160,'ti');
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
 if(p.ti&&visita){hy=volta(Math.atan2(VIS[0]-p.x,VIS[1]-p.z)-p.h);hy=Math.max(-1.1,Math.min(1.1,hy));hp=-.12;le=.02}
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

// Navegação, modos, camadas de informação e interface
{
const ARR={on:false};const NCAB=Object.keys(METROS).filter(k=>k<200).reduce((s,k)=>s+METROS[k][1],0);{const nr=REDE.filter(e=>e[4]!='ap').reduce((s,e)=>s+qtd(e[6]),0),na=REDE.filter(e=>e[4]=='ap'),nd=ELET.filter(e=>/circuito/.test(e[6])).reduce((s,e)=>s+parseInt(e[6]),0);GUIA.geral.passos[3][1]=GUIA.geral.passos[3][1].replace('140',NCAB);GUIA.rede.x=GUIA.rede.x.replace('116',nr);GUIA.elet.x=GUIA.elet.x.replace('179',TOMADAS.length).replace('23 circ',nd+' circ');if(na.length!=8)GUIA.wifi.x=GUIA.wifi.x.replace('São 8 roteadores (access points), 4 em cada andar.','São '+na.length+' roteadores (access points).');if(CAM.length!=16)GUIA.cftv.x=GUIA.cftv.x.replace(/^São 16[^.]*\./,'São '+CAM.length+' câmeras.')}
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
 if(ap){const m=new T.Matrix4();const fx=!MOV.rede.has(n);if(par)m.makeRotationX(n==34||(!fx&&z<7.5)?Math.PI/2:-Math.PI/2);m.setPosition(x,a*H+y,fx&&n==34?4.32:fx&&n==35?14.83:z);const d=new T.Mesh(new T.CylinderGeometry(.1,.1,.035,32),new T.MeshStandardMaterial({color:'#f4f6f6',roughness:.4}));const an=new T.Mesh(new T.TorusGeometry(.052,.005,6,32).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#3d8bff'}));an.position.y=par&&n==34?.02:par?.02:-.02;d.add(an);d.applyMatrix4(m);G[a?'sup':'terreo'].add(d);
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
CAM.forEach(([n,x,z,d,ang,alc,mod,cob,g])=>{if(n==6&&!MOV.cam.has(6)){x=9.66;z=16.42}const y=(n<5||(n>16&&g=="int"))?(n==3?2.62:2.62):2.98,L=Math.hypot(...d),dx=d[0]/L,dz=d[1]/L,cor=CORES[g],bul=/B IA|3830/.test(mod);
 const c=new T.Group();const b=new T.MeshStandardMaterial({color:'#f2f4f4',roughness:.35}),p=new T.MeshStandardMaterial({color:'#101416',roughness:.15});
 if(bul){const k=new T.Mesh(new T.CylinderGeometry(.045,.045,.2,18).rotateX(Math.PI/2),b),v=new T.Mesh(new T.CylinderGeometry(.038,.038,.012,18).rotateX(Math.PI/2),p),h=new T.Mesh(new T.BoxGeometry(.03,.1,.03),b);k.position.z=.12;v.position.z=.222;h.position.set(0,.06,.05);c.add(k,v,h)}else{const k=new T.Mesh(new T.CylinderGeometry(.07,.06,.05,24),b),v=new T.Mesh(new T.SphereGeometry(.048,18,12),p);v.position.y=-.03;c.add(k,v)}
 c.position.set(x,y,z);c.rotation.order='YXZ';c.rotation.y=Math.atan2(dx,dz);c.rotation.x=bul?.3:0;G.terreo.add(c);
 // leque de alcance, cortado nas paredes para as câmeras internas
 const v=[],a0=Math.atan2(dz,dx),h=ang*Math.PI/360;let ant=null;for(let i=0;i<=48;i++){const a=a0-h+2*h*i/48;let r=alc;if((n<5||(n>16&&g=="int"))){for(let s=.4;s<alc;s+=.12){const X=x+Math.cos(a)*s,Z=z+Math.sin(a)*s;if(X<.15||X>29.85||Z<.15||Z>14.85||opaco(0,X,Z)){r=s;break}}}const q=[x+Math.cos(a)*r,0,z+Math.sin(a)*r];if(ant)v.push(x,0,z,...ant,...q);ant=q}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));const f=new T.Mesh(ge,new T.MeshBasicMaterial({color:cor,transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false}));f.position.y=(n<5||(n>16&&g=="int"))?.035+n*.004:.02+n*.002;f.renderOrder=3;por('alccam',f,0);
 marca('cftv',0,n,x+dx*.3,y+((n<5||(n>16&&g=="int"))?-.12:.25),z+dz*.3,cor,{t:'Câmera '+n,id:100+n,cam:n,d:[['O que ela vê',cob],['Modelo','Intelbras '+mod],['Ângulo e alcance',ang+'°, reconhece até '+alc+' m'],['Gravação','30 dias, sem áudio']]})});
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
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||EDITA)return;if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key=='Escape'){fecha();solta1();if(modo=='cam')voltaCam();return}const k=mapaT[e.code];if(!k||modo=='inicio')return;if(/^Arrow/.test(e.code))e.preventDefault();if(modo=='tour'&&k!='r'){muda('andar',true)}if(modo=='andar'){tec[k]=1;if(k!='r')caminho=null}else if(modo=='maquete'){if(k=='ge'||k=='e')orb.th2-=.15;if(k=='gd'||k=='d')orb.th2+=.15;if(k=='f')orb.r2=Math.max(9,orb.r2*.9);if(k=='t')orb.r2=Math.min(75,orb.r2*1.1)}});
addEventListener('keyup',e=>{const k=mapaT[e.code];if(k)tec[k]=0});addEventListener('blur',()=>{for(const k in tec)tec[k]=0});
const dedos=new Map();let mov=0,pinca=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);cv.focus({preventScroll:true});dedos.set(e.pointerId,[e.clientX,e.clientY]);if(dedos.size==1)mov=0;pinca=0});
cv.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a||ARR.on)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];a[0]=e.clientX;a[1]=e.clientY;mov+=Math.abs(dx)+Math.abs(dy);
 if(modo=='maquete'){if(dedos.size==2){const [p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinca)orb.r2=Math.max(9,Math.min(75,orb.r2*pinca/d));pinca=d;desliza(dx*.5,dy*.5)}else if(e.buttons&2||e.shiftKey)desliza(dx,dy);else{orb.th2-=dx*.006;orb.ph2=Math.max(.12,Math.min(1.48,orb.ph2-dy*.005))}}
 else if(modo=='andar'||modo=='tour'){const k=(toque?.0052:.0034);eu.yaw+=dx*k;eu.pit=Math.max(-1.35,Math.min(1.35,eu.pit+dy*k));if(modo=='tour'&&mov>12&&!passeio.pausa){passeio.pausa=true;pausaT()}}});
const solta=e=>{if(dedos.delete(e.pointerId)&&e.type=='pointerup'&&!dedos.size&&mov<7&&e.button==0)clique(e)};cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);cv.addEventListener('contextmenu',e=>e.preventDefault());
function desliza(dx,dy){orb.voa=0;const k=orb.r*.0016,c=Math.cos(orb.th),s=Math.sin(orb.th);orb.x=Math.max(-4,Math.min(34,orb.x-dx*k*c-dy*k*s));orb.z=Math.max(-6,Math.min(22,orb.z+dx*k*s-dy*k*c))}
cv.addEventListener('wheel',e=>{e.preventDefault();if(modo=='maquete')orb.r2=Math.max(9,Math.min(75,orb.r2*Math.exp(e.deltaY*.001)))},{passive:false});
const ray=new T.Raycaster(),anel=new T.Mesh(new T.RingGeometry(.2,.27,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#00c79c',transparent:true,toneMapped:false}));anel.visible=false;cena.add(anel);
function clique(e){if(EDITA)return edClique(e);if(modo=='inicio'||modo=='cam')return;ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);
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
function ficha(i){$('#fLocal').hidden=false;const f=$('#ficha'),orig=i;document.body.classList.add('comFicha');realcaZona(i.id);f.hidden=false;uT.uTol.value=i.fio?.004:.5;uT.uSel.value=i.fio??i.id??-1;corPC(i.fio);if(i.fio){if(!ativo.rede)liga('rede',true);raioX(1)}const kc=i.id>199?'elet':i.id>100?'cftv':(REDE.find(q=>q[0]==i.id)||[])[4]=='ap'?'wifi':'rede',temCabo=kc=='elet'?ativo.elet||ativo.ded:ativo[kc];if(!temCabo)uT.uSel.value=-1;else if(!uni.uRX.value)raioX(1);const mt=METROS[i.id],np=PCS.filter(p=>p.ponto==i.id).length;if(np&&!i.fio)i={...i,d:[...i.d,['Computadores',np==1?'1, com cabo próprio':np+', um cabo para cada']]};if(mt&&!i.fio){const c=caminhoTexto(mt[0],i.id>199),tp=(ELET.find(e=>e[0]==i.id-200)||[])[4];i={...i,d:[...i.d,['Caminho',c.t+(tp=='piso'||(REDE.find(q=>q[0]==i.id)||[])[4]=='piso'?' → caixa no piso → mesa':' → ponto, a '+c.h.toFixed(2).replace('.',',')+' m do piso')]]}}if(mt&&!i.fio)i={...i,d:[...i.d,...(i.id>199?[['Quadro',METROS[i.id][0][0][1]>H?'QD-2, na lateral da escada 02':'QD-1, no depósito da escada 02']]:i.id<100&&ZONA[i.id]?[['Ligado em',ZONA[i.id].sw?'Porta '+ZONA[i.id].sw+' do switch de acesso 01, no Rack 01':'Porta a definir, no Rack 01']]:[]),[i.id>199?'Percurso no modelo':'Cabo estimado no modelo','cerca de '+Math.round(i.id>199?compr(mt[0]):compr(mt[0])*1.1+3)+' m'+(mt[1]>1?' cada':'')]]};f.querySelector('h3').textContent=i.t;const dl=f.querySelector('dl');dl.textContent='';i.d.forEach(([a,b])=>{const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;d.append(t,v);dl.append(d)});$('#fLocal').onclick=()=>verLocal(orig);const b=f.querySelector('.cheio');b.hidden=!i.cam;camFicha=i.cam||0}
$('#ficha .x').onclick=solta1;
let antesCam='andar';$('#ficha .cheio').onclick=()=>{const c=CAM.find(q=>q[0]==camFicha);antesCam=modo;piscar(()=>{muda('cam',true);const L=Math.hypot(...c[3]);const a6=c[0]==6&&!MOV.cam.has(6);cx={x:(a6?9.66:c[1])+c[3][0]/L*.35,y:c[8]=='int'?2.55:2.95,z:(a6?16.42:c[2])+c[3][1]/L*.35,yaw:Math.atan2(-c[3][0],-c[3][1]),ang:c[4]};$('#visor').hidden=false;$('#visor b').textContent='Câmera '+c[0];$('#visor span').textContent=c[7]+'. Intelbras '+c[6]+', '+c[4]+'°.';})};
function voltaCam(){piscar(()=>{const m=antesCam;$('#visor').hidden=true;muda(m=='tour'?'andar':m,true)})}$('#visor button').onclick=voltaCam;
$$('[data-ini]').forEach(b=>b.onclick=()=>{$('#abre').classList.add('sai');setTimeout(()=>$('#abre').hidden=true,800);$('#hud').hidden=false;const m=b.dataset.ini;if(m=='guia'){muda('maquete');abreGuia('geral');return}if(m=='andar')por3D(0,7.9,18.6,8.2,10,1.7);muda(m);desenhaMapa()});
$$('[data-modo]').forEach(b=>b.onclick=()=>{const m=b.dataset.modo,inst=$('#bInst').getAttribute('aria-pressed')=='true';if(inst&&m!='andar'){for(const k in CAMADAS)liga(k,false);raioX(0);orb.x=15}if(m=='maquete'&&inst){orb.x=15;orb.y=2;orb.z=7.5;orb.voa=0;orb.r2=33}if(modo!=m||inst)muda(m)});
$$('[data-cam]').forEach(b=>b.onclick=()=>{const k=b.dataset.cam;liga(k,!ativo[k]);solta1();const alc=k.startsWith('alc');if(ativo[k]&&!alc&&!uni.uRX.value)raioX(1);else visivelGrupos();if(ativo[k]&&alc)dica(k=='zonas'?'Cada cor é a área que um ponto de Wi-Fi atende, segundo o projeto.':k=='alcwifi'?'Cada círculo azul é a área estimada de um ponto de Wi-Fi. Não desconta paredes.':'Cada leque é o que uma câmera alcança. Vermelho: área interna. Azul: frente. Laranja: fundos. Roxo: laterais.');else if(ativo[k]&&k=='rede')dica((sc=>PCS.length+' computadores. '+(sc?sc+' sem cabo de rede.':'Cada um tem o seu cabo.')+' Clique num computador para seguir o cabo dele.')(PCS.filter(p=>!p.ponto).length));else if(ativo[k])dica('Clique num número para seguir o cabo até a origem.')});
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
rot.find(r=>r.s.id=='circ1')?.p.set(12,H+1.2,5);rot.find(r=>r.s.id=='auditorio')?.p.set(2.8,1.6,10);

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
 quadroEd();uT.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/innerHeight;uT.uTempo.value=calmo?0:t;
 if(ativo.alcwifi)for(const o of CAMADAS.alcwifi)if(o.userData.onda){const k=calmo?1:(t*.28+o.userData.onda[1])%1;o.scale.set(k,1,k);o.material.opacity=.7*(1-k)}
 if(modo=='maquete')rotulos();
 tMapa+=dt;if(tMapa>.12&&modo!='inicio'){tMapa=0;if(!$('#mapaB').hidden)desenhaMapa();nomeSala()}}
function setFov(f){if(Math.abs(cam.fov-f)>.05){cam.fov=trans?cam.fov+(f-cam.fov)*.12:f;cam.updateProjectionMatrix()}}
const caixas=[];function rotulos(){caixas.length=0;for(const r of rot){const vis=r.s.n==andarM&&!ativo.rede&&!ativo.elet&&!ativo.cftv&&!ativo.ded&&!ativo.wifi&&!ativo.alcwifi&&!ativo.alccam&&!ativo.zonas&&!guia;if(!vis||r.some){r.b.hidden=true;continue}v1.copy(r.p).project(cam);r.b.hidden=false;const w=r.w||(r.w=r.b.offsetWidth||80),x=(v1.x+1)/2*innerWidth-w/2;let y=(1-v1.y)/2*innerHeight-15;for(const c of caixas)if(x<c[0]+c[2]+2&&x+w>c[0]-2&&Math.abs(y-c[1])<31)y=c[1]+31;caixas.push([x,y,w]);r.b.style.transform=`translate(${x|0}px,${y|0}px)`}}
function nomeSala(){let a='Frente do prédio',b='Posto Girassol, ES-230, São Gabriel da Palha';if(modo=='maquete'){const inst=$('#bInst').getAttribute('aria-pressed')=='true';a=inst?'Instalações':'Maquete da nova sede';b=inst?NCAB+' cabos de rede e '+TOMADAS.length+' tomadas':'30 × 15 m, 776,80 m² construídos'}else{const n=andar(),s=SALAS.find(s=>s.n==n&&eu.x>=s.r[0]&&eu.x<=s.r[2]&&eu.z>=s.r[1]&&eu.z<=s.r[3]);if(s){a=s.nome;b=s.area+' · '+s.pts}else if(eu.z<0){a='Fundos do prédio';b=''}else if(eu.z<15&&eu.x>0&&eu.x<30){a='Salão';b='254,85 m², pé-direito duplo'}else if(eu.z<15){a='Lateral do prédio';b=''}}if(a+b!=salaAt){salaAt=a+b;$('#sala').textContent=a;$('#salaS').textContent=b}}
const rel=new T.Clock();let parado=false;
function desenha(){R.autoClear=false;R.clear();R.render(cena,cam);if(uni.uRX.value)R.clearDepth();if(cenaI.visible)R.render(cenaI,cam)}
function laco(){if(parado)return;requestAnimationFrame(laco);const dt=Math.min(.06,rel.getDelta());quadro(dt,rel.elapsedTime);desenha();
 acc+=dt;if(++quadros2==50){const m=acc/50;if(m>.03&&pr>.75&&!document.hidden){pr=Math.max(.75,pr*.82);R.setPixelRatio(pr);redim()}quadros2=0;acc=0}}
redim();visivelGrupos();porHora(0);R.compile(cena,cam);
window.PRONTO=true;$('#carga').hidden=true;$('#bts').hidden=false;laco();
window.sede={abreGuia,irPonto,verLocal,eu,marcadores:()=>clicaveis,raioX,liga,solta1,ficha,orb,cam,R,cena,muda,porHora,por3D,rota,TOUR,passeio,quadro,visivelGrupos,ativo,andarM:v=>{andarM=v;visivelGrupos()},pare(){parado=true},fim(){parado=true;try{R.dispose();R.forceContextLoss()}catch(e){}},ed:{ELS,DEF,CAT,PCS,REDE,CAM,ELET,SALAS,CORM,TOUR},get vista(){return{modo,andarM,orb:{...orb},eu:{...eu},hora}},foto(){desenha();return cv.toDataURL('image/jpeg',.85)},get modo(){return modo}};
/* ================= editor ================= */
const h=(t,a={},...f)=>{const e=document.createElement(t);for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e[k]=v;else if(k=='class')e.className=v;else if(k=='value')e.value=v;else if(k=='checked')e.checked=v;else e.setAttribute(k,v===true?'':v)}e.append(...f.flat(9).filter(x=>x!=null&&x!==false&&x!==''&&x!==0));return e};
// troca o conteúdo de um painel sem perder o clique nem o foco de quem está digitando
let dedoP=false,pendP=false;addEventListener('pointerdown',()=>dedoP=true,true);for(const t of ['pointerup','pointercancel'])addEventListener(t,()=>{dedoP=false;if(pendP)setTimeout(redesenha,40)},true);
const enche=(P,...f)=>{const F=()=>[...P.querySelectorAll('input,select,textarea,button,summary')],i=F().indexOf(document.activeElement);P.replaceChildren(...f.flat(9).filter(x=>x!=null&&x!==false&&x!==''&&x!==0));if(i>=0){const v=F();if(v[i])v[i].focus({preventScroll:true})}};
function redesenha(){if(dedoP){pendP=true;return}pendP=false;painel();prop();topoEd()}
let SEL=null,aba=VOLTA&&VOLTA.aba||'obj',pegaLugar=null,ultClique=null,encaixa=true;const f2=v=>(+v).toFixed(2).replace('.',','),nu=v=>parseFloat(String(v).replace(',','.')),copia=o=>JSON.parse(JSON.stringify(o));
const cxSel=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:'#ff7a1a',depthTest:false,transparent:true,toneMapped:false}));cxSel.renderOrder=20;cxSel.visible=false;cena.add(cxSel);
const alcas=[0,1,2,3].map(i=>{const m=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:'#ff7a1a',depthTest:false,transparent:true,toneMapped:false}));m.renderOrder=21;m.visible=false;m.userData.alca=i;cena.add(m);return m});
const obj=id=>ED.obj[id]||(ED.obj[id]={}),limpaObj=id=>{const m=ED.obj[id];if(!m)return;for(const k of ['dx','dz','ry'])if(!m[k])delete m[k];for(const k of ['sx','sy','sz'])if(m[k]==1)delete m[k];if(!Object.keys(m).length)delete ED.obj[id]};
const rectDe=e=>((ED.obj[e.id]||{}).r||e.args.slice(1,5)).slice();
/* toda edição passa por aqui: guarda o antes, aplica, redesenha só o que mudou */
function edita(fn){const antes=JSON.stringify(ED);fn();for(const id in ED.obj)limpaObj(id);if(JSON.stringify(ED)==antes)return;HOST.guarda(antes);sincroniza(JSON.parse(antes));if(window.event&&window.event.type=='change')setTimeout(redesenha);else redesenha()}
function sincroniza(A){const dif=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>JSON.stringify(a[k])!=JSON.stringify(b[k])),muda=new Set(dif(A.obj,ED.obj));
 for(const id of dif(A.novos,ED.novos)){const e=DEF[id];if(e){for(const p of e.partes||[])p.removeFromParent();ELS.splice(ELS.indexOf(e),1);delete DEF[id]}if(ED.novos[id]){const q=novoEl(id);if(q){DEF[id]=q;ELS.push(q);muda.add(id)}}}
 for(const id of muda)if(DEF[id])refazEl(DEF[id]);
 if(SEL&&SEL.e){SEL.e=DEF[SEL.e.id];if(!SEL.e||(ED.obj[SEL.e.id]||{}).apagado)SEL=null}if(SEL&&SEL.p&&(!(pontoDe(SEL.p))||(ED.pontos[SEL.p]||{}).apagado))SEL=null;
 pintaMats();pontosEd();nomesEd();rotEd();visivelGrupos();mostraSel()}
/* ---------- pontos ---------- */
const chaveP=id=>id>199?'elet:'+(id-200):id>100?'cam:'+(id-100):'rede:'+id,numP=k=>{const [c,n]=k.split(':');return{rede:0,cam:100,elet:200}[c]+ +n};
const nasceu={};for(const o of clicaveis){const k=chaveP(o.userData.info.id),[c,n]=k.split(':'),e={rede:REDE,cam:CAM,elet:ELET}[c].find(q=>q[0]==n);nasceu[k]={x:e[1],z:e[2],px:o.position.x,pz:o.position.z}}
function pontoDe(k){const o=ORIG_P[k],m=ED.pontos[k]||{},c=k.split(':')[0];if(!o&&!m.novo)return null;const e=o||[];return{k,c,num:+k.split(':')[1],x:m.x??e[1],z:m.z??e[2],n:c=='cam'?0:m.n??e[3],tipo:c=='cam'?'cam':m.tipo??e[4],nome:m.nome??(c=='cam'?e[7]:e[5])??'',qtd:m.qtd??e[6]??'1',dir:m.dir??(c=='cam'&&e[3]?Math.round(Math.atan2(e[3][0],e[3][1])*180/Math.PI):0),ang:m.ang??e[4],alc:m.alc??e[5],raio:m.raio??RAIO_AP[k.split(':')[1]]??6,atende:m.atende??(ZONA[k.split(':')[1]]||{}).at??''}}
const marcaK=k=>clicaveis.find(o=>chaveP(o.userData.info.id)==k);
function pontosEd(){for(const k in ED.pontos)if(ED.pontos[k].novo&&!marcaK(k)){const p=pontoDe(k),y=p.tipo=='ap'?2.35:p.c=='cam'?2.7:p.tipo=='ar'?2.4:1,o=marca({cam:'cftv',elet:p.tipo=='ar'||p.tipo=='ded'?'ded':'elet',rede:p.tipo=='ap'?'wifi':'rede'}[p.c],p.n,p.num,p.x,y,p.z,p.c=='cam'?'#c62a2a':CORES[p.tipo]||'#00a985',{id:numP(k),t:p.nome,d:[]},p.c=='elet');nasceu[k]={x:p.x,z:p.z,px:p.x,pz:p.z}}
 for(const o of clicaveis){const k=chaveP(o.userData.info.id),p=pontoDe(k),b=nasceu[k];if(!p||!b)continue;o.position.x=b.px+p.x-b.x;o.position.z=b.pz+p.z-b.z}}
/* ---------- nomes sobre os lugares ---------- */
let etiq=[];const lugares=()=>ELS.filter(e=>!(ED.obj[e.id]||{}).apagado&&e.cap).flatMap(e=>e.cap.listas[16].map(q=>({chave:q.chave,x:q[0],z:q[2],n:q[4],e})));
function nomesEd(){for(const s of etiq){s.removeFromParent();s.material.map.dispose()}etiq=[];const L=new Map(lugares().map(l=>[l.chave,l]));for(const p of ED.equipe||[]){const l=L.get(p.lugar);if(!l||!p.nome)continue;const c=document.createElement('canvas'),g=c.getContext('2d'),F='700 40px "Space Grotesk",sans-serif';g.font=F;const w=c.width=Math.ceil(g.measureText(p.nome).width)+36;c.height=58;g.font=F;g.fillStyle='#14302a';g.beginPath();g.roundRect(0,0,w,58,14);g.fill();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(p.nome,18,31);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:m,depthTest:false,transparent:true,fog:false,toneMapped:false}));s.position.set(l.x,l.n*H+1.45,l.z);s.userData={n:l.n,asp:w/58};s.renderOrder=8;cena.add(s);etiq.push(s)}}
function rotEd(){for(const r of rot){const m=ED.salas[r.s.id]||{};r.b.textContent=(m.nome??ORIG_S[r.s.id]?.nome??r.s.nome).replace('Salão: ','');r.w=0;r.some=!!m.apagado;const q=m.r||(ORIG_S[r.s.id]||r.s).r;if(m.r)r.p.set((q[0]+q[2])/2,r.s.n*H+1.5,(q[1]+q[3])/2)}}
/* ---------- seleção ---------- */
const nPlano=new T.Plane(),pt=new T.Vector3();
function mira2(e){ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam)}
const noPlano=y=>{nPlano.set(new T.Vector3(0,1,0),-y);return ray.ray.intersectPlane(nPlano,pt)?[pt.x,pt.z]:null};
function sob(){const v=ELS.flatMap(e=>(e.partes||[]).filter(p=>p.parent&&p.parent.visible)),r=[];const hs=ray.intersectObjects(v,true);for(const vid of [0,1])for(const q of hs){if(VIDROS.has(q.object.name)!=!!vid)continue;let o=q.object;while(o&&!o.userData.el)o=o.parent;if(o&&!r.some(x=>x.e==o.userData.el))r.push({e:o.userData.el,y:q.point.y})}return r}
function edClique(e){mira2(e);
 if(pegaLugar){const g=noPlano(andarM*H+.75);if(!g)return;const L=lugares().filter(l=>l.n==andarM).map(l=>[Math.hypot(l.x-g[0],l.z-g[1]),l]).sort((a,b)=>a[0]-b[0])[0];if(!L||L[0]>1.6){aviso('Clique mais perto de um computador.');return}const i=pegaLugar.i;pegaLugar=null;edita(()=>{const q=ED.equipe.find(p=>p.lugar==L[1].chave);if(q&&q!=ED.equipe[i])q.lugar=ED.equipe[i].lugar||'';ED.equipe[i].lugar=L[1].chave});aviso('Lugar escolhido.');return}
 const s=ray.intersectObjects(clicaveis.filter(o=>o.visible))[0];if(s){seleciona({p:chaveP(s.object.userData.info.id)});return}
 const l=sob();if(!l.length){seleciona(null);return}let i=0;if(ultClique&&Math.hypot(ultClique[0]-e.clientX,ultClique[1]-e.clientY)<6&&SEL&&SEL.e){const a=l.findIndex(q=>q.e==SEL.e);i=(a+1)%l.length}ultClique=[e.clientX,e.clientY];seleciona({e:l[i].e})}
function seleciona(s){SEL=s;mostraSel();prop()}
function mostraSel(){cxSel.visible=!!SEL;for(const a of alcas)a.visible=false;if(!SEL)return;if(SEL.p){const o=marcaK(SEL.p);if(!o){cxSel.visible=false;return}cxSel.position.copy(o.position);cxSel.scale.setScalar(.5);return}
 const b=SEL.e.cx3,m=ED.obj[SEL.e.id]||{};cxSel.position.set((b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2);cxSel.scale.set(b[3]-b[0]+.06,b[4]-b[1]+.06,b[5]-b[2]+.06);
 if(RECT.has(SEL.e.tipo)&&!((m.ry||0)%360)){const r=rectDe(SEL.e),dx=m.dx||0,dz=m.dz||0,w=r[2]-r[0],d=r[3]-r[1],y=SEL.e.n*H+(SEL.e.tipo=='mesa'||SEL.e.tipo=='bancada'?.8:1.2);[[r[0],(r[1]+r[3])/2],[r[2],(r[1]+r[3])/2],[(r[0]+r[2])/2,r[1]],[(r[0]+r[2])/2,r[3]]].forEach(([x,z],i)=>{alcas[i].position.set(x+dx,y,z+dz);alcas[i].visible=i<2?w>.3||d<=.3:d>.3||w<=.3})}}
/* ---------- arrastar ---------- */
cv.addEventListener('pointerdown',e=>{if(!EDITA||pegaLugar||dedos.size>1||e.button)return;mira2(e);
 const a=ray.intersectObjects(alcas.filter(q=>q.visible))[0];if(a){const y=a.object.position.y;const g=noPlano(y);ARR.on={tipo:'alca',i:a.object.userData.alca,y,g,r0:rectDe(SEL.e),antes:JSON.stringify(ED)};return}
 if(!SEL)return;if(SEL.p){const o=marcaK(SEL.p);if(o&&o.visible&&ray.intersectObject(o)[0]){const p=pontoDe(SEL.p);ARR.on={tipo:'ponto',y:o.position.y,g:noPlano(o.position.y),x:p.x,z:p.z,antes:JSON.stringify(ED)}}return}
 const q=sob().find(q=>q.e==SEL.e);if(q){const m=ED.obj[SEL.e.id]||{};ARR.on={tipo:'el',y:q.y,g:noPlano(q.y),dx:m.dx||0,dz:m.dz||0,antes:JSON.stringify(ED)}}});
const grade=(v,e)=>encaixa&&!e.altKey?Math.round(v*20)/20:Math.round(v*100)/100;
cv.addEventListener('pointermove',e=>{const A=ARR.on;if(!A||!A.g)return;mira2(e);const g=noPlano(A.y);if(!g)return;let dx=g[0]-A.g[0],dz=g[1]-A.g[1];if(!A.foi&&Math.hypot(dx,dz)<.04)return;A.foi=1;dx=grade(dx,e);dz=grade(dz,e);if(e.shiftKey){if(Math.abs(dx)>Math.abs(dz))dz=0;else dx=0}
 if(A.tipo=='el'){A.mx=dx;A.mz=dz;for(const p of SEL.e.partes)p.position.set(dx,0,dz);const b=SEL.e.cx3;cxSel.position.set((b[0]+b[3])/2+dx,(b[1]+b[4])/2,(b[2]+b[5])/2+dz);for(const a of alcas)a.visible=false;medida(dx,dz)}
 else if(A.tipo=='ponto'){const m=ED.pontos[SEL.p]||(ED.pontos[SEL.p]={});m.x=+(A.x+dx).toFixed(2);m.z=+(A.z+dz).toFixed(2);pontosEd();mostraSel();medida(dx,dz)}
 else{const r=A.r0.slice(),k=[0,2,1,3][A.i],mn=.1;r[k]=+(r[k]+(A.i<2?dx:dz)).toFixed(3);if(r[2]-r[0]<mn||r[3]-r[1]<mn)return;obj(SEL.e.id).r=r;refazEl(SEL.e);mostraSel();R.shadowMap.needsUpdate=true;const w=Math.max(r[2]-r[0],r[3]-r[1]);aviso(f2(A.i<2?r[2]-r[0]:r[3]-r[1])+' m',1)}});
const medida=(x,z)=>aviso((x?f2(Math.abs(x))+' m para a '+(x>0?'direita':'esquerda'):'')+(x&&z?', ':'')+(z?f2(Math.abs(z))+' m para '+(z>0?'a frente':'os fundos'):'')||'0 m',1);
function fimArr(){const A=ARR.on;ARR.on=false;if(!A||!A.foi)return;mov=99;const novo=()=>{if(A.tipo=='el'){const e=SEL.e;const m=obj(e.id);m.dx=+(A.dx+(A.mx||0)).toFixed(3);m.dz=+(A.dz+(A.mz||0)).toFixed(3);const jt=$('#levaP')?$('#levaP').checked:true;if(jt)levaPontos(e,A.mx||0,A.mz||0)}};
 if(A.tipo=='el'){for(const p of SEL.e.partes)p.position.set(0,0,0);edita(novo)}else{const d=JSON.stringify(ED);HOST.poe(JSON.parse(A.antes));const antes=A.antes;HOST.poe(JSON.parse(d));if(d!=antes){HOST.guarda(antes);sincroniza(JSON.parse(antes));redesenha()}}}
for(const t of ['pointerup','pointercancel'])cv.addEventListener(t,fimArr,{capture:true});
// a caixa de piso e as tomadas vão junto com a mesa
const comPC=e=>e.cap.listas[16].length>0;
function levaPontos(e,dx,dz){if(!comPC(e)||(!dx&&!dz))return;const b=e.cx3;for(const k of new Set([...Object.keys(ORIG_P),...Object.keys(ED.pontos)])){const p=pontoDe(k);if(!p||p.n!=e.n||p.tipo!='piso'||(ED.pontos[k]||{}).apagado)continue;if(p.x>b[0]&&p.x<b[3]&&p.z>b[2]&&p.z<b[5]){const m=ED.pontos[k]||(ED.pontos[k]={});m.x=+(p.x+dx).toFixed(2);m.z=+(p.z+dz).toFixed(2)}}}
/* ---------- ações ---------- */
const novoId=p=>{let i=1;while(ED.novos[p+i]||ED.obj[p+i]||ED.salas[p+i])i++;return p+i};
const centroVista=()=>[+Math.max(.6,Math.min(29.4,orb.x)).toFixed(1),+Math.max(.6,Math.min(14.4,orb.z)).toFixed(1)];
// computador novo já nasce com a caixa de piso: um cabo para cada e duas tomadas para cada
function pontosDe(id,q,n,x,z){if(!q)return;const nn=c=>Math.max(...[...Object.keys(ORIG_P),...Object.keys(ED.pontos)].filter(k=>k.startsWith(c+':')).map(k=>+k.split(':')[1]))+1,a=nn('rede'),b=nn('elet');x=+x.toFixed(2);z=+z.toFixed(2);if(a<100)ED.pontos['rede:'+a]={novo:1,de:id,tipo:'piso',n,x,z,nome:q>1?'Bancada nova':'Mesa nova',qtd:String(q)};if(b<100)ED.pontos['elet:'+b]={novo:1,de:id,tipo:'piso',n,x:+(x+.2).toFixed(2),z,nome:q>1?'Bancada nova':'Mesa nova',qtd:q*2+' tomadas'}}
const PCSDE={posto1:1,mesaL:1,bancada4:4,bancada10:10};
function acrescenta(tipo){const id=novoId('n'),[x,z]=centroVista();edita(()=>{ED.novos[id]={tipo,n:andarM,x,z};pontosDe(id,PCSDE[tipo],andarM,x,z)});seleciona({e:DEF[id]});aviso('Arraste para o lugar certo.')}
function duplica(){if(!SEL||!SEL.e)return;const e=SEL.e,id=novoId('n'),m=copia(ED.obj[e.id]||{});m.dx=(m.dx||0)+.5;m.dz=(m.dz||0)+.5;edita(()=>{ED.novos[id]=ED.novos[e.id]?copia(ED.novos[e.id]):{tipo:'copia',de:e.id,n:e.n};ED.obj[id]=m;pontosDe(id,e.cap.listas[16].length,e.n,e.c[0]+m.dx,e.c[1]+m.dz)});seleciona({e:DEF[id]})}
function apaga(){if(!SEL)return;if(SEL.p){const k=SEL.p;SEL=null;edita(()=>{if(ED.pontos[k]&&ED.pontos[k].novo)delete ED.pontos[k];else ED.pontos[k]={apagado:1}});return}const id=SEL.e.id;SEL=null;edita(()=>{const usado=Object.values(ED.novos).some(q=>q.de==id);if(ED.novos[id]&&!usado){delete ED.novos[id];delete ED.obj[id]}else obj(id).apagado=1;for(const k in ED.pontos)if(ED.pontos[k].de==id)delete ED.pontos[k];for(const p of ED.equipe||[])if((p.lugar||'').startsWith(id+'/'))p.lugar=''})}
function gira(g){if(!SEL||!SEL.e)return;edita(()=>{const m=obj(SEL.e.id);m.ry=(((m.ry||0)+g)%360+360)%360})}
function anda2(x,z){if(!SEL)return;if(SEL.p){const p=pontoDe(SEL.p);edita(()=>{const m=ED.pontos[SEL.p]||(ED.pontos[SEL.p]={});m.x=+(p.x+x).toFixed(2);m.z=+(p.z+z).toFixed(2)});return}edita(()=>{const m=obj(SEL.e.id);m.dx=+((m.dx||0)+x).toFixed(3);m.dz=+((m.dz||0)+z).toFixed(3);levaPontos(SEL.e,x,z)})}
function abrePorta(){const e=SEL.e,m=copia(ED.obj[e.id]||{}),r=rectDe(e),hor=r[2]-r[0]>r[3]-r[1],i=hor?0:1,c=(r[i]+r[i+2])/2,ids=[novoId('n')];const meio=[(r[0]+r[2])/2+(m.dx||0),(r[1]+r[3])/2+(m.dz||0)];
 edita(()=>{const parte=(a,b)=>{const id=novoId('n'),q=r.slice();q[i]=a;q[i+2]=b;ED.novos[id]=ED.novos[e.id]?copia(ED.novos[e.id]):{tipo:'copia',de:e.id,n:e.n};ED.obj[id]={...m,r:q}};parte(r[i],c-.4);parte(c+.4,r[i+2]);const p=novoId('n');ED.novos[p]={tipo:'porta',n:e.n,x:+meio[0].toFixed(3),z:+meio[1].toFixed(3)};if(!hor)ED.obj[p]={ry:90};ids[0]=p;if(ED.novos[e.id]&&!Object.values(ED.novos).some(q=>q.de==e.id)){delete ED.novos[e.id];delete ED.obj[e.id]}else obj(e.id).apagado=1});seleciona({e:DEF[ids[0]]});aviso('Porta aberta no meio da parede.')}
function aviso(t,rapido){const d=$('#dica');clearTimeout(dicaT);d.textContent=t;d.style.opacity=1;dicaT=setTimeout(()=>d.style.opacity=0,rapido?1200:5000)}
/* ---------- painel do objeto ---------- */
const campo=(t,v,f,o={})=>h('label',{class:'cp'},t,h('input',{value:v,inputmode:o.txt?null:'decimal',maxlength:o.max||90,onchange:e=>f(o.txt?e.target.value.trim():nu(e.target.value)),onkeydown:e=>{if(e.key=='Enter')e.target.blur()}}));
const corIn=(t,v,f,volta)=>h('div',{class:'co'},h('input',{type:'color',value:v,'aria-label':t,onchange:e=>f(e.target.value)}),h('span',{},t),volta&&h('button',{class:'lk',onclick:volta},'Original'));
let propDe=null;function prop(){const P=$('#prop'),qual=SEL&&(SEL.p||SEL.e.id);if(qual!=propDe)P.scrollTop=0;propDe=qual;P.hidden=!SEL;if(!SEL)return P.replaceChildren();const X=h('button',{class:'x','aria-label':'Fechar',onclick:()=>seleciona(null)},'×');
 if(SEL.p){const p=pontoDe(SEL.p),poe=(k,v)=>edita(()=>{const m=ED.pontos[SEL.p]||(ED.pontos[SEL.p]={});m[k]=v}),num=(k,a,b)=>v=>{if(v>=a&&v<=b)poe(k,v);else{aviso(`Use um valor entre ${a} e ${b}.`);prop()}};
  enche(P,X,h('h3',{},(p.c=='cam'?'Câmera ':p.tipo=='ap'?'Wi-Fi ':'Ponto ')+p.num),h('p',{class:'sb'},p.c=='cam'?'Câmera':(p.c=='elet'?NOMESE:NOMES)[p.tipo]),campo(p.c=='cam'?'O que ela vê':'Nome',p.nome,v=>v&&poe('nome',v),{txt:1}),
   h('div',{class:'g2'},campo('Da esquerda (m)',f2(p.x),num('x',-6,36)),campo('Dos fundos (m)',f2(p.z),num('z',-6,20))),
   p.c!='cam'&&p.tipo!='ap'&&campo(p.c=='rede'?'Quantidade de cabos (ex.: 4 + 1 reserva)':'Quantidade (ex.: 4 tomadas)',p.qtd,v=>/^\d+/.test(v)?poe('qtd',v):aviso('Comece pela quantidade, por exemplo: 4.'),{txt:1}),
   p.tipo=='ap'&&[campo('Salas que atende',p.atende,v=>poe('atende',v),{txt:1,max:200}),campo('Raio estimado (m)',f2(p.raio),num('raio',1,20))],
   p.c=='cam'&&h('div',{class:'g3'},campo('Direção (°)',p.dir,num('dir',-360,360)),campo('Abertura (°)',p.ang,num('ang',10,180)),campo('Alcance (m)',p.alc,num('alc',1,60))),p.c=='cam'&&h('p',{class:'sb'},'Direção: 0° aponta para a frente do prédio, 90° para a direita.'),
   h('p',{class:'sb'},'Arraste o número para mover. O cabo é refeito em “Ver pronto”.'),h('div',{class:'bts'},h('button',{class:'per',onclick:apaga},'Apagar'),ORIG_P[SEL.p]&&ED.pontos[SEL.p]&&h('button',{onclick:()=>edita(()=>{delete ED.pontos[SEL.p]})},'Voltar ao original')));return}
 const e=SEL.e,m=ED.obj[e.id]||{},re=RECT.has(e.tipo),r=rectDe(e),cx=e.c[0]+(m.dx||0),cz=e.c[1]+(m.dz||0),w=re?r[2]-r[0]:e.dim[0]*(m.sx||1),d=re?r[3]-r[1]:e.dim[2]*(m.sz||1),ht=e.dim[1]*(m.sy||1),tam=(i,v)=>{if(!(v>=.05&&v<=40)){aviso('Use um tamanho entre 0,05 e 40 m.');prop();return}edita(()=>{const q=obj(e.id);if(re){const c=(r[i]+r[i+2])/2;const s=r.slice();s[i]=+(c-v/2).toFixed(3);s[i+2]=+(c+v/2).toFixed(3);q.r=s}else q[i?'sz':'sx']=+(v/e.dim[i?2:0]).toFixed(4)})};
 const soCad=!e.cap.lote.length&&!e.cap.filhos.length,seats=e.cap.listas[16];
 enche(P,X,h('h3',{},e.nome),h('p',{class:'sb'},e.n?'2º andar':'Térreo'),
  e.tipo=='placa'&&campo('Texto da placa',m.txt??e.args[1],v=>v&&edita(()=>{obj(e.id).txt=v}),{txt:1,max:40}),
  h('div',{class:'g2'},campo('Da esquerda (m)',f2(cx),v=>v>-60&&v<90&&edita(()=>{obj(e.id).dx=+(v-e.c[0]).toFixed(3)})),campo('Dos fundos (m)',f2(cz),v=>v>-60&&v<90&&edita(()=>{obj(e.id).dz=+(v-e.c[1]).toFixed(3)}))),
  !soCad&&h('div',{class:'g3'},campo('Largura (m)',f2(w),v=>tam(0,v)),campo('Fundo (m)',f2(d),v=>tam(1,v)),campo('Altura (m)',f2(ht),v=>{if(v>=.05&&v<=10)edita(()=>{obj(e.id).sy=+(v/e.dim[1]).toFixed(4)});else{aviso('Use uma altura entre 0,05 e 10 m.');prop()}})),
  h('div',{class:'gi'},campo('Giro (°)',m.ry||0,v=>isFinite(v)&&edita(()=>{obj(e.id).ry=((v%360)+360)%360})),h('button',{onclick:()=>gira(-90),'aria-label':'Girar 90 graus para a direita'},'↻ 90°'),h('button',{onclick:()=>gira(90),'aria-label':'Girar 90 graus para a esquerda'},'↺ 90°')),
  e.cap.lote.some(l=>l.m!='luz')&&corIn('Cor',m.cor||'#c9a77c',v=>edita(()=>{obj(e.id).cor=v}),m.cor&&(()=>edita(()=>{delete obj(e.id).cor}))),
  seats.length>0&&[h('h4',{},seats.length>1?'Quem senta aqui':'Quem usa este computador'),seats.map((q,i)=>{const p=(ED.equipe||[]).find(p=>p.lugar==q.chave);return h('label',{class:'cp li'},seats.length>1?String(i+1):'',h('select',{'aria-label':'Pessoa do lugar '+(i+1),onchange:ev=>{const v=ev.target.value;edita(()=>{for(const o of ED.equipe)if(o.lugar==q.chave)o.lugar='';if(v)ED.equipe[+v].lugar=q.chave})}},h('option',{value:''},'Ninguém'),(ED.equipe||[]).map((o,j)=>h('option',{value:j,selected:o==p},o.nome+' ('+o.setor+')'+(o!=p&&o.lugar?', muda de lugar':'')))))})],
  comPC(e)&&h('label',{class:'ck'},h('input',{type:'checkbox',id:'levaP',checked:HOST.leva!==false,onchange:ev=>HOST.leva=ev.target.checked}),'Levar junto a caixa de piso e as tomadas'),
  (e.tipo=='W'||e.tipo=='V')&&Math.max(w,d)>1.1&&!((m.ry||0)%360)&&h('button',{class:'lg',onclick:abrePorta},'Abrir uma porta no meio'),
  h('div',{class:'bts'},h('button',{onclick:duplica},'Duplicar'),h('button',{class:'per',onclick:apaga},'Apagar'),!ED.novos[e.id]&&ED.obj[e.id]&&h('button',{onclick:()=>edita(()=>{delete ED.obj[e.id]})},'Voltar ao original')))}
/* ---------- painel principal ---------- */
const CORNOME={parede:'Paredes',verde:'Cor de destaque',porcelanato:'Piso do térreo',madeira:'Piso do 2º andar',ceramica:'Piso dos banheiros',forro:'Forro',porta:'Portas',perfil:'Esquadrias',vidro:'Vidros internos',tampo:'Tampo das mesas',cadeira:'Cadeiras',banqueta:'Banquetas',divisoria:'Divisórias das bancadas',bege:'Sofás e poltronas',arquib:'Escadas e arquibancada',chapaL:'Fachada: chapa e brise',portico:'Fachada: pórtico',pedraF:'Fachada: pedra',tijolo:'Fachada: tijolo',vidroF:'Fachada: vidro',bloquete:'Piso do pátio',grama:'Grama'};
const abas=[['obj','Objetos'],['pon','Pontos'],['sal','Salas'],['equ','Equipe'],['cor','Cores'],['tex','Textos'],['ver','Versões']];
function abreAba(k){aba=k;HOST.aba=k;pegaLugar=null;if(SEL)seleciona(null);for(const c of ['rede','wifi','cftv','elet','ded'])ativo[c]=k=='pon';visivelGrupos();painel()}
function topoEd(){$('#edDes').disabled=!HOST.temDes();$('#edRef').disabled=!HOST.temRef()}
const secao=(t,...f)=>[h('h4',{},t),...f];
function painel(){for(const b of $$('#edAbas button'))b.setAttribute('aria-pressed',b.dataset.aba==aba);const C=$('#edC'),rol=C.scrollTop,mesma=C.dataset.a==aba;C.dataset.a=aba;let v=[];
 if(aba=='obj'){const ap=Object.keys(ED.obj).filter(id=>ED.obj[id].apagado&&DEF[id]);v=[h('p',{},'Clique em qualquer parede, porta, móvel ou equipamento para mudar. Clique de novo no mesmo lugar para pegar o que está atrás.'),
   ...secao('Acrescentar no '+(andarM?'2º andar':'térreo'),h('div',{class:'cat'},Object.entries(CAT).map(([k,c])=>h('button',{onclick:()=>acrescenta(k)},c.t)))),
   ap.length&&secao('Apagados ('+ap.length+')',h('div',{class:'ls'},ap.map(id=>h('div',{class:'it'},h('span',{},DEF[id].nome,h('small',{},DEF[id].n?'2º andar':'Térreo')),h('button',{class:'lk',onclick:()=>{edita(()=>{delete ED.obj[id].apagado});seleciona({e:DEF[id]})}},'Trazer de volta')))))]}
 if(aba=='pon'){const add=(c,tipo,qtd)=>{const nums=[...Object.keys(ORIG_P),...Object.keys(ED.pontos)].filter(k=>k.startsWith(c+':')).map(k=>+k.split(':')[1]);const n=Math.max(...nums)+1;if(n>99){aviso('Chegou ao limite de 99 pontos deste tipo.');return}const [x,z]=centroVista(),k=c+':'+n;edita(()=>{ED.pontos[k]=c=='cam'?{novo:1,tipo,n:0,x,z,nome:'Câmera nova',dir:0,ang:90,alc:12}:{novo:1,tipo,n:andarM,x,z,nome:tipo=='ap'?'Wi-Fi novo':'Ponto novo',...(tipo=='ap'?{raio:6,atende:''}:{qtd})}});seleciona({p:k});aviso('Arraste o número para o lugar certo.')};
   const ap=Object.keys(ED.pontos).filter(k=>ED.pontos[k].apagado);
   v=[h('p',{},'Clique num número da maquete para mover ou mudar. Arraste para o novo lugar.'),...secao('Acrescentar no '+(andarM?'2º andar':'térreo'),h('div',{class:'cat'},[['Rede na parede','rede','dados','1'],['Rede em caixa de piso','rede','piso','1'],['Rede para TV','rede','tv','1'],['Rede para impressora','rede','imp','1'],['Wi-Fi','rede','ap'],['Câmera','cam','cam'],['Tomada na parede','elet','par','2 tomadas'],['Tomada em caixa de piso','elet','piso','2 tomadas'],['Tomada para TV','elet','tv','2 tomadas'],['Circuito de ar','elet','ar','1 circuito'],['Circuito dedicado','elet','ded','1 circuito']].filter(a=>a[1]!='cam'||!andarM).map(([t,c,k,q])=>h('button',{onclick:()=>add(c,k,q)},t)))),
   ap.length&&secao('Apagados ('+ap.length+')',h('div',{class:'ls'},ap.map(k=>{const o=ORIG_P[k];return h('div',{class:'it'},h('span',{},k.split(':')[1]+' · '+(k.startsWith('cam')?o[7]:o[5]),h('small',{},{rede:'Rede',cam:'Câmera',elet:'Energia'}[k.split(':')[0]])),h('button',{class:'lk',onclick:()=>edita(()=>{delete ED.pontos[k]})},'Trazer de volta'))})))]}
 if(aba=='sal'){const ids=[...Object.keys(ORIG_S),...Object.keys(ED.salas).filter(k=>ED.salas[k].novo)].filter(k=>(ORIG_S[k]?.n??ED.salas[k].n)==andarM),poe=(id,k,x)=>edita(()=>{const a=ED.salas[id]||(ED.salas[id]={});const velho=a.nome??ORIG_S[id]?.nome;a[k]=x;if(k=='nome')for(const e of ELS)if(e.tipo=='placa'&&((ED.obj[e.id]||{}).txt??e.args[1])==velho)obj(e.id).txt=x});
   v=[h('p',{},'Nome e informações das salas do '+(andarM?'2º andar':'térreo')+'. Mudar o nome também muda a placa da porta.'),h('button',{class:'lg',onclick:()=>{const id=novoId('sala'),[x,z]=centroVista();edita(()=>{ED.salas[id]={novo:1,n:andarM,nome:'Nova sala',uso:'',pts:'',r:[+(x-1.5).toFixed(2),+(z-1.5).toFixed(2),+(x+1.5).toFixed(2),+(z+1.5).toFixed(2)]}})}},'Acrescentar sala'),
    ids.map(id=>{const m=ED.salas[id]||{},o=ORIG_S[id]||{},g=k=>m[k]??o[k]??'';if(m.apagado)return h('div',{class:'it'},h('span',{},o.nome,h('small',{},'Apagada')),h('button',{class:'lk',onclick:()=>edita(()=>{delete ED.salas[id]})},'Trazer de volta'));const r=g('r');const lim=(i,x)=>{const q=r.slice();q[i]=x;if(q[2]-q[0]<.5||q[3]-q[1]<.5||!isFinite(x)){aviso('A sala precisa ter pelo menos 0,50 m de cada lado.');return}poe(id,'r',q)};
     return h('details',{},h('summary',{},g('nome')),campo('Nome',g('nome'),x=>x&&poe(id,'nome',x),{txt:1,max:40}),campo('O que tem',g('uso'),x=>poe(id,'uso',x),{txt:1,max:160}),campo('Rede e Wi-Fi',g('pts'),x=>poe(id,'pts',x),{txt:1,max:160}),h('div',{class:'g2'},campo('Começa em (esquerda)',f2(r[0]),x=>lim(0,x)),campo('Termina em (direita)',f2(r[2]),x=>lim(2,x)),campo('Começa em (fundos)',f2(r[1]),x=>lim(1,x)),campo('Termina em (frente)',f2(r[3]),x=>lim(3,x))),h('div',{class:'bts'},h('button',{class:'per',onclick:()=>edita(()=>{if(m.novo)delete ED.salas[id];else ED.salas[id]={apagado:1}})},'Apagar'),!m.novo&&ED.salas[id]&&h('button',{onclick:()=>edita(()=>{delete ED.salas[id]})},'Voltar ao original')))})]}
 if(aba=='equ'){const E=ED.equipe||[],L=new Set(lugares().map(l=>l.chave)),set=[...new Set(E.map(p=>p.setor))],poe=(i,k,x)=>edita(()=>{E[i][k]=x}),livres=E.filter(p=>!L.has(p.lugar)).length;
   v=[h('p',{},E.length+(E.length==1?' pessoa':' pessoas')+(livres?', '+livres+' sem lugar. Quem não tem lugar não aparece no 3D.':'. Todas com lugar.')),h('button',{class:'lg',onclick:()=>{edita(()=>{(ED.equipe||(ED.equipe=[])).unshift({nome:'Nova pessoa',setor:set[0]||'TI',f:0,funcao:'',lugar:''})});$('#edC details').open=true}},'Acrescentar pessoa'),h('datalist',{id:'lset'},set.map(s=>h('option',{value:s}))),
    set.map(s=>[h('h4',{},s),E.map((p,i)=>p.setor!=s?null:h('details',{'data-i':i},h('summary',{},p.nome,!L.has(p.lugar)&&h('small',{},'Sem lugar')),campo('Nome',p.nome,x=>x&&poe(i,'nome',x),{txt:1,max:30}),h('label',{class:'cp'},'Setor',h('input',{value:p.setor,list:'lset',maxlength:30,onchange:ev=>ev.target.value.trim()&&edita(()=>{p.setor=ev.target.value.trim()})})),campo('Função',p.funcao||'',x=>poe(i,'funcao',x),{txt:1,max:40}),
      h('div',{class:'g2'},corIn('Camisa',p.camisa||'#0b8a6c',x=>poe(i,'camisa',x)),corIn('Cabelo',p.cabelo||'#241811',x=>poe(i,'cabelo',x))),h('div',{class:'g2'},h('label',{class:'ck'},h('input',{type:'checkbox',checked:!!p.f,onchange:ev=>poe(i,'f',ev.target.checked?1:0)}),'Cabelo comprido'),h('label',{class:'ck'},h('input',{type:'checkbox',checked:!!p.barba,onchange:ev=>poe(i,'barba',ev.target.checked?1:0)}),'Barba')),
      h('div',{class:'bts'},h('button',{onclick:()=>{pegaLugar={i};aviso('Agora clique no computador em que '+p.nome+' vai sentar.')}},'Escolher lugar'),h('button',{class:'per',onclick:()=>edita(()=>{E.splice(i,1)})},'Apagar'))))])]}
 if(aba=='cor')v=[h('p',{},'Muda o material em todo o prédio. Para pintar uma coisa só, clique nela.'),Object.entries(CORNOME).filter(([k])=>CORM[k]).map(([k,t])=>corIn(t,ED.mats[k]||CORM[k],x=>edita(()=>{ED.mats[k]=x}),ED.mats[k]&&(()=>edita(()=>{delete ED.mats[k]})))),h('p',{class:'sb'},'Pisos, madeira, pedra e tijolo têm textura: a cor escolhida tinge a textura.')];
 if(aba=='tex')v=[h('p',{},'Título e texto de cada parada do passeio guiado.'),ORIG_T.map((t,i)=>{const m=ED.textos[i]||{},poe=(k,x)=>x&&edita(()=>{(ED.textos[i]||(ED.textos[i]={}))[k]=x});return h('details',{},h('summary',{},(i+1)+'. '+(m.t||t.t)),campo('Título',m.t||t.t,x=>poe('t',x),{txt:1,max:60}),h('label',{class:'cp'},'Texto',h('textarea',{rows:5,maxlength:600,onchange:e=>poe('x',e.target.value.trim())},m.x||t.x)),ED.textos[i]&&h('button',{class:'lk',onclick:()=>edita(()=>{delete ED.textos[i]})},'Voltar ao original'))})];
 if(aba=='ver'){const nome=h('input',{placeholder:'Ex.: com 2 salas de reunião',maxlength:60,'aria-label':'Nome da versão'});v=[h('p',{},'Guarde uma cópia antes de testar uma ideia. Depois você pode voltar para ela.'),h('form',{class:'fv',onsubmit:async e=>{e.preventDefault();if(!nome.value.trim())return aviso('Dê um nome para a versão.');if(await HOST.guardaVersao(nome.value.trim())){nome.value='';aviso('Versão guardada.')}else aviso('Não consegui guardar a versão. Tente de novo.');painel()}},nome,h('button',{class:'pri'},'Guardar')),
   HOST.versoes.map(q=>h('div',{class:'it'},h('span',{},q.nome,h('small',{},new Date(q.quando).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))),h('button',{class:'lk',onclick:()=>{edita(()=>HOST.poe(JSON.parse(q.json)));aviso('Versão aberta. Use Desfazer para voltar.')}},'Abrir'),h('button',{class:'lk per',onclick:async e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Apagar mesmo?';return}if(!await HOST.apagaVersao(q.id))aviso('Não consegui apagar.');painel()}},'Apagar'))),
   ...secao('Começar de novo',h('p',{},'Desfaz todas as mudanças e volta ao projeto original. Dá para desfazer.'),h('button',{class:'lg',onclick:()=>{edita(()=>HOST.poe(HOST.vazio()));aviso('Voltou ao projeto original. Use Desfazer se mudar de ideia.')}},'Voltar ao projeto original'))]}
 const abertos=mesma?[...C.querySelectorAll('details')].map(d=>d.open):[];enche(C,...h('div',{},v).childNodes);if(mesma){const D=[...C.querySelectorAll('details')];if(D.length==abertos.length)D.forEach((d,i)=>d.open=abertos[i]);C.scrollTop=rol}else C.scrollTop=0}
/* ---------- entrada no modo de edição ---------- */
if(EDITA){document.body.classList.add('editando');$('#ed').hidden=false;$('#edDes').onclick=()=>passoH(-1);$('#edRef').onclick=()=>passoH(1);$('#edOk').onclick=()=>HOST.troca(false);$('#edCima').onclick=()=>{const c=$('#edCima').getAttribute('aria-pressed')!='true';orb.ph2=c?.12:.72;orb.th2=c?0:.3;$('#edCima').setAttribute('aria-pressed',c)};$('#edGrade').onclick=()=>{encaixa=!encaixa;$('#edGrade').setAttribute('aria-pressed',encaixa)};
 for(const b of $$('#edAbas button'))b.onclick=()=>abreAba(b.dataset.aba);
 addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const c=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();if(c&&k=='z'){e.preventDefault();passoH(e.shiftKey?1:-1)}else if(c&&k=='y'){e.preventDefault();passoH(1)}else if(c&&k=='d'){e.preventDefault();duplica()}else if(c)return;else if(k=='delete'||k=='backspace'){e.preventDefault();apaga()}else if(k=='r')gira(90);else if(k=='escape'){pegaLugar=null;seleciona(null)}else if(/^arrow/.test(k)&&SEL){e.preventDefault();const p=e.shiftKey?.01:.05,q=Math.round(orb.th/(Math.PI/2)),v={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k],a=q*Math.PI/2,co=Math.round(Math.cos(a)),si=Math.round(Math.sin(a));anda2((v[0]*co+v[1]*si)*p,(-v[0]*si+v[1]*co)*p)}});
 for(const b of $$('[data-and]')){const f=b.onclick;b.onclick=()=>{f();seleciona(null);painel()}}
 const q0=rotulos;nomesEd();rotEd()}
function passoH(d){const a=copia(ED);if(!HOST.anda(d))return;sincroniza(a);redesenha()}
function quadroEd(){if(!EDITA||!ARR.pronto)return;{const w=innerWidth,h=innerHeight,c=w<=820;cam.setViewOffset(w,h,c?0:-176,c?Math.round(h*.2):0,w,h)}for(const s of etiq){s.visible=s.userData.n==andarM&&aba!='pon';const e=Math.max(.16,orb.r*.0115);s.scale.set(e*s.userData.asp,e,1)}if(alcas[0].visible||alcas[2].visible){const s=orb.r*.0075;for(const a of alcas)a.scale.setScalar(s)}if(SEL&&SEL.p){const o=marcaK(SEL.p);if(o)cxSel.scale.setScalar(o.scale.x*1.15)}}
ARR.pronto=true;
if(VOLTA){$('#abre').hidden=true;$('#hud').hidden=false;Object.assign(orb,VOLTA.orb);if(VOLTA.hora)porHora(VOLTA.hora);if(EDITA){muda('maquete',true);porAndar(VOLTA.andarM==1&&VOLTA.modo!='inicio'?1:0);$('#rotulos').hidden=false;orb.r2=orb.r=Math.min(orb.r,32);if(VOLTA.modo!='maquete'){orb.x=15;orb.z=7.5;orb.th=orb.th2=0;orb.ph=orb.ph2=.12;orb.r=orb.r2=innerWidth<=820?44:31;$('#edCima').setAttribute('aria-pressed',true)}else $('#edCima').setAttribute('aria-pressed',false);orb.x2=orb.x;orb.z2=orb.z;abreAba(aba);prop();topoEd();dica(toque?'Toque num objeto para mudar. Arraste o fundo para girar, dois dedos para aproximar.':'Clique num objeto para mudar. Arraste o fundo para girar, botão direito para deslizar, role para aproximar.')}else{Object.assign(eu,VOLTA.eu);muda(VOLTA.modo=='andar'?'andar':'maquete',true);porAndar(VOLTA.andarM);visivelGrupos()}}

}

}
