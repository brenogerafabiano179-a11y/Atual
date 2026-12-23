# Nova sede da Atual Sistemas em 3D

Passeio virtual pela nova sede, montado sobre a planta de layout, o projeto de rede R02 os renders da fachada e imagens de satélite do terreno.

## Como abrir

Abra o `index.html` no navegador. É preciso internet, porque a biblioteca Three.js 0.160.1 e as fontes vêm de fora. Não há instalação nem etapa de build.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Página, estilos e textos da interface |
| `dados.js` | Salas, pontos de rede, câmeras, tomadas, racks e roteiro do passeio |
| `mundo.js` | Construção do prédio, móveis, fachada e iluminação |
| `instalacoes.js` | Cabos de rede, câmeras e energia, eletrocalhas, tomadas e quadros |
| `app.js` | Navegação, passeio guiado, maquete, mapa e camadas |
| `logo.js` | Logo da Atual embutida |

As medidas estão em metros: `x` vai da esquerda para a direita e `z` dos fundos para a frente.

## Computadores e cabos

São 82 postos com computador, cada um com o seu cabo de rede até o rack. Com a camada de rede ligada, clique num computador para destacar só o cabo dele.

## Limites do modelo

As alturas são estimadas, porque a planta só mostra o prédio visto de cima. Cores internas, laterais e fundos são sugestão. A lista completa está em "Sobre o modelo", dentro da página.
