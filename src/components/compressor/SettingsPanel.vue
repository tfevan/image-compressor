<script setup lang="ts">
import { computed } from 'vue'
import type { CompressSettings, OutputFormat } from '@/types/image'

const FORMATS: readonly { value: OutputFormat; label: string }[] = [
  { value: 'original', label: 'Keep original' },
  { value: 'image/jpeg', label: 'JPG' },
  { value: 'image/webp', label: 'WebP' },
  { value: 'image/png', label: 'PNG' },
]

const SIZES: readonly { value: number | null; label: string }[] = [
  { value: null, label: 'Original size' },
  { value: 3840, label: 'Max 3840 px' },
  { value: 1920, label: 'Max 1920 px' },
  { value: 1280, label: 'Max 1280 px' },
  { value: 800, label: 'Max 800 px' },
]

const settings = defineModel<CompressSettings>({ required: true })

const isPngOutput = computed(() => settings.value.format === 'image/png')

const fieldClass =
  'mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-brand-500 dark:border-white/10 dark:bg-slate-900'

/** Update a single compression setting. */
function update<K extends keyof CompressSettings>(key: K, value: CompressSettings[K]): void {
  settings.value[key] = value
}
</script>

<template>
  <div
    class="grid gap-5 rounded-2xl border border-slate-200 bg-white/70 p-5 sm:grid-cols-3 dark:border-white/10 dark:bg-white/5"
  >
    <label class="text-sm font-semibold">
      Format
      <select
        :class="fieldClass"
        :value="settings.format"
        @change="update('format', ($event.target as HTMLSelectElement).value as OutputFormat)"
      >
        <option v-for="format in FORMATS" :key="format.value" :value="format.value">
          {{ format.label }}
        </option>
      </select>
    </label>

    <label class="text-sm font-semibold">
      Resize
      <select
        :class="fieldClass"
        :value="settings.maxDimension ?? ''"
        @change="update('maxDimension', Number(($event.target as HTMLSelectElement).value) || null)"
      >
        <option v-for="size in SIZES" :key="size.label" :value="size.value ?? ''">
          {{ size.label }}
        </option>
      </select>
    </label>

    <label class="text-sm font-semibold">
      <span class="flex justify-between">
        Quality <span class="text-brand-500">{{ isPngOutput ? '—' : `${settings.quality}%` }}</span>
      </span>
      <input
        type="range"
        min="1"
        max="100"
        class="mt-4 w-full cursor-pointer accent-brand-500 disabled:cursor-not-allowed disabled:opacity-40"
        :value="settings.quality"
        :disabled="isPngOutput"
        @input="update('quality', Number(($event.target as HTMLInputElement).value))"
      />
      <span class="block text-xs font-normal text-slate-500">
        PNG is lossless: resize it or convert to WebP.
      </span>
    </label>
  </div>
</template>
