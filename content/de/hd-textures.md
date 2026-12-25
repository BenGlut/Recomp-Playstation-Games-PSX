---
source_sha: "46f11386a16b"
title: "HD-Texturen"
description: "Größere, sauberere Versionen der Originalbilder, auf Ihrem Computer aus Ihrer eigenen Disc erzeugt."
weight: 2
---
Auf der PlayStation sind die Bilder, die Landschaft und Figuren bedecken, winzig: Ein Buchstabe ist manchmal nur sechs Punkte breit. Ein HD-Paket ersetzt sie durch viermal so große Versionen. Die Zeichnungen bleiben gleich, ihre Kanten werden glatt.

## Welche Spiele sie haben

{{< hdtable >}}

## Ihr Paket erstellen

1. Bauen Sie zuerst das Spiel mit seiner [Installationsanleitung]({{< ref "/get-started" >}}).
2. Folgen Sie dem HD-Abschnitt auf der Seite Ihres Spiels: Dort steht der genaue Befehl oder Schalter.
3. Öffnen Sie im Launcher **Mods** und schalten Sie den HD-Schalter ein, den die Seite Ihres Spiels nennt: **HD Texture Packs** oder **HD Textures (from your disc)**.
4. Wählen Sie unter **Settings** (Einstellungen) OpenGL und eine **interne Auflösung** ab 4x. Bei der Originalauflösung sieht man kaum einen Unterschied.

## So funktioniert es: DualPass HD

Ein Programm, das ein winziges Bild vergrößert, muss raten, und dünne Buchstaben gehen dabei oft kaputt. DualPass HD arbeitet in zwei Durchgängen:

1. **Säubern.** Eine einfache Regel rundet die Treppenkanten ab. Sie erfindet nichts dazu.
2. **Glätten.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), ein mit Zeichnungen trainiertes Programm, geht von diesem sauberen Bild aus, sodass Buchstaben und Gesichter lesbar bleiben. Es braucht eine Grafikkarte mit Vulkan oder Metal und wird einmalig heruntergeladen, etwa 50 MB.

Grand Theft Auto nutzt nur einen Durchgang, der auf seine Grafik abgestimmt ist.

## Zwei Arten von Paketen

- **Von Ihrem Computer erzeugt**, aus Ihrer Disc. Um diese Art geht es hier.
- **Von Hand gezeichnet.** Sie legen ein solches Paket selbst in den Ordner `mods/texture-packs` des Spiels. Das automatische Werkzeug rührt ein Paket, das es nicht erstellt hat, nicht an.

Das Spiel nutzt immer nur ein Paket. Wir geben keine Pakete weiter: Ein Paket aus Ihrer Disc enthält die Grafiken des Spiels, behalten Sie es also für sich.

## Wenn noch die Originalbilder erscheinen

- Der HD-Schalter ist auf der Seite **Mods** ausgeschaltet, oder der Renderer ist nicht OpenGL.
- Sie haben einen Save State (Schnellspeicherstand) geladen, der ohne das Paket erstellt wurde. Beim nächsten Bildschirm sind die HD-Bilder wieder da.
- Die Szene hat gerade erst begonnen: Manche Bilder werden erst geladen, wenn sie zum ersten Mal erscheinen.
