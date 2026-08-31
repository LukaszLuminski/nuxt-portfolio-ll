<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'
import { rememberPrivacyPosition } from '~/utils/portfolioNavigation'

const { name } = defineProps<{
  name: string
}>()

const route = useRoute()
const currentYear = new Date().getFullYear()

function rememberHomePositionForPrivacy() {
  if (route.path !== '/') {
    return
  }

  rememberPrivacyPosition()
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer
    data-site-footer
    class="relative overflow-hidden border-t border-white/10 bg-[#05070c]"
  >
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_12%_100%,rgba(14,165,233,0.08),transparent_34%),radial-gradient(circle_at_90%_100%,rgba(245,158,11,0.06),transparent_30%)]"
    />

    <div
      class="container relative grid grid-cols-2 items-center gap-x-4 gap-y-3 py-4 sm:grid-cols-[auto_auto_1fr] sm:gap-y-0"
    >
      <p
        class="col-span-2 whitespace-nowrap text-[clamp(0.58rem,2.85vw,0.875rem)] leading-5 tracking-[-0.01em] text-white/60 sm:col-auto sm:text-sm sm:tracking-normal"
      >
        &copy; {{ currentYear }}. All rights reserved. Made with
        <span class="text-red-400" aria-label="love">♥</span> by {{ name }}
      </p>

      <NuxtLink
        to="/privacy"
        class="w-fit text-sm font-medium text-[#b8d3dc] underline decoration-[#b8d3dc]/35 underline-offset-4 transition hover:text-white"
        @click="rememberHomePositionForPrivacy"
      >
        Privacy policy
      </NuxtLink>

      <button
        type="button"
        class="group inline-flex w-fit items-center gap-2.5 justify-self-end text-sm font-medium text-white/65 transition duration-300 hover:text-white"
        @click="scrollToTop"
      >
        <span
          class="inline-flex size-7 items-center justify-center rounded-full bg-white/85 text-slate-950 transition duration-300 group-hover:bg-white"
        >
          <ArrowUp class="size-4" />
        </span>
        Back to top
      </button>
    </div>
  </footer>
</template>
