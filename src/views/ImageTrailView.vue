<script setup>
import { reactive } from 'vue'
import P5Canvas from '@/components/P5Canvas.vue'
import { createImageTrailSketch } from '@/sketches/imageTrailSketch'

const settings = reactive({
  spawnDistance: 80,
  lifeDuration: 2.4,
  inertia: 0.16,
  showBorder: true
})
</script>

<template>
  <div class="p-4 sm:p-8 flex flex-col gap-4 h-[calc(100vh-73px)]">
    <div class="flex flex-wrap items-center justify-between gap-4 bg-zinc-800/40 border border-zinc-800 rounded-2xl px-5 py-3.5">
      <div>
        <h1 class="text-xl font-bold">Expérience 1 : Image Trail</h1>
        <p class="text-xs text-zinc-400">Balayez le canvas avec le curseur</p>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <label class="flex flex-col text-xs text-zinc-300">
          <span>Densité : <strong>{{ settings.spawnDistance }}px</strong></span>
          <input type="range" min="35" max="150" v-model.number="settings.spawnDistance" class="accent-white cursor-pointer mt-1" />
        </label>

        <label class="flex flex-col text-xs text-zinc-300">
          <span>Persistance : <strong>{{ settings.lifeDuration }}s</strong></span>
          <input type="range" min="0.8" max="4" step="0.1" v-model.number="settings.lifeDuration" class="accent-white cursor-pointer mt-1" />
        </label>

        <label class="flex flex-col text-xs text-zinc-300">
          <span>Inertie : <strong>{{ Math.round(settings.inertia * 100) }}%</strong></span>
          <input type="range" min="0" max="0.4" step="0.02" v-model.number="settings.inertia" class="accent-white cursor-pointer mt-1" />
        </label>

        <button
          @click="settings.showBorder = !settings.showBorder"
          class="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium rounded-lg transition-colors cursor-pointer"
        >
          Style : {{ settings.showBorder ? 'Tirage encadré' : 'Bord franc' }}
        </button>
      </div>
    </div>

    <section class="grow min-h-0 bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col">
      <P5Canvas :sketch="(el) => createImageTrailSketch(el, settings)" class="h-full aspect-auto" />
    </section>
  </div>
</template>