<script setup>
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/image-trail', label: 'Image Trail' },
  { to: '/grid-trail', label: 'Grid Trail' },
  { to: '/documentation', label: 'Documentation' },
  { to: '/creatif', label: 'Créatif' }
]

// Ferme automatiquement le menu mobile lors d'un changement de route
watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)
</script>

<template>
  <div class="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col">
    <header class="relative z-30 border-b border-zinc-800 bg-zinc-900">
      <nav class="h-[72px] px-4 sm:px-6 flex items-center justify-between md:justify-start md:gap-8">
        <!-- Nom de l'app (visible sur mobile pour équilibrer avec le bouton burger) -->
        <RouterLink
          to="/"
          class="font-semibold tracking-tight text-white md:hidden"
        >
          Creative Lab
        </RouterLink>

        <!-- Liens desktop -->
        <div class="hidden md:flex items-center gap-6 text-zinc-400">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            exact-active-class="text-white font-semibold"
            class="hover:text-white transition-colors"
          >
            {{ link.label }}
          </RouterLink>
        </div>

        <!-- Bouton burger mobile -->
        <button
          type="button"
          @click="isMenuOpen = !isMenuOpen"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-menu"
          :aria-label="isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          class="md:hidden p-2 -mr-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <svg
            v-if="!isMenuOpen"
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>

      <!-- Menu déroulant mobile (en superposition pour ne pas redimensionner les canvas en dessous) -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="isMenuOpen"
          id="mobile-menu"
          class="md:hidden absolute top-full inset-x-0 bg-zinc-900/95 backdrop-blur-md border-b border-zinc-800 shadow-2xl px-4 py-3 flex flex-col gap-1 text-zinc-400"
        >
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            @click="isMenuOpen = false"
            exact-active-class="text-white font-semibold bg-zinc-800/80"
            class="px-3 py-2.5 rounded-lg hover:text-white hover:bg-zinc-800/50 transition-colors"
          >
            {{ link.label }}
          </RouterLink>
        </div>
      </Transition>
    </header>

    <!-- Fond cliquable pour fermer le menu mobile en tapant à l'extérieur -->
    <div
      v-if="isMenuOpen"
      @click="isMenuOpen = false"
      class="md:hidden fixed inset-0 top-[73px] z-20 bg-black/40"
      aria-hidden="true"
    ></div>

    <main class="grow relative">
      <RouterView />
    </main>
  </div>
</template>
