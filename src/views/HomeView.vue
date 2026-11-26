<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-12 sm:py-20 flex flex-col gap-12">
    <header class="flex flex-col gap-3 max-w-2xl">
      <span class="text-xs uppercase tracking-widest text-zinc-400 font-mono">
        Creative Coding · Vue 3 &amp; p5.js
      </span>
      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">
        Expérimentations graphiques interactives
      </h1>
      <p class="text-zinc-400 text-base sm:text-lg leading-relaxed">
        Exploration des systèmes génératifs, de la physique du mouvement et de l'interaction temps réel isolés dans une architecture Vue modulaire.
      </p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <RouterLink
        to="/image-trail"
        class="group bg-zinc-800/40 hover:bg-zinc-800/70 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 transition-all"
      >
        <div class="flex flex-col gap-2">
          <span class="text-xs font-mono text-zinc-500">01 — PHOTOGRAPHIE &amp; INERTIE</span>
          <h2 class="text-2xl font-bold group-hover:translate-x-1 transition-transform">
            Image Trail Effect →
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed">
            Sillage photographique piloté par le curseur avec vecteur d'inertie, chorégraphie d'apparition en 3 temps et rendu accéléré GPU.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-mono text-zinc-400">
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">loadImage()</span>
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">Easing Cubique</span>
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">globalAlpha</span>
        </div>
      </RouterLink>

      <RouterLink
        to="/grid-trail"
        class="group bg-zinc-800/40 hover:bg-zinc-800/70 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 transition-all"
      >
        <div class="flex flex-col gap-2">
          <span class="text-xs font-mono text-zinc-500">02 — GÉOMÉTRIE &amp; PROCÉDURAL</span>
          <h2 class="text-2xl font-bold group-hover:translate-x-1 transition-transform">
            Grid Trail Mouse Follow →
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed">
            Grille réactive à mémoire thermique avec amortissement asymétrique, bruit de Perlin et 4 directions artistiques commutables en direct.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-mono text-zinc-400">
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">dist() &amp; atan2()</span>
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">noise()</span>
          <span class="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">lerp()</span>
        </div>
      </RouterLink>
    </div>

    <div class="border-t border-zinc-800/80 pt-6 flex items-center justify-between text-sm text-zinc-400">
      <span>Envie de revoir les primitives et études de base ?</span>
      <RouterLink to="/documentation" class="text-white hover:underline font-medium">
        Ouvrir le Laboratoire p5.js →
      </RouterLink>
    </div>
  </div>
</template>