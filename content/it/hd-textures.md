---
source_sha: "c13bc635b99c"
title: "Texture HD"
description: "Versioni più grandi e pulite delle immagini originali, create sul tuo computer dal tuo disco."
weight: 2
---
Sulla PlayStation, le immagini che ricoprono scenari e personaggi sono minuscole: una lettera può essere larga appena sei punti. Un pacchetto HD le sostituisce con versioni quattro volte più grandi. I disegni restano gli stessi, ma i contorni diventano morbidi.

## Quali giochi le hanno

{{< hdtable >}}

## Crea il tuo pacchetto

1. Prima costruisci il gioco, con la sua [guida all'installazione]({{< ref "/get-started" >}}).
2. Segui la parte HD nella pagina del tuo gioco: trovi il comando o l'interruttore esatto.
3. Nel launcher, apri **Mods** e attiva l'interruttore HD indicato nella pagina del tuo gioco: **HD Texture Packs** oppure **HD Textures (from your disc)**.
4. In **Settings** (impostazioni), scegli OpenGL e una **risoluzione interna** (*Internal resolution*) di 4x o più. Alla risoluzione originale, la differenza si noterebbe appena.

## Come funziona: TwinPass HD

Un programma che ingrandisce un'immagine minuscola deve tirare a indovinare, e spesso rovina le lettere sottili. TwinPass HD lavora in due passaggi:

1. **Pulizia.** Una regola semplice arrotonda i contorni a scaletta. Non inventa niente.
2. **Levigatura.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un programma addestrato sui disegni, parte da quell'immagine pulita, così lettere e volti restano leggibili. Richiede una scheda grafica con Vulkan o Metal e si scarica una volta sola, circa 50 MB.

Grand Theft Auto usa un solo passaggio, pensato per la sua grafica.

## Due tipi di pacchetto

- **Creato dal tuo computer**, a partire dal tuo disco. È quello descritto qui.
- **Disegnato a mano da un artista.** Lo metti tu nella cartella `mods/texture-packs` del gioco. Lo strumento automatico non tocca un pacchetto che non ha creato lui.

Il gioco usa un pacchetto alla volta. Noi non ne condividiamo nessuno: un pacchetto creato dal tuo disco contiene la grafica del gioco, quindi tienilo per te.

## Si vedono ancora le immagini originali

- L'interruttore HD è disattivato nella pagina **Mods**, oppure il motore grafico non è OpenGL.
- Hai caricato un salvataggio di stato fatto senza il pacchetto. Le immagini HD tornano alla schermata successiva.
- La scena è appena iniziata: alcune immagini vengono caricate la prima volta che compaiono.
