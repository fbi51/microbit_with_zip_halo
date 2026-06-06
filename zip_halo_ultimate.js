// ============================================================
//  Anneau NeoPixel 24 LED — couleurs + arc-en-ciel + animations
//  Bouton A : changer de couleur (dernier cran = arc-en-ciel)
//  Bouton B : changer d'animation (horaire / anti-horaire / figé)
//  Logo tactile : régler la luminosité (cycle min → max → min)
// ============================================================

// --- Couleurs disponibles, parcourues par le bouton A ---
let listeColor = [
    NeoPixelColors.Red,
    NeoPixelColors.Orange,
    NeoPixelColors.Yellow,
    NeoPixelColors.Green,
    NeoPixelColors.Blue,
    NeoPixelColors.Indigo,
    NeoPixelColors.Purple,
    NeoPixelColors.White
]

// --- État de départ ---
let elemColor = listeColor.length   // index de couleur courant ; = nb de couleurs → démarre en arc-en-ciel
let valueBright = 30                 // luminosité actuelle
let stepBrightness = 10              // incrément de luminosité à chaque appui sur le logo
let minBrightness = 10               // luminosité minimale (point de retour du cycle)
let maxBrightness = 50               // luminosité maximale (avant de revenir au minimum)
let elemAnimation = 2                // animation courante ; 2 = "immobile" → démarre figé

// --- Création de l'anneau : 24 LED sur la broche P0 ---
let halo = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)

// Redessine l'anneau selon la couleur courante.
// Le dernier "cran" (index = nb de couleurs) = mode arc-en-ciel.
function afficher() {
    halo.setBrightness(valueBright)
    if (elemColor == listeColor.length) {
        halo.showRainbow(1, 360)        // dégradé arc-en-ciel sur tout l'anneau
    } else {
        halo.showColor(listeColor[elemColor])   // couleur unie
    }
}

// --- Animations : chacune fait UN pas à chaque tour de boucle ---
let listeAnimation = [
    function () { halo.rotate(1) },   // sens horaire
    function () { halo.rotate(-1) },  // sens anti-horaire
    function () { }                   // immobile (pas de rotation)
]

// Affichage initial
afficher()

// Animation en continu : on ne fait QUE tourner le motif existant
basic.forever(function () {
    listeAnimation[elemAnimation]()   // applique un pas de l'animation courante
    halo.show()                       // met à jour l'anneau
    basic.pause(100)                  // vitesse de l'animation (ms entre chaque pas)
})

// Bouton A : couleur suivante (+ 1 cran "arc-en-ciel")
input.onButtonPressed(Button.A, function () {
    elemColor = (elemColor + 1) % (listeColor.length + 1)   // boucle sur couleurs + cran arc-en-ciel
    afficher()
})

// Bouton B : changer d'animation
input.onButtonPressed(Button.B, function () {
    elemAnimation = (elemAnimation + 1) % listeAnimation.length   // boucle sur la liste d'animations
})

// Logo tactile : augmenter la luminosité, puis revenir au minimum
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    valueBright += stepBrightness
    if (valueBright > maxBrightness) {
        valueBright = minBrightness    // dépassé le max → retour au minimum
    }
    afficher()
})
