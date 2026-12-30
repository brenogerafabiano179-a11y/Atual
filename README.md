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
| `pessoas.js` | Funcionários ilustrativos: postura, caminhada, reuniões e idas ao refeitório e à TI |
| `nomes.js` | Opcional e fora do repositório: lista com o nome e a mesa de cada um. Sem ele, as pessoas são fictícias |
| `app.js` | Navegação, passeio guiado, maquete, mapa e camadas |
| `logo.js` | Logo da Atual embutida |

As medidas estão em metros: `x` vai da esquerda para a direita e `z` dos fundos para a frente.

## Computadores e cabos

São 82 postos com computador, cada um com o seu cabo de rede até o rack. Com a camada de rede ligada, clique num computador para destacar só o cabo dele.

## Guia das instalações

O botão "Instalações" abre um guia com cinco partes:

- **Geral**: como a internet, a rede e a energia funcionam, em seis passos.
- **Rede**: de onde sai cada cabo e por onde ele passa.
- **Wi-Fi**: quais salas cada roteador atende, com uma cor para cada um.
- **Câmeras**: o que cada câmera vê.
- **Energia**: onde fica cada uma das 179 tomadas e os 23 circuitos dedicados.

Dá para procurar por sala, clicar num ponto para seguir o cabo até a origem e usar "Ver no local" para ir até ele.

## Versão editável

A pasta `editor` tem outra navegação, em que dá para mover, girar, mudar o tamanho, pintar, acrescentar e apagar paredes, vidros, portas, móveis, computadores, pontos de rede, Wi-Fi, câmeras e tomadas, além de mudar salas, equipe, cores e textos. Ela não altera a navegação original.

Para usar, sirva a pasta (`python -m http.server`) e abra `editor/index.html`. Fora do Claude, as mudanças ficam salvas só no navegador. Escadas, lajes, luminárias e a estrutura da fachada mudam de cor, mas não de lugar.

## Limites do modelo

As alturas são estimadas, porque a planta só mostra o prédio visto de cima. Cores internas, laterais e fundos são sugestão. A lista completa está em "Sobre o modelo", dentro da página.
