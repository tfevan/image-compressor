<script setup lang="ts">
import ImageCompressor from '@/components/compressor/ImageCompressor.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import FeaturesSection from '@/components/sections/FeaturesSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import GuideSection from '@/components/sections/GuideSection.vue'
</script>

<template>
  <div class="relative isolate overflow-hidden">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
    />
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <AppHeader />
    <main id="main" class="mx-auto max-w-5xl px-5">
      <HeroSection />
      <ImageCompressor />
      <FeaturesSection />
      <GuideSection />
    </main>
    <AppFooter />
  </div>
</template>
