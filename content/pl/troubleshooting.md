---
source_sha: "ad8da66da214"
title: "Pomoc"
description: "Rozwiązania typowych problemów z tymi portami gier z PS1: uszkodzona aplikacja w macOS, odrzucona płyta, przerwane budowanie, brak muzyki, brak tekstur HD albo zapisów."
weight: 4
---
## Pobieranie i pierwsze uruchomienie

### macOS twierdzi, że aplikacji nie można otworzyć albo że jest uszkodzona

Pobrany plik nie jest podpisany przez Apple. Otwórz **Terminal**, wpisz `xattr -dr com.apple.quarantine`, potem spację, przeciągnij folder gry do okna i naciśnij Enter. Otwórz grę ponownie.

### Windows pokazuje niebieskie ostrzeżenie

Program nie jest podpisany przez Microsoft. Kliknij **Więcej informacji**, a potem **Uruchom mimo to**, jeśli program pochodzi ze strony projektu na GitHubie.

### macOS pyta, czy Terminal może czytać folder

Gra odczytuje stamtąd obraz twojej płyty. Kliknij **Pozwól** (Allow).

## Płyta

### Instalator odrzuca moją płytę

- Wybierz plik `.cue`, a nie `.bin`.
- Trzymaj plik `.cue` i wszystkie pliki `.bin` w tym samym folderze, z oryginalnymi nazwami.
- Sprawdź numer seryjny: działa tylko wersja europejska. Wersje sprzedawane w Ameryce i Japonii to inne programy.
- Grand Theft Auto potrzebuje swoich jedenastu plików `.bin` i nie przyjmuje pliku `.chd`.

## Budowanie

### Brakuje narzędzi do budowania

Wykonaj jeszcze raz krok „Zainstaluj narzędzia do budowania” ze swojego poradnika, a potem ponownie uruchom instalator. Na Macu najpierw zamknij Terminal i otwórz nowy. W systemie Windows zgódź się na pobieranie, które proponuje instalator.

### Budowanie się zatrzymuje

Zamknij ciężkie programy i spróbuj ponownie: budowanie potrzebuje pamięci. Jeśli zatrzyma się w tym samym miejscu, wyślij zgłoszenie z ostatnimi wyświetlonymi liniami.

### Budowanie zatrzymuje się z komunikatem „No module named 'tomli'”

Instalator znalazł zbyt starego Pythona. Zainstaluj wersję 3.11 lub nowszą, na Macu poleceniem `brew install python`. Otwórz nowe okno Terminala i uruchom z niego program gry.

## W grze

### Brak muzyki w Grand Theft Auto

Stacje radiowe to pliki od 2 do 11 w obrazie twojej płyty. Jednego z nich brakuje albo zmieniono jego nazwę.

### Crash Bash zamyka się, gdy wybieram grę

Jego płyta ma zabezpieczenie przed kopiowaniem. Tryb przygody i większość minigier wymagają pliku `.sbi` zrobionego z twojej własnej płyty, obok pliku `.cue` i o tej samej nazwie. Bez niego działa tylko Crate Crush. Nie udostępniamy tego pliku.

### Pierwsze minuty są wolniejsze

Niektóre gry przygotowują menu i sceny, gdy widzisz je po raz pierwszy, a potem je zachowują. To samo mija.

### Mój pad nie reaguje

Gracz 1 zaczyna na klawiaturze. W launcherze otwórz kartę gracza i wybierz swój pad.

### Tekstur HD nie widać

Zobacz koniec [strony o teksturach HD]({{< ref "/hd-textures" >}}).

## Zapisy gry i aktualizacje

### Gdzie są moje zapisy gry?

W plikach `card1.mcd` i `card2.mcd`. Folder podaje poradnik twojej gry.

### Po instalacji nowej wersji zniknęły moje zapisy gry

Są w starym folderze. Zamknij grę i skopiuj oba pliki do tego samego folderu w nowej wersji.

## Poproś o pomoc

Wyślij zgłoszenie na stronie swojej gry, po angielsku lub w swoim języku. Napisz, jakiego systemu używasz, na którym kroku wszystko staje, i skopiuj ostatnie wyświetlone linie. Nigdy nie załączaj pliku ze swojej płyty.

{{< reports >}}
