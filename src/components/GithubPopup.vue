<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const REPO_URL = 'https://github.com/Luyanova/vue-p5-creative-lab'
const CLONE_CMD = 'git clone https://github.com/Luyanova/vue-p5-creative-lab.git'
const STORAGE_KEY = 'github-popup-dismissed'

const copied = ref(false)
let copyTimeout = null
let openTimeout = null

function close() {
  emit('update:modelValue', false)
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Ignore storage errors (private mode / sandbox)
  }
}

async function copyCloneCommand() {
  try {
    await navigator.clipboard.writeText(CLONE_CMD)
    copied.value = true
    clearTimeout(copyTimeout)
    copyTimeout = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Fallback silencieux si le presse-papiers est bloqué
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape' && props.modelValue) {
    close()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  let isDismissed = false
  try {
    isDismissed = sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    isDismissed = false
  }

  if (!isDismissed) {
    openTimeout = setTimeout(() => {
      emit('update:modelValue', true)
    }, 1200)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  clearTimeout(openTimeout)
  clearTimeout(copyTimeout)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4 scale-95"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-4 scale-95"
  >
    <aside
      v-if="modelValue"
      role="dialog"
      aria-labelledby="github-popup-title"
      class="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 sm:w-96 bg-zinc-900/95 backdrop-blur-md border border-zinc-700/80 rounded-2xl shadow-2xl p-5 text-zinc-100"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </div>
          <div>
            <h2 id="github-popup-title" class="text-sm font-semibold text-white">
              Découvrir le code sur GitHub
            </h2>
            <p class="text-xs font-mono text-zinc-400">Luyanova/vue-p5-creative-lab</p>
          </div>
        </div>

        <button
          type="button"
          @click="close"
          aria-label="Fermer la fenêtre"
          class="p-1.5 -mr-1 -mt-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p class="mt-3 text-xs leading-relaxed text-zinc-300">
        Explore le code source de ce laboratoire créatif Vue 3 &amp; p5.js, les sketches interactifs et les expériences visuelles.
      </p>

      <div class="mt-4 flex items-center gap-2">
        <a
          :href="REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white text-zinc-900 hover:bg-zinc-200 text-xs font-semibold transition-colors"
        >
          <span>Voir le dépôt</span>
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </a>

        <button
          type="button"
          @click="copyCloneCommand"
          class="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
        >
          {{ copied ? 'Copié !' : 'Copier clone' }}
        </button>
      </div>
    </aside>
  </Transition>
</template>
