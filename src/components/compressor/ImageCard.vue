<script setup lang="ts">
import { computed } from 'vue'
import type { ImageItem } from '@/types/image'
import { formatBytes, savedPercent } from '@/utils/image'

const props = defineProps<{ item: ImageItem }>()
defineEmits<{ compare: []; download: []; remove: [] }>()

const saved = computed(() =>
  props.item.result ? savedPercent(props.item.file.size, props.item.result.blob.size) : 0,
)

const buttonClass =
  'cursor-pointer rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold transition hover:border-brand-400 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10'
</script>

<template>
  <li
    class="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5"
  >
    <img :src="item.originalUrl" alt="" class="size-16 rounded-xl object-cover" />

    <div class="min-w-0 flex-1 basis-40">
      <p class="truncate text-sm font-semibold" :title="item.file.name">{{ item.file.name }}</p>
      <p v-if="item.status === 'error'" role="alert" class="text-xs text-rose-500">
        {{ item.error }}
      </p>
      <p v-else-if="item.result" class="text-xs text-slate-500 dark:text-slate-400">
        {{ formatBytes(item.file.size) }} → {{ formatBytes(item.result.blob.size) }} ·
        {{ item.result.width }}×{{ item.result.height }}
      </p>
      <p v-else class="animate-pulse text-xs text-brand-500">Compressing…</p>
    </div>

    <span
      v-if="item.result"
      class="rounded-full px-3 py-1 text-xs font-bold"
      :class="
        saved > 0
          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
      "
    >
      {{ saved > 0 ? `-${saved}%` : saved < 0 ? `+${-saved}%` : 'Optimized' }}
    </span>

    <div class="flex gap-2">
      <button type="button" :class="buttonClass" :disabled="!item.result" @click="$emit('compare')">
        Compare
      </button>
      <button
        type="button"
        :class="buttonClass"
        :disabled="!item.result"
        @click="$emit('download')"
      >
        Download
      </button>
      <button
        type="button"
        :class="buttonClass"
        :aria-label="`Remove ${item.file.name}`"
        @click="$emit('remove')"
      >
        ✕
      </button>
    </div>
  </li>
</template>
