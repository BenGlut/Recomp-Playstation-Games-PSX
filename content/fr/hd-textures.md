---
source_sha: "901fbb255a30"
title: "Textures HD"
description: "Textures HD pour jeux PlayStation (PS1) : chaque image 4 fois plus grande, en deux passes, Scale2x puis Real-ESRGAN. Faites sur votre ordinateur, avec votre disque."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## Ce qu'est DualPass HD {#dualpass}

DualPass HD est notre méthode pour fabriquer des textures HD pour les jeux PlayStation (PS1). Elle rend les images du jeu 4 fois plus larges et 4 fois plus hautes, soit 16 fois plus de points, en deux passes. La passe 1 est Scale2x, une règle simple qui arrondit les contours en escalier et n'invente rien. La passe 2 est [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un modèle d'IA qui lisse cette image propre. C'est votre ordinateur qui fabrique le pack, à partir de votre propre disque.

{{< hd-pipeline >}}

## Pourquoi deux passes et pas une seule {#why}

Les textures de la PlayStation sont minuscules : une lettre peut faire 6 points de large. Un modèle d'IA qui agrandit une telle image 4 fois d'un coup doit deviner : il casse les lettres fines et efface les motifs pâles. Avec DualPass HD, le modèle part d'une image déjà propre, et n'a plus qu'à la doubler.

{{< hd-versus >}}

## Regardez de plus près {#look}

Choisissez une texture. À gauche, l'image telle qu'elle est sur le disque. À droite, choisissez à quoi la comparer : la passe 1 seule, l'IA seule, ou les deux passes.

{{< hd-lab >}}

## Ce que l'outil fait autour des deux passes {#tool}

Agrandir ne suffit pas : le jeu doit encore accepter les nouvelles images, et les dalles doivent encore se raccorder. L'outil fait donc aussi ceci :

{{< hd-care >}}

## Quels jeux ont des textures HD {#games}

{{< hd-games >}}

Grand Theft Auto n'utilise qu'une passe, faite pour ses propres dessins. Les autres jeux de cette liste utilisent DualPass HD.

## Quelle part de chaque jeu est en HD {#count}

Pendant qu'un script joue, le jeu compte chaque forme texturée qu'il dessine, et combien ont trouvé leur image HD. Voici le résultat, jeu par jeu.

{{< hd-count >}}

## Activez-les {#on}

1. Construisez d'abord le jeu, avec son [guide d'installation]({{< ref "/get-started" >}}).
2. Suivez la partie HD de la page de votre jeu : elle donne la commande ou le bouton exact.
3. Dans le lanceur, ouvrez **Mods** et activez le bouton HD que cite la page de votre jeu : **HD Texture Packs**, ou **HD Textures (from your disc)**.
4. Dans **Settings**, choisissez OpenGL et une **résolution interne** (*Internal resolution*) de 4x ou plus. À la résolution d'origine, vous verriez à peine la différence.

La passe 2 demande une carte graphique avec Vulkan ou Metal. Real-ESRGAN se télécharge une seule fois, environ 50 Mo.

## Deux sortes de pack {#packs}

- **Fait par votre ordinateur**, à partir de votre disque. C'est celui décrit ici.
- **Dessiné par un artiste.** Vous le placez à la main dans le dossier `mods/texture-packs` du jeu. L'outil automatique ne touche pas à un pack qu'il n'a pas fait.

Le jeu utilise un seul pack à la fois. Nous n'en partageons aucun : un pack fait à partir de votre disque contient les dessins du jeu, gardez-le donc pour vous.

## Limites {#limits}

- Un pack HD rend les dessins d'origine plus grands et plus nets. Il ne les redessine pas. L'IA de la passe 2 lisse, et peut changer un très petit détail : une dent, un clou, du grain.
- Une surface peinte d'une seule couleur unie n'a pas de texture : un pack ne la change pas.
- Les films d'un jeu ne sont pas des textures : ils restent tels quels.
- Certaines images ne sont pas rangées comme des textures sur le disque : les images plein écran, les décors lointains de Rayman, les ombres des objets dans Micro Machines V3. Elles restent aussi telles quelles.
- Un jeu de couleurs que le jeu ne fabrique qu'en cours de partie, comme un fondu ou une surbrillance, utilise l'image de la passe 1.
- Sans carte graphique capable de faire la passe 2, la passe 1 est utilisée seule.

## Les images d'origine s'affichent encore {#still}

- Le bouton HD est désactivé dans la page **Mods**, ou le moteur d'affichage n'est pas OpenGL.
- Vous avez chargé une sauvegarde instantanée faite sans le pack. Les images HD reviennent à l'écran suivant.
- La scène vient de commencer : certaines images se chargent la première fois qu'elles apparaissent.
