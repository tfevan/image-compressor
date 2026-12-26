<script setup lang="ts">
import ThemeToggle from './ThemeToggle.vue'
</script>

<template>
  <header class="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
    <a href="/" class="flex items-center gap-3 text-lg font-bold tracking-tight">
      <img src="/favicon.svg" alt="" class="size-9" />
      Image Compressor
    </a>
    <div class="flex items-center gap-3">
      <a
        href="https://github.com/tfevan/image-compressor"
        target="_blank"
        rel="noopener noreferrer"
        class="text-sm font-medium text-slate-600 transition hover:text-brand-500 dark:text-slate-300"
      >
        GitHub
      </a>
      <ThemeToggle />
    </div>
  </header>
</template>
