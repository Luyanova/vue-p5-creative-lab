import p5 from 'p5'

export function createCreativeSketch(container, settings = {}) {
  return new p5((p) => {
    p.setup = () => {
      p.createCanvas(container.clientWidth, container.clientHeight)
      p.colorMode(p.HSB, 360, 100, 100, 100)
    }

    p.draw = () => {
      p.background(240, 6, 10)
    }
  }, container)
}
