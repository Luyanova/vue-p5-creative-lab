import p5 from 'p5'

export function createTopoWaveSketch(container) {
  return new p5((p) => {
    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)

      // Configure le relief du bruit de Perlin (3 octaves, atténuation 0.45)
      p.noiseDetail(3, 0.45)
    }

    p.draw = () => {
      p.background(240, 6, 10)
      p.randomSeed(10) // Fige le tirage aléatoire à chaque frame (évite tout clignotement)

      const totalCercles = 45
      const marge = p.width * 0.08
      const largeurUtile = p.width - marge * 2
      const espacement = largeurUtile / (totalCercles - 1)

      p.noStroke()

      for (let i = 0; i < totalCercles; i++) {
        const x = marge + i * espacement

        // Bruit de Perlin 2D (position horizontale + temps)
        const n = p.noise(i * 0.1, p.frameCount * 0.015)

        // Position verticale proportionnelle à la hauteur et teinte HSB [140, 230]
        const y = p.map(n, 0, 1, p.height * 0.2, p.height * 0.8)
        const teinte = p.map(n, 0, 1, 140, 230)

        // Diamètre aléatoire stable proportionnel à la largeur grâce à randomSeed(10)
        const echelle = p.width / 600
        const diametre = p.random(4, 16) * echelle

        p.fill(teinte, 80, 95)
        p.circle(x, y, diametre)
      }
    }
  }, container)
}

