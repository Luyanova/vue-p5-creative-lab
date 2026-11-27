import p5 from 'p5'

export function createCreativePointCloudSketch(container, settings = {}, callbacks = {}) {
  return new p5((p) => {
    const GRID_SIZE = 11 // 11 x 11 x 11 = 1 331 points
    const TOTAL_POINTS = GRID_SIZE ** 3
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

    let particles = []
    let rotX = 0.35
    let rotY = 0
    let targetMouseX = 0
    let targetMouseY = 0

    function computeShapeTargets(shape, radius) {
      for (let i = 0; i < TOTAL_POINTS; i++) {
        const pt = particles[i]
        const t = i / (TOTAL_POINTS - 1)

        if (shape === 'sphere') {
          const y = 1 - t * 2
          const rAtY = Math.sqrt(Math.max(0, 1 - y * y))
          const theta = GOLDEN_ANGLE * i

          pt.tx = Math.cos(theta) * rAtY * radius
          pt.ty = y * radius
          pt.tz = Math.sin(theta) * rAtY * radius
        } else if (shape === 'torus') {
          const majorR = radius * 0.72
          const minorR = radius * 0.32
          const u = t * Math.PI * 2 * 37
          const v = t * Math.PI * 2

          pt.tx = (majorR + minorR * Math.cos(u)) * Math.cos(v)
          pt.ty = minorR * Math.sin(u)
          pt.tz = (majorR + minorR * Math.cos(u)) * Math.sin(v)
        } else if (shape === 'knot') {
          const u = t * Math.PI * 2
          const scale = radius * 0.36
          const tubeAngle = i * 0.85
          const tubeR = radius * 0.09

          const cx = Math.sin(u) + 2 * Math.sin(2 * u)
          const cy = Math.cos(u) - 2 * Math.cos(2 * u)
          const cz = -Math.sin(3 * u)

          pt.tx = cx * scale + Math.cos(tubeAngle) * tubeR
          pt.ty = cy * scale + Math.sin(tubeAngle) * tubeR
          pt.tz = cz * scale + Math.sin(tubeAngle * 0.5) * tubeR
        } else if (shape === 'cube') {
          const ix = i % GRID_SIZE
          const iy = Math.floor(i / GRID_SIZE) % GRID_SIZE
          const iz = Math.floor(i / (GRID_SIZE * GRID_SIZE))

          const spread = radius * 1.35
          pt.tx = (ix / (GRID_SIZE - 1) - 0.5) * spread
          pt.ty = (iy / (GRID_SIZE - 1) - 0.5) * spread
          pt.tz = (iz / (GRID_SIZE - 1) - 0.5) * spread
        }
      }
    }

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)

      for (let i = 0; i < TOTAL_POINTS; i++) {
        particles.push({
          x: 0,
          y: 0,
          z: 0,
          tx: 0,
          ty: 0,
          tz: 0,
          ox: 0, // Décalage élastique X causé par la répulsion souris
          oy: 0, // Décalage élastique Y causé par la répulsion souris
          excite: 0, // Intensité d'excitation (0 = repos, 1 = repoussé)
          screenX: 0,
          screenY: 0,
          projZ: 0,
          scale: 1
        })
      }

      const initRadius = Math.min(p.width, p.height) * 0.34
      computeShapeTargets(settings.shape ?? 'torus', initRadius)
    }

    let lastShape = ''
    let lastRadius = 0

    p.draw = () => {
      p.background(240, 6, 10)

      const shape = settings.shape ?? 'torus'
      const speed = settings.speed ?? 0.45
      const noiseAmp = settings.noiseAmp ?? 16
      const repelRadius = settings.repelRadius ?? 140
      const repelStrength = settings.repelStrength ?? 70
      const hue = settings.hue ?? 200
      const monochrome = settings.monochrome ?? false

      const cx = p.width / 2
      const cy = p.height / 2
      const radius = Math.min(p.width, p.height) * 0.34

      if (shape !== lastShape || Math.abs(radius - lastRadius) > 1) {
        computeShapeTargets(shape, radius)
        lastShape = shape
        lastRadius = radius
      }

      const isMouseInside =
        p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height

      // 1. Rotation continue + parallaxe caméra vers la souris
      const dt = Math.min(p.deltaTime / 1000, 0.05)
      rotY += dt * speed

      if (isMouseInside) {
        targetMouseX = p.map(p.mouseY, 0, p.height, -0.55, 0.55)
        targetMouseY = p.map(p.mouseX, 0, p.width, -0.55, 0.55)
      }
      rotX = p.lerp(rotX, 0.3 + targetMouseX, 0.05)
      const finalRotY = rotY + targetMouseY

      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const cosY = Math.cos(finalRotY)
      const sinY = Math.sin(finalRotY)
      const fov = 650
      const time = p.frameCount * 0.015

      // 2. Morphing 3D + Projection 2D + Répulsion élastique à la souris
      for (let i = 0; i < TOTAL_POINTS; i++) {
        const pt = particles[i]

        // Morphing vers la géométrie cible
        pt.x = p.lerp(pt.x, pt.tx, 0.07)
        pt.y = p.lerp(pt.y, pt.ty, 0.07)
        pt.z = p.lerp(pt.z, pt.tz, 0.07)

        // Ondulation organique Perlin
        const n = p.noise(pt.x * 0.008 + time, pt.y * 0.008, pt.z * 0.008)
        const displacement = (n - 0.5) * noiseAmp * 2
        const px = pt.x + displacement
        const py = pt.y + displacement
        const pz = pt.z + displacement

        // Rotation 3D (axes Y puis X)
        const x1 = px * cosY - pz * sinY
        const z1 = pz * cosY + px * sinY
        const y2 = py * cosX - z1 * sinX
        const z2 = z1 * cosX + py * sinX

        // Position projetée théorique sur l'écran (avant répulsion)
        const scale = fov / (fov + z2)
        const projX = cx + x1 * scale
        const projY = cy + y2 * scale

        // Calcul de la force de répulsion depuis le curseur
        let targetOx = 0
        let targetOy = 0
        let targetExcite = 0

        if (isMouseInside && repelStrength > 0) {
          const dx = projX - p.mouseX
          const dy = projY - p.mouseY
          const distSq = dx * dx + dy * dy

          if (distSq > 0.001 && distSq < repelRadius * repelRadius) {
            const dist = Math.sqrt(distSq)
            // Courbe quadratique : très forte près du curseur, douce sur les bords
            const falloff = Math.pow(1 - dist / repelRadius, 2)
            const force = falloff * repelStrength

            // Vecteur normalisé (dx/dist, dy/dist) dirigé à l'opposé du curseur
            targetOx = (dx / dist) * force
            targetOy = (dy / dist) * force
            targetExcite = falloff
          }
        }

        // Amortissement élastique (le point fuit vite puis revient en place avec souplesse)
        pt.ox = p.lerp(pt.ox, targetOx, 0.14)
        pt.oy = p.lerp(pt.oy, targetOy, 0.14)
        pt.excite = p.lerp(pt.excite, targetExcite, 0.14)

        pt.screenX = projX + pt.ox
        pt.screenY = projY + pt.oy
        pt.projZ = z2
        pt.scale = scale
      }

      // 3. Tri en profondeur (Painter's Algorithm : du fond vers le premier plan)
      const sorted = [...particles].sort((a, b) => b.projZ - a.projZ)

      p.noStroke()
      for (let i = 0; i < sorted.length; i++) {
        const pt = sorted[i]

        const depth = p.map(pt.projZ, radius * 1.2, -radius * 1.2, 0.1, 1, true)
        const dotSize = p.map(depth, 0.1, 1, 1.4, 4.4) * pt.scale * (1 + pt.excite * 0.45)
        const alpha = p.constrain(p.map(depth, 0.1, 1, 12, 95) + pt.excite * 30, 0, 100)

        if (monochrome) {
          p.fill(0, 0, 96, alpha)
        } else {
          // Décalage subtil de teinte selon la profondeur Z et l'excitation souris
          const dynamicHue = (hue + depth * 45 + pt.excite * 35) % 360
          const sat = p.map(pt.excite, 0, 1, 80, 45) // Tend vers le blanc incandescent sous le curseur
          p.fill(dynamicHue, sat, 98, alpha)
        }

        p.circle(pt.screenX, pt.screenY, dotSize)
      }
    }

    // Clic sur le canvas -> déclenche le changement de couleur côté Vue
    p.mousePressed = (event) => {
      // Ignore les clics effectués sur la barre de contrôle HTML flottante
      if (event && event.target !== p.canvas) return

      const isInside =
        p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height

      if (isInside && callbacks.onCanvasClick) {
        callbacks.onCanvasClick()
      }
    }
  }, container)
}