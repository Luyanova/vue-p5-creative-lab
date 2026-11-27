<script setup>
import { reactive } from 'vue'
import P5Canvas from '@/components/P5Canvas.vue'
import { createCreativePointCloudSketch } from '@/sketches/creativePointCloudSketch'

const shapes = [
  { id: 'torus', label: 'Torus' },
  { id: 'sphere', label: 'Sphère' },
  { id: 'knot', label: 'Nœud' },
  { id: 'cube', label: 'Cube' }
]

const settings = reactive({
  shape: 'torus',
  speed: 0.45,
  noiseAmp: 16,
  repelRadius: 140,
  repelStrength: 70,
  hue: 200,
  monochrome: false
})

// Fonction dédiée pour changer de couleur (appelée par le bouton OU au clic sur le canvas)
function cycleColor() {
  settings.monochrome = false
  settings.hue = (settings.hue + 45) % 360
}
</script>

<template>
  <div class="relative w-full h-[calc(100vh-73px)] overflow-hidden">
    <!-- Canvas 100% Full Page -->
    <P5Canvas
      :sketch="(el) => createCreativePointCloudSketch(el, settings, { onCanvasClick: cycleColor })"
      class="w-full h-full aspect-auto border-0 rounded-none shadow-none"
    />

    <!-- Dock de contrôle flottant -->
    <div
      class="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-wrap items-center justify-center gap-4 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl px-4 py-2.5 shadow-2xl max-w-[95vw]"
    >
      <!-- Sélecteur de géométrie 3D -->
      <div class="flex items-center gap-1.5">
        <button
          v-for="item in shapes"
          :key="item.id"
          @click="settings.shape = item.id"
          :class="[
            'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
            settings.shape === item.id
              ? 'bg-white text-zinc-950'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/70'
          ]"
        >
          {{ item.label }}
        </button>
      </div>

      <div class="h-4 w-px bg-zinc-800 hidden sm:block"></div>

      <!-- Sliders de comportement -->
      <div class="flex flex-wrap items-center gap-4">
        <label class="flex items-center gap-2 text-xs text-zinc-400">
          <span>Rotation</span>
          <input
            type="range"
            min="0"
            max="2"
            step="0.05"
            v-model.number="settings.speed"
            class="w-16 accent-white cursor-pointer"
          />
        </label>

        <label class="flex items-center gap-2 text-xs text-zinc-400">
          <span>Onde</span>
          <input
            type="range"
            min="0"
            max="60"
            step="1"
            v-model.number="settings.noiseAmp"
            class="w-16 accent-white cursor-pointer"
          />
        </label>

        <label class="flex items-center gap-2 text-xs text-zinc-400">
          <span>Répulsion</span>
          <input
            type="range"
            min="0"
            max="160"
            step="5"
            v-model.number="settings.repelStrength"
            class="w-16 accent-white cursor-pointer"
          />
        </label>
      </div>

      <div class="h-4 w-px bg-zinc-800 hidden sm:block"></div>

      <!-- Contrôle Couleur -->
      <div class="flex items-center gap-2.5">
        <label class="flex items-center gap-2 text-xs text-zinc-400">
          <span>Teinte</span>
          <input
            type="range"
            min="0"
            max="360"
            step="1"
            v-model.number="settings.hue"
            @input="settings.monochrome = false"
            class="w-20 accent-white cursor-pointer"
          />
        </label>

        <button
          @click="cycleColor"
          title="Changer la couleur (+45°)"
          class="w-5 h-5 rounded-full border border-white/40 cursor-pointer transition-transform hover:scale-110"
          :style="{ backgroundColor: settings.monochrome ? '#f4f4f5' : `hsl(${settings.hue}, 85%, 60%)` }"
        ></button>

        <button
          @click="settings.monochrome = !settings.monochrome"
          class="px-2.5 py-1 rounded-lg border border-zinc-700 text-xs text-zinc-300 hover:border-zinc-500 cursor-pointer"
        >
          {{ settings.monochrome ? 'Mono' : 'Couleur' }}
        </button>
      </div>
    </div>
  </div>
</template>