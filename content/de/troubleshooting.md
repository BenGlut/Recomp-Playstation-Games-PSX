---
source_sha: "ad8da66da214"
title: "Hilfe"
description: "Lösungen für häufige Probleme mit diesen PS1-Portierungen: beschädigte App unter macOS, abgelehnte Disc, abgebrochener Bau, keine Musik, fehlende HD-Texturen oder Spielstände."
weight: 4
---
## Download und erster Start

### macOS meldet, die App kann nicht geöffnet werden oder ist beschädigt

Der Download ist nicht von Apple signiert. Öffnen Sie **Terminal**, tippen Sie `xattr -dr com.apple.quarantine` und ein Leerzeichen ein, ziehen Sie den Ordner des Spiels in das Fenster und drücken Sie die Eingabetaste. Öffnen Sie das Spiel dann erneut.

### Windows zeigt eine blaue Warnung

Das Programm ist nicht von Microsoft signiert. Klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**, wenn Sie es von der Projektseite auf GitHub heruntergeladen haben.

### macOS fragt, ob Terminal auf einen Ordner zugreifen darf

Das Spiel liest dort Ihr Disc-Abbild. Klicken Sie auf **Erlauben**.

## Die Disc

### Das Setup lehnt meine Disc ab

- Wählen Sie die `.cue`-Datei, nicht die `.bin`-Datei.
- Lassen Sie die `.cue`-Datei und alle `.bin`-Dateien im selben Ordner und behalten Sie ihre ursprünglichen Namen bei.
- Prüfen Sie die Seriennummer: Nur die europäische Version funktioniert. Die in Amerika und Japan verkauften Versionen sind andere Programme.
- Grand Theft Auto braucht alle elf `.bin`-Dateien und akzeptiert keine `.chd`-Datei.

## Das Bauen

### Die Bauwerkzeuge fehlen

Wiederholen Sie den Schritt „Bauwerkzeuge installieren“ aus Ihrer Anleitung und starten Sie dann das Setup neu. Auf dem Mac schließen Sie vorher das Terminal und öffnen ein neues. Unter Windows stimmen Sie dem Download zu, den das Setup anbietet.

### Das Bauen bricht ab

Schließen Sie große Programme und versuchen Sie es noch einmal: Das Bauen braucht Arbeitsspeicher. Bricht es an derselben Stelle ab, melden Sie das Problem mit den zuletzt angezeigten Zeilen.

### Das Bauen bricht mit „No module named 'tomli'“ ab

Die Einrichtung hat ein zu altes Python gefunden. Installieren Sie Version 3.11 oder neuer, auf einem Mac mit `brew install python`. Öffnen Sie ein neues Terminal-Fenster und starten Sie das Programm des Spiels von dort.

## Im Spiel

### Keine Musik in Grand Theft Auto

Die Radiosender sind die Dateien 2 bis 11 Ihres Disc-Abbilds. Eine davon fehlt oder wurde umbenannt.

### Crash Bash schließt sich, wenn ich ein Spiel wähle

Die Disc ist kopiergeschützt. Der Abenteuermodus und die meisten kleinen Spiele brauchen eine `.sbi`-Datei aus Ihrer eigenen Disc, neben der `.cue` und mit demselben Namen. Ohne sie läuft nur Crate Crush. Wir stellen diese Datei nicht bereit.

### Die ersten Minuten sind langsamer

Manche Spiele bereiten Menüs und Szenen vor, wenn Sie sie zum ersten Mal sehen, und behalten sie dann. Das gibt sich von selbst.

### Mein Controller reagiert nicht

Spieler 1 ist anfangs auf die Tastatur eingestellt. Öffnen Sie im Launcher den Reiter des Spielers und wählen Sie Ihren Controller.

### Die HD-Texturen erscheinen nicht

Siehe das Ende der [Seite über HD-Texturen]({{< ref "/hd-textures" >}}).

## Spielstände und Updates

### Wo sind meine Spielstände?

In den Dateien `card1.mcd` und `card2.mcd`. Die Anleitung Ihres Spiels nennt den Ordner.

### Ich habe eine neue Version installiert und meine Spielstände sind weg

Sie liegen noch im alten Ordner. Beenden Sie das Spiel und kopieren Sie die beiden Dateien in denselben Ordner der neuen Version.

## Um Hilfe bitten

Melden Sie das Problem auf der Seite Ihres Spiels, auf Englisch oder in Ihrer Sprache. Schreiben Sie, welches System Sie nutzen und bei welchem Schritt es hängt, und kopieren Sie die zuletzt angezeigten Zeilen dazu. Hängen Sie nie eine Datei von Ihrer Disc an.

{{< reports >}}
