import p5 from 'p5'

export function createImageTrailSketch(container, settings = {}) {
  return new p5((p) => {
    const imagePaths = [
      '/images/trail/damon.png',
      '/images/trail/keza1.jpg',
      '/images/trail/damon2.png',
      '/images/trail/riles.jpg',
      '/images/trail/damon3.png',
      '/images/trail/keza2.png'
    ]

    let loadedImages = []
    let trail = []
    let lastSpawnX = 0
    let lastSpawnY = 0
    let itemIndex = 0

    // Courbes d'easing standard du motion design (t compris entre 0 et 1)
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
      p.angleMode(p.DEGREES)
      p.imageMode(p.CENTER)
      p.rectMode(p.CENTER)

      imagePaths.forEach((path) => {
        p.loadImage(
          path,
          (img) => loadedImages.push(img),
          () => console.warn(`Image introuvable : ${path}`)
        )
      })
    }

    p.draw = () => {
      p.background(240, 6, 10)
      if (loadedImages.length === 0) return

      const spawnDistance = settings.spawnDistance ?? 85
      const totalDuration = settings.lifeDuration ?? 2.4
      const inertiaFactor = settings.inertia ?? 0.14
      const showBorder = settings.showBorder ?? true

      const dt = Math.min(p.deltaTime / 1000, 0.05)
      const isInside =
        p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height

      const distSinceLast = p.dist(p.mouseX, p.mouseY, lastSpawnX, lastSpawnY)

      // 1. NAISSANCE D'UNE PHOTO DANS LE SILLAGE
      if (isInside && distSinceLast > spawnDistance) {
        const selectedImg = loadedImages[itemIndex % loadedImages.length]

        const baseWidth = p.constrain(p.width * 0.18, 140, 250)
        const aspectRatio = selectedImg.height / selectedImg.width
        const calculatedHeight = baseWidth * aspectRatio

        // Marges de sécurité (65px en haut pour laisser la place à l'élévation de sortie)
        const safeX = p.constrain(p.mouseX, baseWidth / 2 + 20, p.width - baseWidth / 2 - 20)
        const safeY = p.constrain(p.mouseY, calculatedHeight / 2 + 65, p.height - calculatedHeight / 2 - 20)

        const velocityX = p.constrain((p.mouseX - p.pmouseX) * inertiaFactor, -10, 10)
        const velocityY = p.constrain((p.mouseY - p.pmouseY) * inertiaFactor, -10, 10)

        trail.push({
          img: selectedImg,
          x: safeX,
          y: safeY,
          vx: velocityX,
          vy: velocityY,
          width: baseWidth,
          height: calculatedHeight,
          angle: p.random(-8, 8),
          targetScale: p.random(0.96, 1.04),
          age: 0 // Chronomètre en secondes depuis la naissance
        })

        lastSpawnX = p.mouseX
        lastSpawnY = p.mouseY
        itemIndex += 1
      }

      // Durées des phases d'entrée (zoom) et de sortie (fondu vers le haut)
      const enterDuration = Math.min(0.32, totalDuration * 0.2)
      const exitDuration = Math.min(0.95, totalDuration * 0.45)
      const exitStart = totalDuration - exitDuration

      // 2. CHORÉGRAPHIE EN 3 TEMPS (Entrée -> Pleine opacité -> Fondu vers le haut)
      for (let i = 0; i < trail.length; i++) {
        const item = trail[i]
        item.age += dt

        // Glissement initial doux puis stabilisation
        item.x += item.vx
        item.y += item.vy
        item.vx *= 0.9
        item.vy *= 0.9

        // Progression normalisée [0 -> 1] de l'entrée et de la sortie
        const enterT = p.constrain(item.age / enterDuration, 0, 1)
        const exitT = p.constrain((item.age - exitStart) / exitDuration, 0, 1)

        const easeIn = easeOutCubic(enterT)
        const easeOut = easeInOutCubic(exitT)

        // Opacité : 0 -> 1 à l'entrée, STRICTEMENT 1 au milieu, 1 -> 0 à la sortie
        const opacity = easeIn * (1 - easeOut)

        // Échelle : zoom de 0.68 à 1.0 à l'entrée, légère rétraction à la sortie
        const currentScale = item.targetScale * (0.68 + 0.32 * easeIn) * (1 - 0.05 * easeOut)

        // Position Y : monte de +16px à 0px à l'entrée, puis s'élève de -60px vers le haut à la sortie
        const offsetY = (1 - easeIn) * 16 - easeOut * 60

        p.push()
        p.translate(item.x, item.y + offsetY)
        p.rotate(item.angle)
        p.scale(currentScale)

        // Accélération GPU : pleine opacité native sans altération des couleurs
        p.drawingContext.globalAlpha = opacity
        p.noStroke()

        if (showBorder) {
          // Ombre portée douce
          p.fill(0, 0, 0, 45)
          p.rect(0, 10, item.width + 12, item.height + 12, 3)

          // Passe-partout blanc cassé
          p.fill(0, 0, 96)
          p.rect(0, 0, item.width + 12, item.height + 12, 2)
        }

        // Dessin direct de la photo sans p.tint()
        p.image(item.img, 0, 0, item.width, item.height)
        p.pop()
      }

      // 3. PURGE MÉMOIRE : On ne conserve que les tirages encore en vie
      trail = trail.filter((item) => item.age < totalDuration)
    }
  }, container)
}