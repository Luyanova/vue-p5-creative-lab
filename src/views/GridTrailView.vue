<script setup>
import { reactive } from 'vue'
import P5Canvas from '@/components/P5Canvas.vue'
import { createGridTrailSketch } from '@/sketches/gridTrailSketch'

const directions = [
  { id: 'minimal', label: 'Minimaliste' },
  { id: 'luminous', label: 'Lumineuse' },
  { id: 'organic', label: 'Organique' },
  { id: 'typo', label: 'Typographique' }
]

const settings = reactive({
  mode: 'minimal',
  spacing: 34,
  radius: 160,
  persistence: 78,
  baseHue: 195
})
</script>

<template>
  <div class="p-4 sm:p-8 flex flex-col gap-4 h-[calc(100vh-73px)]">
    <!-- Barre de contrôle Vue -->
    <div class="flex flex-wrap items-center justify-between gap-4 bg-zinc-800/40 border border-zinc-800 rounded-2xl px-5 py-3.5">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="dir in directions"
          :key="dir.id"
          @click="settings.mode = dir.id"
          :class="[
            'px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border',
            settings.mode === dir.id
              ? 'bg-white text-zinc-950 border-white'
              : 'bg-zinc-900/70 text-zinc-300 border-zinc-700 hover:border-zinc-500'
          ]"
        >
          {{ dir.label }}
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <label class="flex flex-col text-xs text-zinc-300">
          <span>Grille : <strong>{{ settings.spacing }}px</strong></span>
          <input type="range" min="22" max="60" v-model.number="settings.spacing" class="accent-white cursor-pointer mt-1" />
        </label>

        <label class="flex flex-col text-xs text-zinc-300">
          <span>Rayon : <strong>{{ settings.radius }}px</strong></span>
          <input type="range" min="70" max="300" v-model.number="settings.radius" class="accent-white cursor-pointer mt-1" />
        </label>

        <label class="flex flex-col text-xs text-zinc-300">
          <span>Traînée : <strong>{{ settings.persistence }}%</strong></span>
          <input type="range" min="15" max="96" v-model.number="settings.persistence" class="accent-white cursor-pointer mt-1" />
        </label>

        <label v-if="settings.mode !== 'minimal'" class="flex flex-col text-xs text-zinc-300">
          <span>Teinte : <strong>{{ settings.baseHue }}°</strong></span>
          <input type="range" min="0" max="360" v-model.number="settings.baseHue" class="accent-white cursor-pointer mt-1" />
        </label>
      </div>
    </div>

    <!-- Canvas p5.js -->
    <section class="grow min-h-0 bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col">
      <P5Canvas :sketch="(el) => createGridTrailSketch(el, settings)" class="h-full aspect-auto" />
    </section>
  </div>
</template>