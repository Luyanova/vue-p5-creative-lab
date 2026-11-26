<script setup>
import { reactive } from 'vue'
import P5Canvas from '@/components/P5Canvas.vue'
import { createCreativeSketch } from '@/sketches/creativeSketch'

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
        <p class="text-xs text-zinc-400">Work in porgress</p>
      </div>
    </div>

     <!-- <section class="grow min-h-0 bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col">
      <P5Canvas :sketch="(el) => createCreativeSketch(el, settings)" class="h-full aspect-auto" />
    </section> -->
  </div>
</template>