<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { ACCEPTED_TYPES, partitionFiles } from '@/utils/image'

const emit = defineEmits<{ select: [files: File[]] }>()

const input = useTemplateRef<HTMLInputElement>('input')
const isDragging = ref(false)
const message = ref('')

/** Keep only usable images and notify the parent. */
function handleFiles(list: FileList | null | undefined): void {
  const { accepted, rejected } = partitionFiles(Array.from(list ?? []))
  const parts: string[] = []

  if (accepted.length) parts.push(`${accepted.length} image(s) added`)
  if (rejected.length) parts.push(`${rejected.length} skipped (JPG, PNG or WebP, max 50 MB)`)

  message.value = parts.join(' · ')
  if (accepted.length) emit('select', accepted)
}

/** Handle files dropped on the zone. */
function onDrop(event: DragEvent): void {
  isDragging.value = false
  handleFiles(event.dataTransfer?.files)
}

/** Handle files picked from the system dialog. */
function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  handleFiles(target.files)
  target.value = ''
}

/** Ignore drag leave events fired while moving over child elements. */
function onDragLeave(event: DragEvent): void {
  const zone = event.currentTarget as HTMLElement
  if (!zone.contains(event.relatedTarget as Node | null)) isDragging.value = false
}

/** Add images pasted from the clipboard. */
function onPaste(event: ClipboardEvent): void {
  if (event.clipboardData?.files.length) handleFiles(event.clipboardData.files)
}

/** Stop the browser from opening files dropped outside the zone. */
function preventFileOpen(event: DragEvent): void {
  if (event.dataTransfer?.types.includes('Files')) event.preventDefault()
}

onMounted(() => {
  window.addEventListener('paste', onPaste)
  window.addEventListener('dragover', preventFileOpen)
  window.addEventListener('drop', preventFileOpen)
})

onUnmounted(() => {
  window.removeEventListener('paste', onPaste)
  window.removeEventListener('dragover', preventFileOpen)
  window.removeEventListener('drop', preventFileOpen)
})
</script>

<template>
  <section
    class="rounded-3xl border-2 border-dashed p-8 text-center shadow-2xl shadow-brand-500/10 backdrop-blur transition sm:p-14"
    :class="
      isDragging
        ? 'scale-[1.01] border-brand-500 bg-brand-500/10'
        : 'border-slate-300 bg-white/70 dark:border-white/15 dark:bg-white/5'
    "
    @dragover.prevent="isDragging = true"
    @dragleave="onDragLeave"
    @drop.prevent="onDrop"
  >
    <div
      class="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-fuchsia-500 text-white shadow-lg shadow-brand-500/30"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-8"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 16V4m0 0L7 9m5-5l5 5M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
      </svg>
    </div>
    <h2 class="mt-5 text-xl font-bold">Drag & drop your images</h2>
    <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
      JPG, PNG or WebP · You can also paste
    </p>
    <button
      type="button"
      class="mt-6 cursor-pointer rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
      @click="input?.click()"
    >
      Browse files
    </button>
    <input
      ref="input"
      type="file"
      multiple
      class="hidden"
      :accept="ACCEPTED_TYPES.join(',')"
      @change="onChange"
    />
    <p role="status" class="mt-4 min-h-5 text-sm font-medium text-brand-600 dark:text-brand-300">
      {{ message }}
    </p>
  </section>
</template>
