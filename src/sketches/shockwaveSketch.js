import p5 from 'p5'

export function createShockwaveSketch(container) {
  return new p5((p) => {
    // Tableau qui stockera toutes les ondes de choc actives
    let ondes = []

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
    }

    p.draw = () => {
      p.background(240, 6, 10)

      // Animation, rendu et suppression (boucle inversée obligatoire pour splice)
      p.noFill()
      p.strokeWeight(2.5)

      for (let i = ondes.length - 1; i >= 0; i--) {
        const onde = ondes[i]

        // 1. Évolution de l'onde
        onde.rayon += 3.5
        onde.alpha -= 2

        // 2. Rendu du cercle vide
        p.stroke(onde.teinte, 85, 95, onde.alpha)
        p.circle(onde.x, onde.y, onde.rayon * 2)

        // 3. Suppression dès que l'onde est totalement transparente
        if (onde.alpha <= 0) {
          ondes.splice(i, 1)
        }
      }
    }

    // Naissance d'une nouvelle onde de choc au clic dans le canvas
    p.mousePressed = () => {
      if (p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height) {
        ondes.push({
          x: p.mouseX,
          y: p.mouseY,
          rayon: 10,
          alpha: 100,
          teinte: p.random(170, 290) // Entre cyan (170) et violet (290)
        })
      }
    }
  }, container)
}