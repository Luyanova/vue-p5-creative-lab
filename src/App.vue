<script setup>
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import GithubPopup from '@/components/GithubPopup.vue'

const route = useRoute()
const isMenuOpen = ref(false)
const isGithubPopupOpen = ref(false)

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
      <nav class="h-[72px] px-4 sm:px-6 flex items-center justify-between gap-4">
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

        <div class="flex items-center gap-2">
          <!-- Bouton pour ouvrir / fermer la pop-up GitHub -->
          <button
            type="button"
            @click="isGithubPopupOpen = !isGithubPopupOpen"
            :aria-expanded="isGithubPopupOpen"
            aria-label="Découvrir le code sur GitHub"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-800 text-xs font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span class="hidden sm:inline">GitHub</span>
          </button>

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
        </div>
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

    <GithubPopup v-model="isGithubPopupOpen" />
  </div>
</template>
