---
source_sha: "901fbb255a30"
title: "Texturas HD"
description: "Texturas HD para jogos de PlayStation (PS1): cada imagem 4 vezes maior, em duas passadas, Scale2x e depois Real-ESRGAN. Feitas no seu computador, a partir do seu disco."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## O que é o DualPass HD {#dualpass}

O DualPass HD é o nosso método para fazer texturas HD para jogos de PlayStation (PS1). Ele deixa as imagens do jogo 4 vezes mais largas e 4 vezes mais altas, ou seja, 16 vezes mais pontos, em duas passadas. A passada 1 é o Scale2x, uma regra simples que arredonda as bordas serrilhadas e não inventa nada. A passada 2 é o [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), um modelo de IA que suaviza essa imagem limpa. Quem faz o pacote é o seu próprio computador, a partir do seu próprio disco.

{{< hd-pipeline >}}

## Por que duas passadas e não uma {#why}

As texturas do PlayStation são minúsculas: uma letra pode ter 6 pontos de largura. Um modelo de IA que amplia uma imagem assim 4 vezes de uma só vez precisa adivinhar: ele quebra as letras finas e apaga os padrões claros. Com o DualPass HD, o modelo parte de uma imagem que já está limpa e só precisa dobrá-la.

{{< hd-versus >}}

## Olhe mais de perto {#look}

Escolha uma textura. À esquerda está a imagem como ela é no disco. À direita, escolha com o que comparar: só a passada 1, só a IA ou as duas passadas.

{{< hd-lab >}}

## O que a ferramenta faz em volta das duas passadas {#tool}

Ampliar não basta: o jogo ainda precisa aceitar as novas imagens, e os ladrilhos ainda precisam se encaixar. Por isso a ferramenta também faz isto:

{{< hd-care >}}

## Quais jogos têm texturas HD {#games}

{{< hd-games >}}

Grand Theft Auto usa uma só passada, feita para a arte do próprio jogo. Os outros jogos desta lista usam o DualPass HD.

## Quanto de cada jogo está em HD {#count}

Enquanto um script joga, o jogo conta cada forma com textura que desenha e quantas encontraram a sua imagem HD. Este é o resultado, jogo por jogo.

{{< hd-count >}}

## Ative as texturas {#on}

1. Primeiro compile o jogo, com o [guia de instalação]({{< ref "/get-started" >}}).
2. Siga a parte HD da página do seu jogo: ela dá o comando ou a opção exata.
3. No launcher, abra **Mods** e ligue a opção HD indicada na página do seu jogo: **HD Texture Packs** (pacotes de texturas HD) ou **HD Textures (from your disc)** (texturas HD, do seu disco).
4. Em **Settings** (configurações), escolha OpenGL e uma **resolução interna** de 4x ou mais. Na resolução original, você quase não veria a diferença.

A passada 2 precisa de uma placa de vídeo com Vulkan ou Metal. O Real-ESRGAN é baixado uma única vez, cerca de 50 MB.

## Dois tipos de pacote {#packs}

- **Feito pelo seu computador**, a partir do seu disco. É o que esta página descreve.
- **Desenhado por um artista.** Você o coloca à mão na pasta `mods/texture-packs` do jogo. A ferramenta automática não mexe em um pacote que não foi feito por ela.

O jogo usa um pacote por vez. Não compartilhamos nenhum pacote: um pacote feito a partir do seu disco contém a arte do jogo, então guarde-o só para você.

## Limites {#limits}

- Um pacote HD deixa os desenhos originais maiores e mais limpos. Ele não redesenha nada. A IA da passada 2 suaviza e pode mudar um detalhe muito pequeno: um dente, um rebite, a granulação.
- Uma superfície pintada de uma única cor lisa não tem textura: um pacote não muda essa superfície.
- Os vídeos de um jogo não são texturas: eles ficam como estão.
- Algumas imagens não estão guardadas como texturas no disco: as imagens de tela cheia, os fundos distantes de Rayman, as sombras dos objetos em Micro Machines V3. Elas também ficam como estão.
- Um conjunto de cores que o jogo só cria enquanto está rodando, como um esmaecimento ou um destaque, usa a imagem da passada 1.
- Sem uma placa de vídeo capaz de fazer a passada 2, só a passada 1 é usada.

## As imagens originais ainda aparecem {#still}

- A opção HD está desligada na página **Mods**, ou o renderizador não é OpenGL.
- Você carregou um save state feito sem o pacote. As imagens HD voltam na próxima tela.
- A cena acabou de começar: algumas imagens são carregadas na primeira vez que aparecem.
