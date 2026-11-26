import p5 from 'p5'

export function createArtSketch(container) {
  return new p5((p) => {
    let baseHue = 200 // Teinte initiale (bleu cyan)

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
    }

    p.draw = () => {
      p.background(240, 6, 10)

      const cx = p.width / 2
      const cy = p.height / 2
      const rayonAction = Math.min(p.width, p.height) * 0.45

      // 1. Calcul de la distance en pixels entre la souris et le centre
      const d = p.dist(p.mouseX, p.mouseY, cx, cy)

      // 2. Conversion de la distance en taille et luminosité
      // Le 6e paramètre "true" borne automatiquement le résultat (comme constrain)
      const tailleCercle = p.map(d, 0, rayonAction, rayonAction * 0.9, rayonAction * 0.2, true)
      const luminosite = p.map(d, 0, rayonAction, 100, 35, true)

      // 3. Zone de détection visuelle (périmètre d'action)
      p.noFill()
      p.stroke(0, 0, 100, 15)
      p.strokeWeight(1)
      p.circle(cx, cy, rayonAction * 2)

      // 4. Lien magnétique si la souris entre dans le rayon d'action
      if (d < rayonAction) {
        const opaciteLien = p.map(d, 0, rayonAction, 80, 0, true)
        p.stroke(baseHue, 70, 100, opaciteLien)
        p.strokeWeight(2)
        p.line(cx, cy, p.mouseX, p.mouseY)
      }

      // 5. Réaction continue tant que le clic est maintenu (mouseIsPressed)
      const bonusClic = p.mouseIsPressed ? -25 : 0

      p.noStroke()
      p.fill(baseHue, 80, luminosite)
      p.circle(cx, cy, tailleCercle + bonusClic)
    }

    // 6. Événement ponctuel : change de teinte à chaque clic
    p.mousePressed = () => {
      baseHue = (baseHue + 45) % 360 // Avance de 45° sur le cercle chromatique
    }

    // 7. Événement ponctuel : la touche 'r' réinitialise la couleur
    p.keyPressed = () => {
      if (p.key === 'r' || p.key === 'R') {
        baseHue = 200
      }
    }
  }, container)
}