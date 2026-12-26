---
source_sha: "901fbb255a30"
title: "HD-Texturen"
description: "HD-Texturen für PlayStation-Spiele (PS1): jedes Bild 4-mal so groß, in zwei Durchgängen, erst Scale2x, dann Real-ESRGAN. Auf Ihrem Computer aus Ihrer Disc gemacht."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## Was DualPass HD ist {#dualpass}

DualPass HD ist unsere Methode, HD-Texturen für PlayStation-Spiele (PS1) zu erzeugen. Sie macht die Bilder des Spiels 4-mal so breit und 4-mal so hoch, also 16-mal so viele Punkte, in zwei Durchgängen. Durchgang 1 ist Scale2x, eine einfache Regel, die die Treppenkanten abrundet und nichts erfindet. Durchgang 2 ist [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), ein KI-Modell, das dieses saubere Bild glättet. Das Paket erstellt Ihr eigener Computer, aus Ihrer eigenen Disc.

{{< hd-pipeline >}}

## Warum zwei Durchgänge und nicht einer {#why}

PlayStation-Texturen sind winzig: Ein Buchstabe ist manchmal nur 6 Punkte breit. Ein KI-Modell, das ein solches Bild auf einmal 4-fach vergrößert, muss raten: Dünne Buchstaben gehen kaputt, und blasse Muster verschwinden. Bei DualPass HD beginnt das Modell mit einem Bild, das schon sauber ist, und muss es nur noch verdoppeln.

{{< hd-versus >}}

## Sehen Sie genauer hin {#look}

Wählen Sie eine Textur. Links steht das Bild so, wie es auf der Disc ist. Rechts wählen Sie, womit Sie es vergleichen: nur Durchgang 1, nur die KI oder beide Durchgänge.

{{< hd-lab >}}

## Was das Werkzeug rund um die zwei Durchgänge tut {#tool}

Vergrößern allein genügt nicht: Das Spiel muss die neuen Bilder noch annehmen, und Kacheln müssen weiter aneinanderpassen. Deshalb tut das Werkzeug auch das:

{{< hd-care >}}

## Welche Spiele HD-Texturen haben {#games}

{{< hd-games >}}

Grand Theft Auto nutzt nur einen Durchgang, der auf seine Grafik abgestimmt ist. Die anderen Spiele dieser Liste nutzen DualPass HD.

## Wie viel von jedem Spiel in HD ist {#count}

Während ein Skript spielt, zählt das Spiel jede gezeichnete Form mit Textur und wie viele davon ihr HD-Bild gefunden haben. Hier ist das Ergebnis, Spiel für Spiel.

{{< hd-count >}}

## So schalten Sie sie ein {#on}

1. Bauen Sie zuerst das Spiel mit seiner [Installationsanleitung]({{< ref "/get-started" >}}).
2. Folgen Sie dem HD-Abschnitt auf der Seite Ihres Spiels: Dort steht der genaue Befehl oder Schalter.
3. Öffnen Sie im Launcher **Mods** und schalten Sie den HD-Schalter ein, den die Seite Ihres Spiels nennt: **HD Texture Packs** oder **HD Textures (from your disc)**.
4. Wählen Sie unter **Settings** (Einstellungen) OpenGL und eine **interne Auflösung** ab 4x. Bei der Originalauflösung sieht man kaum einen Unterschied.

Durchgang 2 braucht eine Grafikkarte mit Vulkan oder Metal. Real-ESRGAN wird einmalig heruntergeladen, etwa 50 MB.

## Zwei Arten von Paketen {#packs}

- **Von Ihrem Computer erzeugt**, aus Ihrer Disc. Um diese Art geht es hier.
- **Von Hand gezeichnet.** Sie legen ein solches Paket selbst in den Ordner `mods/texture-packs` des Spiels. Das automatische Werkzeug rührt ein Paket, das es nicht erstellt hat, nicht an.

Das Spiel nutzt immer nur ein Paket. Wir geben keine Pakete weiter: Ein Paket aus Ihrer Disc enthält die Grafiken des Spiels, behalten Sie es also für sich.

## Grenzen {#limits}

- Ein HD-Paket macht die Originalzeichnungen größer und sauberer. Es zeichnet sie nicht neu. Die KI in Durchgang 2 glättet und kann dabei ein sehr kleines Detail verändern: einen Zahn, eine Niete, Körnung.
- Eine Fläche in einer einzigen Farbe hat keine Textur: Ein Paket ändert sie nicht.
- Die Filme eines Spiels sind keine Texturen: Sie bleiben, wie sie sind.
- Manche Bilder liegen nicht als Texturen auf der Disc: Vollbilder, die fernen Hintergründe von Rayman, die Schatten der Gegenstände in Micro Machines V3. Auch sie bleiben, wie sie sind.
- Ein Farbsatz, den das Spiel erst beim Spielen erzeugt, etwa beim Ausblenden oder Hervorheben, nutzt das Bild aus Durchgang 1.
- Ohne eine Grafikkarte, die Durchgang 2 ausführen kann, wird nur Durchgang 1 verwendet.

## Wenn noch die Originalbilder erscheinen {#still}

- Der HD-Schalter ist auf der Seite **Mods** ausgeschaltet, oder der Renderer ist nicht OpenGL.
- Sie haben einen Save State (Schnellspeicherstand) geladen, der ohne das Paket erstellt wurde. Beim nächsten Bildschirm sind die HD-Bilder wieder da.
- Die Szene hat gerade erst begonnen: Manche Bilder werden erst geladen, wenn sie zum ersten Mal erscheinen.
