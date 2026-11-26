import p5 from 'p5'

export function createPopArtSketch(container) {
  return new p5((p) => {
    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
    }

    p.draw = () => {
      p.background(24, 24, 27)

      const cx = p.width / 2
      const cy = p.height / 2

      // Facteur d'échelle par rapport à la taille de référence (600x400)
      const echelle = Math.min(p.width / 600, p.height / 400)

      // 1. Axes de construction (Lignes fines gris foncé)
      p.stroke(63, 63, 70)
      p.strokeWeight(1)
      p.line(0, cy, p.width, cy) // Ligne horizontale
      p.line(cx, 0, cx, p.height) // Ligne verticale

      // 2. Grande ellipse sans remplissage (uniquement un contour)
      p.noFill()
      p.stroke(244, 244, 245)
      p.strokeWeight(2 * echelle)
      p.ellipse(cx, cy, 320 * echelle, 180 * echelle)

      // 3. Triangle plein avec transparence (alpha = 180)
      p.noStroke()
      p.fill(249, 115, 22, 180) // Orange translucide
      p.triangle(
        cx, cy - 110 * echelle,                 // Sommet haut
        cx - 100 * echelle, cy + 80 * echelle,  // Sommet bas-gauche
        cx + 100 * echelle, cy + 80 * echelle   // Sommet bas-droit
      )

      // 4. Point central épais
      p.stroke(255)
      p.strokeWeight(8 * echelle)
      p.point(cx, cy)
    }
  }, container)
}