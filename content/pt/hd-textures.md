---
source_sha: "c13bc635b99c"
title: "Texturas HD"
description: "Versões maiores e mais limpas das imagens originais, feitas no seu computador a partir do seu próprio disco."
weight: 2
---
No PlayStation, as imagens que cobrem os cenários e os personagens são minúsculas: uma letra pode ter seis pontos de largura. Um pacote HD troca essas imagens por versões quatro vezes maiores. Os desenhos continuam os mesmos; as bordas ficam suaves.

## Quais jogos têm

{{< hdtable >}}

## Faça o seu pacote

1. Primeiro compile o jogo, com o [guia de instalação]({{< ref "/get-started" >}}).
2. Siga a parte HD da página do seu jogo: ela dá o comando ou a opção exata.
3. No launcher, abra **Mods** e ligue a opção HD indicada na página do seu jogo: **HD Texture Packs** (pacotes de texturas HD) ou **HD Textures (from your disc)** (texturas HD, do seu disco).
4. Em **Settings** (configurações), escolha OpenGL e uma **resolução interna** de 4x ou mais. Na resolução original, você quase não veria a diferença.

## Como funciona: TwinPass HD

Um programa que amplia uma imagem minúscula precisa adivinhar, e muitas vezes estraga as letras finas. O TwinPass HD faz o trabalho em duas passadas:

1. **Limpar.** Uma regra simples arredonda as bordas serrilhadas. Ela não inventa nada.
2. **Suavizar.** O [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), um programa treinado com desenhos, parte dessa imagem limpa, então letras e rostos continuam legíveis. Ele precisa de uma placa de vídeo com Vulkan ou Metal e é baixado uma única vez, cerca de 50 MB.

Grand Theft Auto usa uma só passada, feita para a arte do próprio jogo.

## Dois tipos de pacote

- **Feito pelo seu computador**, a partir do seu disco. É o que esta página descreve.
- **Desenhado por um artista.** Você o coloca à mão na pasta `mods/texture-packs` do jogo. A ferramenta automática não mexe em um pacote que não foi feito por ela.

O jogo usa um pacote por vez. Não compartilhamos nenhum pacote: um pacote feito a partir do seu disco contém a arte do jogo, então guarde-o só para você.

## As imagens originais ainda aparecem

- A opção HD está desligada na página **Mods**, ou o renderizador não é OpenGL.
- Você carregou um save state feito sem o pacote. As imagens HD voltam na próxima tela.
- A cena acabou de começar: algumas imagens são carregadas na primeira vez que aparecem.
