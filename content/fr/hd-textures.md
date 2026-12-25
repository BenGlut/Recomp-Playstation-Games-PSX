---
source_sha: "46f11386a16b"
title: "Textures HD"
description: "Des versions plus grandes et plus nettes des images d'origine, faites sur votre ordinateur à partir de votre propre disque."
weight: 2
---
Sur la PlayStation, les images qui recouvrent les décors et les personnages sont minuscules : une lettre peut faire six points de large. Un pack HD les remplace par des versions quatre fois plus grandes. Les dessins restent les mêmes ; leurs contours deviennent lisses.

## Quels jeux en ont

{{< hdtable >}}

## Faites votre pack

1. Construisez d'abord le jeu, avec son [guide d'installation]({{< ref "/get-started" >}}).
2. Suivez la partie HD de la page de votre jeu : elle donne la commande ou le bouton exact.
3. Dans le lanceur, ouvrez **Mods** et activez le bouton HD que cite la page de votre jeu : **HD Texture Packs**, ou **HD Textures (from your disc)**.
4. Dans **Settings**, choisissez OpenGL et une **résolution interne** (*Internal resolution*) de 4x ou plus. À la résolution d'origine, vous verriez à peine la différence.

## Comment ça marche : DualPass HD

Un programme qui agrandit une image minuscule doit deviner, et il abîme souvent les lettres fines. DualPass HD fait le travail en deux passes :

1. **Nettoyer.** Une règle simple arrondit les contours en escalier. Elle n'invente rien.
2. **Lisser.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un programme entraîné sur des dessins, part de cette image propre : les lettres et les visages restent lisibles. Il demande une carte graphique avec Vulkan ou Metal et se télécharge une seule fois, environ 50 Mo.

Grand Theft Auto n'utilise qu'une passe, faite pour ses propres dessins.

## Deux sortes de pack

- **Fait par votre ordinateur**, à partir de votre disque. C'est celui décrit ici.
- **Dessiné par un artiste.** Vous le placez à la main dans le dossier `mods/texture-packs` du jeu. L'outil automatique ne touche pas à un pack qu'il n'a pas fait.

Le jeu utilise un seul pack à la fois. Nous n'en partageons aucun : un pack fait à partir de votre disque contient les dessins du jeu, gardez-le donc pour vous.

## Les images d'origine s'affichent encore

- Le bouton HD est désactivé dans la page **Mods**, ou le moteur d'affichage n'est pas OpenGL.
- Vous avez chargé une sauvegarde instantanée faite sans le pack. Les images HD reviennent à l'écran suivant.
- La scène vient de commencer : certaines images se chargent la première fois qu'elles apparaissent.
