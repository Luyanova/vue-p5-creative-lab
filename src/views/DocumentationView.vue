<script setup>
import P5Canvas from "@/components/P5Canvas.vue";
import { createShockwaveSketch } from "@/sketches/shockwaveSketch";
import { createArtSketch } from "@/sketches/artSketch";
import { createEqualizerSketch } from "@/sketches/equalizerSketch";
import { createMouseSketch } from "@/sketches/mouseSketch";
import { createTopoWaveSketch } from "@/sketches/topoWaveSketch";
import { createPopArtSketch } from "@/sketches/popArtSketch";
</script>

<template>
  <div
    class="w-full max-w-6xl mx-auto px-4 py-6 sm:px-6 md:px-8 flex flex-col gap-8 sm:gap-10"
  >
    <header class="text-center">
      <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
        Laboratoire P5.js
      </h1>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <h2 class="text-xl sm:text-2xl font-bold text-center">Earthquake</h2>
          <p class="text-sm text-zinc-400 text-center">
            Clicker pour créer des ondes de choc coloré
          </p>
        </div>
        <P5Canvas :sketch="createShockwaveSketch" />
      </section>

      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <h2 class="text-xl sm:text-2xl font-bold text-center">Mouse 1</h2>
          <p class="text-sm text-zinc-400 text-center">
            Bouger la souris pour créer des bulles
          </p>
        </div>
        <P5Canvas :sketch="createMouseSketch" />
      </section>

      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <h2 class="text-xl sm:text-2xl font-bold text-center">Mouse 2</h2>
          <p class="text-sm text-zinc-400 text-center">
            Approchez la souris pour aggrandir le cercle, cliquez pour changer
            de couleur et appuyez sur R pour réinitialiser la couleur
          </p>
        </div>
        <P5Canvas :sketch="createArtSketch" />
      </section>

      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <h2 class="text-xl sm:text-2xl font-bold text-center">Equalizer</h2>
        <P5Canvas :sketch="createEqualizerSketch" />
      </section>

      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <h2 class="text-xl sm:text-2xl font-bold text-center">
          Onde topographique
        </h2>
        <P5Canvas :sketch="createTopoWaveSketch" />
      </section>

      <section
        class="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <h2 class="text-xl sm:text-2xl font-bold text-center">Pop Art</h2>
        <P5Canvas :sketch="createPopArtSketch" />
      </section>    
    </div>
  </div>
</template>
