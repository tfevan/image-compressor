<script setup lang="ts">
import { FAQS, STEPS } from '@/constants/guide'
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-14 pb-16">
    <section aria-labelledby="how-to">
      <h2 id="how-to" class="text-2xl font-bold tracking-tight">How to compress an image online</h2>
      <ol class="mt-5 list-decimal space-y-2 pl-5 text-slate-600 dark:text-slate-400">
        <li v-for="step in STEPS" :key="step">{{ step }}</li>
      </ol>
    </section>

    <section aria-labelledby="faq">
      <h2 id="faq" class="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
      <div class="mt-5 space-y-3">
        <details
          v-for="faq in FAQS"
          :key="faq.question"
          class="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <summary class="font-semibold">{{ faq.question }}</summary>
          <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{{ faq.answer }}</p>
        </details>
      </div>
    </section>
  </div>
</template>
