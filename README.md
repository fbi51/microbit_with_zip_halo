# 🌈 Anneau NeoPixel — micro:bit

Ce projet pilote un **anneau NeoPixel de 24 LED** branché sur une carte **micro:bit**.
Il permet d'afficher des couleurs unies ou un arc-en-ciel, de faire tourner le motif
et de régler la luminosité, le tout avec les boutons et le logo tactile de la carte.

---

## 🛠️ Matériel nécessaire

- Une carte **micro:bit** (v1 ou v2)
- Un **anneau NeoPixel 24 LED** (type WS2812)
- Câblage de l'anneau :
  - **DIN** (données) → broche **P0**
  - **VCC / 5V** → **3V**
  - **GND** → **GND**

---

## 🚀 Mise en route (créer le projet)

1. Va sur l'éditeur en ligne : **[https://makecode.microbit.org/](https://makecode.microbit.org/#editor)**
2. Clique sur **« Nouveau projet »** et donne-lui un nom (par exemple *Anneau NeoPixel*).
3. **Installer l'extension NeoPixel** (indispensable, sinon le code ne fonctionne pas) :
   - Clique sur la roue dentée ⚙️ en haut à droite, puis sur **« Extensions »**.
   - Dans la barre de recherche, tape **`neopixel`**.
   - Clique sur l'extension **neopixel** pour l'ajouter. De nouveaux blocs apparaissent
     dans la catégorie **Neopixel**.
4. Passe en mode **JavaScript** (bouton **{ } JavaScript** en haut de l'éditeur).
5. **Copie-colle** le contenu du fichier de code du projet à la place du code existant.
6. Branche la micro:bit en USB et clique sur **« Télécharger »** pour l'envoyer sur la carte.

---

## 🎮 Utilisation

| Commande            | Action                                                                 |
|---------------------|------------------------------------------------------------------------|
| **Bouton A**        | Couleur suivante. Après la dernière couleur → **mode arc-en-ciel**.    |
| **Bouton B**        | Animation suivante : horaire → anti-horaire → **immobile** → …         |
| **Logo tactile** 👆 | Augmente la luminosité. Au-delà du maximum → retour au minimum.        |

Au démarrage, l'anneau s'affiche directement en **arc-en-ciel figé** (sans rotation).

---

## ⚙️ Comment ça marche

### Les couleurs

La liste `listeColor` contient les 8 couleurs disponibles. La variable `elemColor`
indique la couleur affichée. Un **cran supplémentaire** (quand `elemColor` vaut le
nombre de couleurs) déclenche le **mode arc-en-ciel** au lieu d'une couleur unie.

```javascript
function afficher() {
    halo.setBrightness(valueBright)
    if (elemColor == listeColor.length) {
        halo.showRainbow(1, 360)        // arc-en-ciel
    } else {
        halo.showColor(listeColor[elemColor])   // couleur unie
    }
}
```

### Les animations

La liste `listeAnimation` contient **trois animations**, chacune appliquant *un pas*
à chaque tour de boucle :

| Index | Effet                       |
|-------|-----------------------------|
| 0     | Rotation **sens horaire**   |
| 1     | Rotation **anti-horaire**   |
| 2     | **Immobile** (pas de rotation) |

La boucle `basic.forever` exécute en continu l'animation courante, met à jour l'anneau,
puis attend 100 ms (ce qui détermine la **vitesse** de rotation).

### La luminosité

Chaque appui sur le logo ajoute `stepBrightness` (10) à la luminosité. Quand on dépasse
`maxBrightness` (50), on revient à `minBrightness` (10). On obtient ainsi un **cycle**
de luminosité.

---

## 🎛️ Personnalisation rapide

Tu peux modifier ces valeurs en haut du code :

| Variable         | Rôle                                                        |
|------------------|-------------------------------------------------------------|
| `elemColor`      | Couleur de départ (`listeColor.length` = arc-en-ciel)       |
| `elemAnimation`  | Animation de départ (`2` = immobile)                        |
| `valueBright`    | Luminosité initiale                                         |
| `stepBrightness` | Pas d'augmentation de luminosité (logo)                     |
| `minBrightness` / `maxBrightness` | Bornes du cycle de luminosité             |
| `basic.pause(100)` | Vitesse de l'animation (plus petit = plus rapide)         |

> 💡 Pour changer le nombre de LED ou la broche, modifie la ligne :
> `let halo = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)`
