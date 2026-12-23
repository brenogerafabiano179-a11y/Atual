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
 {id:'psi',nome:'PSI',n:1,r:[8.95,.15,11.45,4.15],area:'10,00 m²',uso:'1 mesa em L',pts:'1 ponto de dados',ir:[11,3.4,9.6,1.4]},
 {id:'dp',nome:'DP',n:1,r:[11.6,.15,14.1,4.15],area:'10,00 m²',uso:'1 mesa em L, paredes de vidro',pts:'1 ponto de dados em caixa de piso',ir:[12.1,3.5,13.6,1.4]},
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
[38,.25,1.3,1,'tv','Treinamento: TV','1'],[39,.25,2.2,1,'dados','Treinamento: instrutor','1 + 1 reserva'],[41,9.05,2.15,1,'dados','PSI: 1 posto','1'],
[42,13.8,2.15,1,'piso','DP: 1 posto','1'],[43,15,1.4,1,'piso','Financeiro: mesa em L','1'],[44,19.1,1.1,1,'tv','Financeiro: TV','1'],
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
[46,212,1064,'piso','Treinamento: 12 mesas, 1 por mesa','12 tomadas'],[47,70,1028,'tv','Treinamento: TV','2 tomadas'],[48,70,993,'par','Treinamento: instrutor','2 tomadas'],[50,424,1064,'par','PSI: mesa em L','3 tomadas'],
[51,619,1064,'piso','DP: mesa em L','3 tomadas'],[52,668,1033,'piso','Financeiro: mesa em L','3 tomadas'],[53,836,1021,'tv','Financeiro: TV','2 tomadas'],[54,836,1057,'par','Financeiro: ilha','4 tomadas'],[55,836,1109,'par','Financeiro: impressora','2 tomadas'],
[56,848,1028,'par','Desenvolvimento: mesa em L','3 tomadas'],[57,990,1033,'piso','Desenvolvimento: ilha 1','4 tomadas'],[58,1099,1033,'piso','Desenvolvimento: ilha 2','4 tomadas'],[59,1208,1033,'piso','Desenvolvimento: ilha 3','4 tomadas'],
[60,848,1069,'tv','Desenvolvimento: TV','2 tomadas'],[61,1239,1138,'par','Desenvolvimento: impressora','2 tomadas'],[62,1214,1262,'par','Diretoria 03: mesa em L','3 tomadas'],[63,1214,1433,'piso','Diretoria 02: mesa em L','3 tomadas'],[64,1214,1531,'piso','Diretoria 01: mesa em L','3 tomadas'],
[65,1045,1519,'pia','WC do 2º andar: lavatório','1 tomada'],[66,1049,1472,'par','Circulação: limpeza','2 tomadas'],[74,182,986,'ar','Treinamento: ar','1 circuito'],[75,424,1109,'ar','PSI: ar','1 circuito'],[76,583,986,'ar','DP: ar acima da janela','1 circuito'],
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
 {t:'TI: o coração da rede',p:[20.5,3.2,0],o:[20.1,.5,1.05],x:'Tudo sai daqui: 140 enlaces, 3 km de cabo Cat6, racks de 48U e 24U e 4 links de internet. O cabo mais longo tem 44,7 m, metade do limite da norma.'},
 {t:'Sala de reunião',p:[15.5,3.6,0],o:[18.4,1.8,1],x:'Mesa para seis, TV na parede e divisória de vidro para o salão.'},
 {t:'Refeitório',p:[7.3,2.2,0],o:[13,2,1],x:'34 m², cinco mesas, bancada, fogão e geladeira. A porta de correr abre para a área livre.'},
 {t:'Área livre',p:[12.6,-3,0],o:[8,-.8,1.2],x:'38,45 m² nos fundos do prédio, sob a cobertura desenhada na planta e acompanhados por duas câmeras.'},
 {t:'Mezanino',p:[12.5,5.15,1],o:[18.5,10.5,-.8],x:'No 2º andar, a circulação corre ao longo do vazio do salão. Daqui dá para ver toda a operação.'},
 {t:'Reunião e Treinamento',p:[7.9,3.3,1],o:[1.5,1.8,1],x:'Doze lugares para turmas. É a única área de alta densidade, por isso recebe um access point Wi-Fi 7.'},
 {t:'Financeiro',p:[14.9,3.5,1],o:[18.4,1.5,1],x:'Ilha de quatro, mesa em L, TV e impressora, com vidro voltado para o corredor.'},
 {t:'Desenvolvimento',p:[20.7,3.4,1],o:[27,1.4,1],x:'A maior sala do 2º andar, com 42 m²: três ilhas de quatro postos e uma mesa em L, junto à fachada de vidro dos fundos.'},
 {t:'Diretorias',p:[25.1,12.75,1],o:[28.9,13.9,1],x:'São três salas com divisórias de vidro, ligadas por um estar com vista para o salão. Esta é a Diretoria 01, a maior, com 13,8 m². Fim do passeio: agora explore no seu ritmo.'}
];
