---
source_sha: "c13bc635b99c"
title: "Tekstury HD"
description: "Większe, czystsze wersje oryginalnych tekstur, zrobione na twoim komputerze z twojej własnej płyty."
weight: 2
---
Na PlayStation obrazki, które pokrywają scenerię i postacie, są maleńkie: litera może mieć sześć punktów szerokości. Paczka HD zastępuje je wersjami cztery razy większymi. Rysunki pozostają te same, a ich krawędzie stają się gładkie.

## Które gry je mają

{{< hdtable >}}

## Zrób własną paczkę

1. Najpierw zbuduj grę, korzystając z jej [poradnika instalacji]({{< ref "/get-started" >}}).
2. Wykonaj to, co opisuje część o HD na stronie twojej gry: podaje dokładne polecenie albo przełącznik.
3. W launcherze otwórz **Mods** (mody) i włącz przełącznik HD, który podaje strona twojej gry: **HD Texture Packs** (paczki tekstur HD) albo **HD Textures (from your disc)** (tekstury HD z twojej płyty).
4. W **Settings** (ustawienia) wybierz OpenGL i **rozdzielczość wewnętrzną** 4x lub wyższą. W oryginalnej rozdzielczości prawie nie widać różnicy.

## Jak to działa: TwinPass HD

Program, który powiększa maleńki obrazek, musi zgadywać i często psuje cienkie litery. TwinPass HD robi to w dwóch przebiegach:

1. **Czyszczenie.** Prosta reguła zaokrągla schodkowate krawędzie. Niczego nie wymyśla.
2. **Wygładzanie.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), program wytrenowany na rysunkach, zaczyna od tego czystego obrazka, więc litery i twarze pozostają czytelne. Wymaga karty graficznej z obsługą Vulkan lub Metal i jest pobierany raz, około 50 MB.

Grand Theft Auto używa tylko jednego przebiegu, przygotowanego specjalnie dla grafiki tej gry.

## Dwa rodzaje paczek

- **Zrobiona przez twój komputer**, z twojej płyty. To ją opisuje ta strona.
- **Narysowana przez artystę.** Umieszczasz ją ręcznie w folderze gry `mods/texture-packs`. Automatyczne narzędzie nie rusza paczki, której samo nie zrobiło.

Gra używa jednej paczki naraz. Nie udostępniamy żadnych paczek: paczka zrobiona z twojej płyty zawiera grafikę z gry, więc zachowaj ją dla siebie.

## Nadal widać oryginalne tekstury

- Przełącznik HD na stronie **Mods** jest wyłączony albo renderer to nie OpenGL.
- Wczytano zapis stanu zrobiony bez paczki. Tekstury HD wrócą na następnym ekranie.
- Scena dopiero się zaczęła: niektóre tekstury wczytują się, gdy pojawiają się po raz pierwszy.
