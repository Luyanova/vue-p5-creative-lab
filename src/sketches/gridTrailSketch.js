import p5 from 'p5'

export function createGridTrailSketch(container, settings = {}) {
  return new p5((p) => {
    let cells = []
    let lastWidth = 0
    let lastHeight = 0
    let lastSpacing = 0

    // Échelle de glyphes ordonnée par densité visuelle (pour le mode typographique)
    const glyphs = ['·', '·', '+', '×', '÷', '#', '0', '✦']

    function buildGrid(spacing) {
      cells = []
      lastWidth = p.width
      lastHeight = p.height
      lastSpacing = spacing

      const cols = Math.floor(p.width / spacing)
      const rows = Math.floor(p.height / spacing)

      // Centrage mathématique parfait de la grille dans le canvas
      const offsetX = (p.width - (cols - 1) * spacing) / 2
      const offsetY = (p.height - (rows - 1) * spacing) / 2

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          cells.push({
            col: i,
            row: j,
            baseX: offsetX + i * spacing,
            baseY: offsetY + j * spacing,
            energy: 0
          })
        }
      }
    }

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
      p.angleMode(p.DEGREES)
      p.rectMode(p.CENTER)
      p.textAlign(p.CENTER, p.CENTER)
      p.textFont('monospace')

      buildGrid(settings.spacing ?? 34)
    }

    p.draw = () => {
      const spacing = settings.spacing ?? 34
      const radius = settings.radius ?? 160
      const persistence = settings.persistence ?? 75 // 10 (court) -> 98 (long)
      const baseHue = settings.baseHue ?? 195
      const mode = settings.mode ?? 'minimal'

      // Reconstruction automatique si le canvas ou l'espacement change
      if (p.width !== lastWidth || p.height !== lastHeight || spacing !== lastSpacing) {
        buildGrid(spacing)
      }

      p.background(240, 6, 10)

      // Normalisation du temps pour garder la même inertie en 60Hz et 144Hz
      const dtScale = Math.min((p.deltaTime / 1000) * 60, 2.5)
      const releaseRate = p.map(persistence, 10, 98, 0.2, 0.012, true)

      const isMouseInside =
        p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i]

        // 1. Calcul d'influence selon la distance au curseur
        let targetEnergy = 0
        if (isMouseInside) {
          const d = p.dist(p.mouseX, p.mouseY, cell.baseX, cell.baseY)
          targetEnergy = p.map(d, 0, radius, 1, 0, true)
        }

        // 2. Amortissement asymétrique (montée nerveuse, descente lente = traînée)
        const baseEasing = targetEnergy > cell.energy ? 0.35 : releaseRate
        const step = Math.min(1, baseEasing * dtScale)
        cell.energy = p.lerp(cell.energy, targetEnergy, step)

        const e = cell.energy

        // 3. Rendu selon la direction artistique choisie
        if (mode === 'minimal') {
          // DIRECTION 1 : Grille suisse minimaliste (croix techniques rotatives)
          const armLength = p.map(e, 0, 1, 3, spacing * 0.65)
          const weight = p.map(e, 0, 1, 1.2, 2.6)
          const brightness = p.map(e, 0, 1, 28, 100)

          p.push()
          p.translate(cell.baseX, cell.baseY)
          p.rotate(e * 45)
          p.stroke(0, 0, brightness)
          p.strokeWeight(weight)
          p.line(-armLength / 2, 0, armLength / 2, 0)
          p.line(0, -armLength / 2, 0, armLength / 2)
          p.pop()
        } else if (mode === 'luminous') {
          // DIRECTION 2 : Bioluminescence (halo multicouche sans shadowBlur)
          p.noStroke()
          const hue = (baseHue + e * 55) % 360

          if (e > 0.02) {
            // Halo externe diffus
            const haloSize = p.map(e, 0, 1, spacing * 0.4, spacing * 1.6)
            p.fill(hue, 85, 95, e * 22)
            p.circle(cell.baseX, cell.baseY, haloSize)
          }

          // Noyau central (baisse de saturation au pic pour un cœur incandescent)
          const coreSize = p.map(e, 0, 1, 3.5, spacing * 0.52)
          const sat = p.map(e, 0, 1, 15, 70)
          const bright = p.map(e, 0, 1, 25, 100)
          p.fill(hue, sat, bright)
          p.circle(cell.baseX, cell.baseY, coreSize)
        } else if (mode === 'organic') {
          // DIRECTION 3 : Champ de Perlin + répulsion magnétique
          const n = p.noise(cell.col * 0.14, cell.row * 0.14, p.frameCount * 0.015)
          const flowAngle = p.map(n, 0, 1, -180, 180)

          // Angle de répulsion depuis le curseur vers la cellule
          const pushAngle = p.atan2(cell.baseY - p.mouseY, cell.baseX - p.mouseX)
          const pushDist = e * (spacing * 0.55)

          const drawX = cell.baseX + p.cos(pushAngle) * pushDist + p.cos(flowAngle) * 3
          const drawY = cell.baseY + p.sin(pushAngle) * pushDist + p.sin(flowAngle) * 3

          const len = p.map(n, 0, 1, 4, 12) + e * (spacing * 0.5)
          const thick = p.map(e, 0, 1, 2, 5.5)
          const hue = (baseHue + n * 60 + e * 40) % 360
          const bright = p.map(e, 0, 1, 32, 98)

          p.push()
          p.translate(drawX, drawY)
          p.rotate(flowAngle + e * 90)
          p.noStroke()
          p.fill(hue, p.map(e, 0, 1, 30, 85), bright)
          p.rect(0, 0, len, thick, thick / 2)
          p.pop()
        } else if (mode === 'typo') {
          // DIRECTION 4 : Composition typographique cinétique
          const n = p.noise(cell.col * 0.2, cell.row * 0.2, p.frameCount * 0.02)
          const combined = p.constrain(e * 0.85 + n * 0.2, 0, 0.999)
          const glyphIndex = Math.floor(combined * glyphs.length)

          const size = p.map(e, 0, 1, spacing * 0.34, spacing * 0.78)
          const bright = p.map(e, 0, 1, 26, 100)
          const sat = p.map(e, 0, 1, 0, 80)

          p.noStroke()
          p.fill(baseHue, sat, bright)
          p.textSize(size)
          p.text(glyphs[glyphIndex], cell.baseX, cell.baseY)
        }
      }
    }
  }, container)
}