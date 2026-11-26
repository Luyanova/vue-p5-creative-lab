import p5 from 'p5'

export function createMouseSketch(container) {
  return new p5((p) => {
    // Tableau qui stockera toutes nos particules actives
    let particules = []

    // Coordonnées lissées pour le viseur qui suit la souris avec inertie
    let smoothX = 0
    let smoothY = 0

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
      smoothX = p.width / 2
      smoothY = p.height / 2
    }

    p.draw = () => {
      p.background(240, 6, 10)

      // 1. LISSAGE DU CURSEUR AVEC LERP (15% de la distance restante à chaque frame)
      smoothX = p.lerp(smoothX, p.mouseX, 0.15)
      smoothY = p.lerp(smoothY, p.mouseY, 0.15)

      // 2. NAISSANCE : Si la souris bouge à l'intérieur du canvas, on ajoute un objet
      const distanceBougee = p.dist(p.mouseX, p.mouseY, p.pmouseX, p.pmouseY)
      if (distanceBougee > 2 && p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
        particules.push({
          x: p.mouseX,
          y: p.mouseY,
          vx: p.random(-0.8, 0.8), // Légère dérive horizontale aléatoire
          vy: p.random(-1.5, -0.3), // Remonte doucement vers le haut
          taille: p.random(8, 22),
          vie: 100, // Durée de vie (servira aussi d'opacité HSB)
          teinte: (p.frameCount * 2) % 360 // Évolue sur tout le spectre chromatique
        })
      }

      // 3. MISE À JOUR, RENDU ET MORT (Boucle inversée obligatoire pour splice)
      p.noStroke()
      for (let i = particules.length - 1; i >= 0; i--) {
        const item = particules[i]

        // Évolution de l'état de l'objet
        item.x += item.vx
        item.y += item.vy
        item.vie -= 2 // Perd 2 points de vie par frame (disparaît en ~0.8s)

        // Dessin de l'objet
        p.fill(item.teinte, 80, 95, item.vie)
        p.circle(item.x, item.y, item.taille)

        // Suppression définitive du tableau dès que l'objet est mort
        if (item.vie <= 0) {
          particules.splice(i, 1)
        }
      }

      // 4. VISEUR AMORTI QUI SUIT LE CURSEUR AVEC RETARD
      p.noFill()
      p.stroke(0, 0, 100, 70)
      p.strokeWeight(1.5)
      p.circle(smoothX, smoothY, 34)
    }
  }, container)
}