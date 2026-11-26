import p5 from 'p5'

export function createEqualizerSketch(container) {
  return new p5((p) => {
    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
      p.rectMode(p.CENTER)

      // Configure le relief du bruit de Perlin (4 couches de détail, atténuation 0.5)
      p.noiseDetail(4, 0.5)
    }

    p.draw = () => {
      p.background(240, 6, 10)

      const totalBarres = 32
      const marge = p.width * 0.1
      const largeurUtile = p.width - marge * 2
      const espacement = largeurUtile / (totalBarres - 1)
      const largeurBarre = Math.max(3, espacement * 0.5)

      // Boucle for pour générer 32 colonnes côte à côte
      for (let i = 0; i < totalBarres; i++) {
        const x = marge + i * espacement

        // 1. Bruit de Perlin : renvoie une valeur fluide entre 0 et 1
        // i * 0.12 = écart spatial entre deux barres voisines
        // p.frameCount * 0.02 = mouvement continu dans le temps
        const n = p.noise(i * 0.12, p.frameCount * 0.02)

        // 2. Conversion du bruit [0, 1] vers la hauteur et la teinte
        const hauteurBarre = p.map(n, 0, 1, p.height * 0.05, p.height * 0.6)
        const teinte = p.map(n, 0, 1, 180, 310)

        p.noStroke()
        p.fill(teinte, 80, 95)
        p.rect(x, p.height / 2, largeurBarre, hauteurBarre, largeurBarre / 2)
      }
    }
  }, container)
}