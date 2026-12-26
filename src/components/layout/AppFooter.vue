<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="border-t border-slate-200 py-8 text-center text-sm text-slate-600 dark:border-white/10 dark:text-slate-400"
  >
    © {{ year }} Built by
    <a
      href="https://github.com/tfevan"
      target="_blank"
      rel="noopener noreferrer"
      class="font-semibold text-slate-900 hover:text-brand-500 dark:text-white"
    >
      Talha Faisal
    </a>
  </footer>
</template>
