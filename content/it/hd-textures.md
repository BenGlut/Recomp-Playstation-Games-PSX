---
source_sha: "901fbb255a30"
title: "Texture HD"
description: "Texture HD per giochi PlayStation (PS1): ogni immagine 4 volte più grande, in due passaggi, Scale2x e poi Real-ESRGAN. Create sul tuo computer, dal tuo disco."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## Che cos'è DualPass HD {#dualpass}

DualPass HD è il nostro metodo per creare texture HD per i giochi PlayStation (PS1). Rende le immagini del gioco 4 volte più larghe e 4 volte più alte, cioè 16 volte più punti, in due passaggi. Il passaggio 1 è Scale2x, una regola semplice che arrotonda i contorni a scaletta e non inventa niente. Il passaggio 2 è [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un modello di IA che leviga quell'immagine pulita. Il pacchetto lo crea il tuo computer, a partire dal tuo disco.

{{< hd-pipeline >}}

## Perché due passaggi e non uno {#why}

Le texture della PlayStation sono minuscole: una lettera può essere larga 6 punti. Un modello di IA che ingrandisce un'immagine così 4 volte in un colpo solo deve tirare a indovinare: rompe le lettere sottili e cancella i motivi tenui. Con DualPass HD, il modello parte da un'immagine già pulita e deve solo raddoppiarla.

{{< hd-versus >}}

## Guarda più da vicino {#look}

Scegli una texture. A sinistra c'è l'immagine così com'è sul disco. A destra, scegli con che cosa confrontarla: solo il passaggio 1, solo l'IA oppure tutti e due i passaggi.

{{< hd-lab >}}

## Che cosa fa lo strumento intorno ai due passaggi {#tool}

Ingrandire non basta: il gioco deve ancora accettare le nuove immagini, e le piastrelle devono ancora combaciare. Per questo lo strumento fa anche questo:

{{< hd-care >}}

## Quali giochi hanno le texture HD {#games}

{{< hd-games >}}

Grand Theft Auto usa un solo passaggio, pensato per la sua grafica. Gli altri giochi di questo elenco usano DualPass HD.

## Quanta parte di ogni gioco è in HD {#count}

Mentre uno script gioca, il gioco conta ogni forma con texture che disegna e quante hanno trovato la loro immagine HD. Ecco il risultato, gioco per gioco.

{{< hd-count >}}

## Attivale {#on}

1. Prima costruisci il gioco, con la sua [guida all'installazione]({{< ref "/get-started" >}}).
2. Segui la parte HD nella pagina del tuo gioco: trovi il comando o l'interruttore esatto.
3. Nel launcher, apri **Mods** e attiva l'interruttore HD indicato nella pagina del tuo gioco: **HD Texture Packs** oppure **HD Textures (from your disc)**.
4. In **Settings** (impostazioni), scegli OpenGL e una **risoluzione interna** (*Internal resolution*) di 4x o più. Alla risoluzione originale, la differenza si noterebbe appena.

Il passaggio 2 richiede una scheda grafica con Vulkan o Metal. Real-ESRGAN si scarica una volta sola, circa 50 MB.

## Due tipi di pacchetto {#packs}

- **Creato dal tuo computer**, a partire dal tuo disco. È quello descritto qui.
- **Disegnato a mano da un artista.** Lo metti tu nella cartella `mods/texture-packs` del gioco. Lo strumento automatico non tocca un pacchetto che non ha creato lui.

Il gioco usa un pacchetto alla volta. Noi non ne condividiamo nessuno: un pacchetto creato dal tuo disco contiene la grafica del gioco, quindi tienilo per te.

## Limiti {#limits}

- Un pacchetto HD rende i disegni originali più grandi e più puliti. Non li ridisegna. L'IA del passaggio 2 leviga e può cambiare un dettaglio molto piccolo: un dente, una borchia, la grana.
- Una superficie dipinta di un solo colore uniforme non ha texture: un pacchetto non la cambia.
- I filmati di un gioco non sono texture: restano come sono.
- Alcune immagini non sono salvate come texture sul disco: le immagini a schermo intero, gli sfondi lontani di Rayman, le ombre degli oggetti in Micro Machines V3. Anche loro restano come sono.
- Un insieme di colori che il gioco crea solo mentre è in funzione, come una dissolvenza o un'evidenziazione, usa l'immagine del passaggio 1.
- Senza una scheda grafica in grado di eseguire il passaggio 2, si usa solo il passaggio 1.

## Si vedono ancora le immagini originali {#still}

- L'interruttore HD è disattivato nella pagina **Mods**, oppure il motore grafico non è OpenGL.
- Hai caricato un salvataggio di stato fatto senza il pacchetto. Le immagini HD tornano alla schermata successiva.
- La scena è appena iniziata: alcune immagini vengono caricate la prima volta che compaiono.
