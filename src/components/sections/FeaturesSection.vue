<script setup lang="ts">
import { FEATURES } from '@/constants/features'
</script>

<template>
  <section aria-label="Features" class="grid gap-5 py-16 sm:grid-cols-3">
    <article
      v-for="feature in FEATURES"
      :key="feature.title"
      class="rounded-2xl border border-slate-200 bg-white/70 p-6 transition hover:-translate-y-1 hover:border-brand-400 hover:shadow-xl hover:shadow-brand-500/10 dark:border-white/10 dark:bg-white/5"
    >
      <div class="mb-4 grid size-11 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
        <svg
          viewBox="0 0 24 24"
          class="size-6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path :d="feature.icon" />
        </svg>
      </div>
      <h2 class="font-bold">{{ feature.title }}</h2>
      <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {{ feature.description }}
      </p>
    </article>
  </section>
</template>
