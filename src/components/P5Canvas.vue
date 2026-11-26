<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  sketch: {
    type: Function,
    required: true
  }
})

const container = ref(null)
let instance = null
let resizeObserver = null

onMounted(() => {
  if (!container.value) return

  instance = props.sketch(container.value)

  // Si le sketch renvoie une instance p5 brute (et non un contrôleur { destroy }),
  // P5Canvas prend en charge le ResizeObserver automatiquement.
  if (instance && typeof instance.resizeCanvas === 'function') {
    resizeObserver = new ResizeObserver(() => {
      if (!container.value || !instance || !instance.canvas) return

      const width = container.value.clientWidth
      const height = container.value.clientHeight

      if (width > 0 && height > 0 && (instance.width !== width || instance.height !== height)) {
        instance.resizeCanvas(width, height)
      }
    })

    resizeObserver.observe(container.value)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  resizeObserver = null

  if (instance) {
    if (typeof instance.destroy === 'function') {
      instance.destroy()
    } else if (typeof instance.remove === 'function') {
      instance.remove()
    }
    instance = null
  }
})
</script>

<template>
  <div
    ref="container"
    class="w-full aspect-[3/2] rounded-xl overflow-hidden border border-zinc-700 shadow-2xl [&>canvas]:block"
  ></div>
</template>
