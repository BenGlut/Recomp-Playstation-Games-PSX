---
source_sha: "ad8da66da214"
title: "Aide"
description: "Les solutions aux problèmes de ces portages PS1 : app « endommagée » sur macOS, disque refusé, construction arrêtée, pas de musique, textures HD ou sauvegardes absentes."
weight: 4
---
## Téléchargement et premier démarrage

### macOS dit que l'app ne peut pas être ouverte ou est endommagée

Le téléchargement n'est pas signé par Apple. Ouvrez le **Terminal**, tapez `xattr -dr com.apple.quarantine`, puis une espace, faites glisser le dossier du jeu dans la fenêtre et appuyez sur Entrée. Ouvrez de nouveau le jeu.

### Windows affiche un avertissement bleu

Le programme n'est pas signé par Microsoft. Cliquez sur **Informations complémentaires**, puis **Exécuter quand même**, si vous l'avez téléchargé depuis la page du projet sur GitHub.

### macOS demande si Terminal peut lire un dossier

Le jeu y lit l'image de votre disque. Cliquez sur **Autoriser**.

## Le disque

### L'installation refuse mon disque

- Choisissez le fichier `.cue`, pas le `.bin`.
- Gardez le `.cue` et tous les `.bin` dans le même dossier, avec leurs noms d'origine.
- Vérifiez le numéro de série : seule la version européenne fonctionne. Les versions vendues en Amérique et au Japon sont des programmes différents.
- Grand Theft Auto a besoin de ses onze fichiers `.bin`, et n'accepte pas de `.chd`.

## La construction

### Il manque les outils de construction

Refaites l'étape « Installez les outils de construction » de votre guide, puis relancez l'installation. Sur un Mac, fermez d'abord le Terminal et ouvrez-en un nouveau. Sous Windows, acceptez le téléchargement que l'installation propose.

### La construction s'arrête

Fermez les programmes lourds et réessayez : la construction demande de la mémoire. Si elle s'arrête au même endroit, ouvrez un signalement avec les dernières lignes affichées.

### La construction s'arrête avec « No module named 'tomli' »

L'installation a trouvé un Python trop ancien. Installez la version 3.11 ou plus récente, sur un Mac avec `brew install python`. Ouvrez une nouvelle fenêtre du Terminal, puis lancez le programme du jeu depuis celle-ci.

## Dans le jeu

### Pas de musique dans Grand Theft Auto

Les stations de radio sont les fichiers 2 à 11 de l'image de votre disque. L'un d'eux manque ou a été renommé.

### Crash Bash se ferme quand je choisis un jeu

Son disque est protégé contre la copie. Le mode Aventure et la plupart des petits jeux ont besoin d'un fichier `.sbi` fait à partir de votre propre disque, à côté du `.cue` et avec le même nom. Sans lui, seul Crate Crush fonctionne. Nous ne fournissons pas ce fichier.

### Les premières minutes sont plus lentes

Certains jeux préparent les menus et les scènes la première fois que vous les voyez, puis les gardent. Cela passe tout seul.

### Ma manette ne fait rien

Le joueur 1 commence au clavier. Dans le lanceur, ouvrez l'onglet du joueur et choisissez votre manette.

### Les textures HD ne s'affichent pas

Voyez la fin de la [page des textures HD]({{< ref "/hd-textures" >}}).

## Sauvegardes et mises à jour

### Où sont mes sauvegardes ?

Dans les fichiers `card1.mcd` et `card2.mcd`. Le guide de votre jeu donne le dossier.

### J'ai installé une nouvelle version et mes sauvegardes ont disparu

Elles sont dans l'ancien dossier. Quittez le jeu et copiez les deux fichiers dans le même dossier de la nouvelle version.

## Demander de l'aide

Ouvrez un signalement sur la page de votre jeu, en anglais ou dans votre langue. Dites quel système vous utilisez, à quelle étape ça s'arrête, et copiez les dernières lignes affichées. Ne joignez jamais un fichier de votre disque.

{{< reports >}}
