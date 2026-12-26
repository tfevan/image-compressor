<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'

defineProps<{ name: string; beforeUrl: string; afterUrl: string }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const position = ref(50)

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    class="m-auto w-[min(56rem,92vw)] rounded-2xl bg-white p-4 text-slate-900 backdrop:bg-slate-950/80 dark:bg-slate-900 dark:text-slate-100"
    @close="emit('close')"
    @click.self="dialog?.close()"
  >
    <div class="mb-3 flex items-center justify-between gap-4">
      <h2 class="truncate text-sm font-semibold">{{ name }}</h2>
      <button
        type="button"
        class="cursor-pointer rounded-lg px-3 py-1 text-sm font-semibold hover:text-brand-500"
        @click="dialog?.close()"
      >
        Close
      </button>
    </div>

    <div
      class="relative mx-auto w-fit select-none has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-brand-500"
    >
      <img :src="afterUrl" alt="Compressed image" class="block max-h-[70vh] max-w-full" />
      <img
        :src="beforeUrl"
        alt="Original image"
        class="absolute inset-0 size-full"
        :style="{ clipPath: `inset(0 ${100 - position}% 0 0)` }"
      />
      <div
        class="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
        :style="{ left: `${position}%` }"
      />
      <input
        v-model.number="position"
        type="range"
        min="0"
        max="100"
        aria-label="Comparison position"
        class="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>

    <p class="mt-3 flex justify-between text-xs font-semibold text-slate-500">
      <span>← Original</span>
      <span>Compressed →</span>
    </p>
  </dialog>
</template>
