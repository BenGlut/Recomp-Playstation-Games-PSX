---
source_sha: "ad8da66da214"
title: "Ajuda"
description: "Soluções para os problemas mais comuns destes ports de PS1: app danificado no macOS, disco recusado, a compilação para, não há música, faltam texturas HD ou saves."
weight: 4
---
## Download e primeira execução

### O macOS diz que o app não pode ser aberto ou está danificado

O download não é assinado pela Apple. Abra o **Terminal**, digite `xattr -dr com.apple.quarantine`, depois um espaço, arraste a pasta do jogo para a janela e aperte Enter. Abra o jogo de novo.

### O Windows mostra um aviso azul

O programa não é assinado pela Microsoft. Clique em **Mais informações** e depois em **Executar assim mesmo**, se você baixou o programa da página do projeto no GitHub.

### O macOS pergunta se o Terminal pode ler uma pasta

O jogo lê ali a imagem do seu disco. Clique em **Permitir**.

## O disco

### O instalador recusa o meu disco

- Escolha o arquivo `.cue`, não o `.bin`.
- Deixe o `.cue` e todos os `.bin` na mesma pasta, com os nomes originais.
- Confira o número de série: só a versão europeia funciona. As versões vendidas na América e no Japão são programas diferentes.
- Grand Theft Auto precisa dos seus onze arquivos `.bin` e não aceita um `.chd`.

## A compilação

### Faltam as ferramentas de compilação

Refaça o passo “Instale as ferramentas de compilação” do seu guia e depois abra o instalador de novo. No Mac, antes feche o Terminal e abra um novo. No Windows, aceite o download que o instalador oferece.

### A compilação é interrompida

Feche os programas pesados e tente de novo: a compilação precisa de memória. Se ela for interrompida no mesmo ponto, abra um relato com as últimas linhas mostradas.

### A compilação para com "No module named 'tomli'"

A instalação encontrou um Python antigo demais. Instale a versão 3.11 ou mais nova, no Mac com `brew install python`. Abra uma nova janela do Terminal e inicie o programa do jogo a partir dela.

## No jogo

### Grand Theft Auto está sem música

As estações de rádio são os arquivos 2 a 11 da imagem do seu disco. Um deles está faltando ou foi renomeado.

### Crash Bash fecha quando escolho um jogo

O disco tem proteção contra cópia. O modo Aventura e a maioria dos minijogos precisam de um arquivo `.sbi` feito a partir do seu próprio disco, ao lado do `.cue` e com o mesmo nome. Sem ele, só Crate Crush funciona. Nós não fornecemos esse arquivo.

### Os primeiros minutos são mais lentos

Alguns jogos preparam menus e cenas na primeira vez que você os vê e depois os guardam. Isso passa sozinho.

### Meu controle não faz nada

O jogador 1 começa no teclado. No launcher, abra a aba do jogador e escolha o seu controle.

### As texturas HD não aparecem

Veja o final da [página de texturas HD]({{< ref "/hd-textures" >}}).

## Saves e atualizações

### Onde ficam os meus saves?

Nos arquivos `card1.mcd` e `card2.mcd`. O guia do seu jogo informa a pasta.

### Instalei uma nova versão e os meus saves sumiram

Eles estão na pasta antiga. Feche o jogo e copie os dois arquivos para a mesma pasta da nova versão.

## Peça ajuda

Abra um relato na página do seu jogo, em inglês ou no seu idioma. Diga qual sistema você usa, em qual passo ele para, e copie as últimas linhas mostradas. Nunca anexe um arquivo do seu disco.

{{< reports >}}
