---
source_sha: "ad8da66da214"
title: "Aiuto"
description: "Soluzioni ai problemi più comuni di questi port PS1: app danneggiata su macOS, disco rifiutato, compilazione che si ferma, niente musica, texture HD o salvataggi mancanti."
weight: 4
---
## Download e primo avvio

### macOS dice che l'app non può essere aperta o è danneggiata

Il download non è firmato da Apple. Apri il **Terminale**, scrivi `xattr -dr com.apple.quarantine`, poi uno spazio, trascina la cartella del gioco nella finestra e premi Invio. Apri di nuovo il gioco.

### Windows mostra un avviso blu

Il programma non è firmato da Microsoft. Fai clic su **Ulteriori informazioni**, poi su **Esegui comunque**, se lo hai scaricato dalla pagina del progetto su GitHub.

### macOS chiede se Terminale può leggere una cartella

È lì che il gioco legge l'immagine del tuo disco. Fai clic su **Consenti**.

## Il disco

### L'installazione rifiuta il mio disco

- Scegli il file `.cue`, non il `.bin`.
- Tieni il `.cue` e tutti i `.bin` nella stessa cartella, con i nomi originali.
- Controlla il numero di serie: funziona solo la versione europea. Le versioni vendute in America e in Giappone sono programmi diversi.
- Grand Theft Auto ha bisogno di tutti i suoi undici file `.bin` e non accetta un `.chd`.

## La costruzione

### Mancano gli strumenti di costruzione

Rifai il passo «Installa gli strumenti di costruzione» della tua guida, poi riavvia l'installazione. Su Mac, prima chiudi il Terminale e aprine uno nuovo. Su Windows, accetta il download proposto dall'installazione.

### La costruzione si ferma

Chiudi i programmi pesanti e riprova: la costruzione ha bisogno di memoria. Se si ferma nello stesso punto, apri una segnalazione con le ultime righe mostrate.

### La costruzione si ferma con "No module named 'tomli'"

L'installazione ha trovato un Python troppo vecchio. Installa la versione 3.11 o successiva, su un Mac con `brew install python`. Apri una nuova finestra del Terminale e avvia da lì il programma del gioco.

## Nel gioco

### In Grand Theft Auto non c'è musica

Le stazioni radio sono i file da 2 a 11 dell'immagine del tuo disco. Uno di questi manca o è stato rinominato.

### Crash Bash si chiude quando scelgo un gioco

Il suo disco è protetto dalla copia. La modalità Avventura e quasi tutti i minigiochi hanno bisogno di un file `.sbi` creato dal tuo disco, accanto al `.cue` e con lo stesso nome. Senza, funziona solo Crate Crush. Noi non forniamo questo file.

### I primi minuti sono più lenti

Alcuni giochi preparano menu e scene la prima volta che li vedi, poi li conservano. Il rallentamento passa da solo.

### Il mio controller non fa niente

All'inizio il giocatore 1 usa la tastiera. Nel launcher, apri la scheda del giocatore e scegli il tuo controller.

### Le texture HD non si vedono

Leggi la fine della [pagina sulle texture HD]({{< ref "/hd-textures" >}}).

## Salvataggi e aggiornamenti

### Dove sono i miei salvataggi?

Nei file `card1.mcd` e `card2.mcd`. La guida del tuo gioco indica la cartella.

### Ho installato una nuova versione e i salvataggi sono spariti

Sono nella vecchia cartella. Chiudi il gioco e copia i due file nella stessa cartella della nuova versione.

## Chiedere aiuto

Apri una segnalazione sulla pagina del tuo gioco, in inglese o nella tua lingua. Scrivi quale sistema usi e a quale passo si ferma, e copia le ultime righe mostrate. Non allegare mai un file preso dal tuo disco.

{{< reports >}}
