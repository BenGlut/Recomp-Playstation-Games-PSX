---
source_sha: "901fbb255a30"
title: "Tekstury HD"
description: "Tekstury HD do gier z PlayStation (PS1): każdy obrazek 4 razy większy, w dwóch przebiegach, najpierw Scale2x, potem Real-ESRGAN. Zrobione na twoim komputerze, z twojej płyty."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## Czym jest DualPass HD {#dualpass}

DualPass HD to nasza metoda robienia tekstur HD do gier z PlayStation (PS1). Sprawia, że obrazki z gry są 4 razy szersze i 4 razy wyższe, czyli mają 16 razy więcej punktów, w dwóch przebiegach. Przebieg 1 to Scale2x, prosta reguła, która zaokrągla schodkowate krawędzie i niczego nie wymyśla. Przebieg 2 to [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), model AI, który wygładza ten czysty obrazek. Paczkę robi twój własny komputer, z twojej własnej płyty.

{{< hd-pipeline >}}

## Dlaczego dwa przebiegi, a nie jeden {#why}

Tekstury z PlayStation są maleńkie: litera może mieć 6 punktów szerokości. Model AI, który powiększa taki obrazek 4 razy za jednym razem, musi zgadywać: psuje cienkie litery i zaciera blade wzory. W DualPass HD model zaczyna od obrazka, który jest już czysty, i musi go tylko podwoić.

{{< hd-versus >}}

## Przyjrzyj się z bliska {#look}

Wybierz teksturę. Po lewej jest obrazek taki, jaki jest na płycie. Po prawej wybierz, z czym go porównać: sam przebieg 1, samo AI albo oba przebiegi.

{{< hd-lab >}}

## Co narzędzie robi wokół dwóch przebiegów {#tool}

Samo powiększenie nie wystarczy: gra musi jeszcze przyjąć nowe obrazki, a kafelki muszą nadal do siebie pasować. Dlatego narzędzie robi też to:

{{< hd-care >}}

## Które gry mają tekstury HD {#games}

{{< hd-games >}}

Grand Theft Auto używa tylko jednego przebiegu, przygotowanego specjalnie dla grafiki tej gry. Pozostałe gry z tej listy używają DualPass HD.

## Jaka część każdej gry jest w HD {#count}

Gdy gra skrypt, gra liczy każdy narysowany kształt z teksturą oraz to, ile z nich znalazło swój obrazek HD. Oto wynik dla każdej gry.

{{< hd-count >}}

## Włącz je {#on}

1. Najpierw zbuduj grę, korzystając z jej [poradnika instalacji]({{< ref "/get-started" >}}).
2. Wykonaj to, co opisuje część o HD na stronie twojej gry: podaje dokładne polecenie albo przełącznik.
3. W launcherze otwórz **Mods** (mody) i włącz przełącznik HD, który podaje strona twojej gry: **HD Texture Packs** (paczki tekstur HD) albo **HD Textures (from your disc)** (tekstury HD z twojej płyty).
4. W **Settings** (ustawienia) wybierz OpenGL i **rozdzielczość wewnętrzną** 4x lub wyższą. W oryginalnej rozdzielczości prawie nie widać różnicy.

Przebieg 2 wymaga karty graficznej z obsługą Vulkan lub Metal. Real-ESRGAN jest pobierany raz, około 50 MB.

## Dwa rodzaje paczek {#packs}

- **Zrobiona przez twój komputer**, z twojej płyty. To ją opisuje ta strona.
- **Narysowana przez artystę.** Umieszczasz ją ręcznie w folderze gry `mods/texture-packs`. Automatyczne narzędzie nie rusza paczki, której samo nie zrobiło.

Gra używa jednej paczki naraz. Nie udostępniamy żadnych paczek: paczka zrobiona z twojej płyty zawiera grafikę z gry, więc zachowaj ją dla siebie.

## Ograniczenia {#limits}

- Paczka HD sprawia, że oryginalne rysunki są większe i czystsze. Nie rysuje ich od nowa. AI w przebiegu 2 wygładza i może zmienić bardzo mały szczegół: ząb, ćwiek, ziarno.
- Powierzchnia pomalowana jednym gładkim kolorem nie ma tekstury: paczka jej nie zmienia.
- Filmy w grze nie są teksturami: zostają takie, jakie są.
- Niektóre obrazki nie są zapisane na płycie jako tekstury: obrazy pełnoekranowe, dalekie tła w Raymanie, cienie przedmiotów w Micro Machines V3. One też zostają takie, jakie są.
- Zestaw kolorów, który gra tworzy dopiero w trakcie działania, na przykład przy wygaszaniu albo podświetleniu, używa obrazka z przebiegu 1.
- Bez karty graficznej, która potrafi wykonać przebieg 2, używany jest sam przebieg 1.

## Nadal widać oryginalne tekstury {#still}

- Przełącznik HD na stronie **Mods** jest wyłączony albo renderer to nie OpenGL.
- Wczytano zapis stanu zrobiony bez paczki. Tekstury HD wrócą na następnym ekranie.
- Scena dopiero się zaczęła: niektóre tekstury wczytują się, gdy pojawiają się po raz pierwszy.
