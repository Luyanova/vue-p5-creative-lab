import p5 from 'p5'

export function createLabSketch(container, settings, callbacks = {}) {
  // 1. Création de l'instance p5 isolée
  const p5Instance = new p5((p) => {
    p.setup = () => {
      // Initialisation aux dimensions exactes de la div parente
      const cnv = p.createCanvas(container.clientWidth, container.clientHeight)
      cnv.parent(container) // Attache explicitement le canvas au conteneur

      p.colorMode(p.HSB, 360, 100, 100, 100)
      p.angleMode(p.DEGREES)
      p.rectMode(p.CENTER)
    }

    p.draw = () => {
      // Lecture directe de l'état réactif piloté par Vue
      if (settings.isPaused) return

      p.background(240, 6, 10)

      const cx = p.width / 2
      const cy = p.height / 2

      // Utilisation des réglages Vue (rayon et teinte) en temps réel
      p.push()
      p.translate(cx, cy)
      p.rotate(p.frameCount * settings.vitesse)
      p.noFill()
      p.stroke(settings.teinte, 80, 95)
      p.strokeWeight(settings.epaisseur)
      p.rect(0, 0, settings.taille, settings.taille, 16)
      p.pop()
    }

    // Communication p5 -> Vue : déclenche le callback au clic dans le canvas
    p.mousePressed = () => {
      const estDansCanvas =
        p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height

      if (estDansCanvas && callbacks.onCanvasClick) {
        callbacks.onCanvasClick({
          x: Math.round(p.mouseX),
          y: Math.round(p.mouseY)
        })
      }
    }
  }, container)

  // 2. Écouteur de redimensionnement responsive sur le conteneur HTML
  const resizeObserver = new ResizeObserver(() => {
    if (container && container.clientWidth > 0 && container.clientHeight > 0) {
      p5Instance.resizeCanvas(container.clientWidth, container.clientHeight)
    }
  })
  resizeObserver.observe(container)

  // 3. On retourne une méthode de nettoyage unique pour le composant Vue
  return {
    destroy() {
      resizeObserver.disconnect()
      p5Instance.remove()
    }
  }
}