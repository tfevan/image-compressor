<script setup lang="ts">
import { computed, ref } from 'vue'
import DropZone from '@/components/upload/DropZone.vue'
import { useImageCompressor } from '@/composables/useImageCompressor'
import { formatBytes, savedPercent } from '@/utils/image'
import CompareModal from './CompareModal.vue'
import ImageCard from './ImageCard.vue'
import SettingsPanel from './SettingsPanel.vue'

const { items, settings, totals, addFiles, removeItem, clearAll, downloadItem, downloadAll } =
  useImageCompressor()

const compareId = ref<number | null>(null)
const summary = computed(() => {
  const saved = savedPercent(totals.value.original, totals.value.compressed)

  return saved < 0 ? `${-saved}% larger` : `${saved}% saved`
})
const compared = computed(() => items.value.find((item) => item.id === compareId.value))
</script>

<template>
  <div class="space-y-5">
    <DropZone @select="addFiles" />

    <template v-if="items.length">
      <SettingsPanel v-model="settings" />

      <div class="flex flex-wrap items-center justify-between gap-3">
        <p role="status" class="text-sm font-semibold">
          {{ totals.done }}/{{ items.length }} ready
          <span v-if="totals.done" class="text-slate-500 dark:text-slate-400">
            · {{ formatBytes(totals.original) }} → {{ formatBytes(totals.compressed) }} ({{
              summary
            }})
          </span>
        </p>
        <div class="flex gap-2">
          <button
            type="button"
            class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold hover:text-rose-500"
            @click="clearAll"
          >
            Clear all
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="!totals.done"
            @click="downloadAll"
          >
            Download all
          </button>
        </div>
      </div>

      <TransitionGroup tag="ul" name="list" class="space-y-3">
        <ImageCard
          v-for="item in items"
          :key="item.id"
          :item="item"
          @compare="compareId = item.id"
          @download="downloadItem(item)"
          @remove="removeItem(item.id)"
        />
      </TransitionGroup>
    </template>

    <CompareModal
      v-if="compared?.result"
      :name="compared.file.name"
      :before-url="compared.originalUrl"
      :after-url="compared.result.url"
      @close="compareId = null"
    />
  </div>
</template>
