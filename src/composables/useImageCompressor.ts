import { computed, reactive, ref, watch, type ComputedRef, type Ref } from 'vue'
import { compressImage } from '@/services/compressor'
import type { CompressSettings, ImageItem } from '@/types/image'
import { downloadUrl } from '@/utils/download'
import { outputName } from '@/utils/image'

const DEBOUNCE_MS = 300
const DOWNLOAD_GAP_MS = 200

interface Totals {
  original: number
  compressed: number
  done: number
}

interface ImageCompressor {
  items: Ref<ImageItem[]>
  settings: CompressSettings
  totals: ComputedRef<Totals>
  addFiles: (files: File[]) => void
  removeItem: (id: number) => void
  clearAll: () => void
  downloadItem: (item: ImageItem) => void
  downloadAll: () => Promise<void>
}

/** Manage the image queue, settings and downloads. */
export function useImageCompressor(): ImageCompressor {
  const items = ref<ImageItem[]>([])
  const settings = reactive<CompressSettings>({
    format: 'original',
    quality: 75,
    maxDimension: null,
  })
  let nextId = 0
  let isProcessing = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const totals = computed<Totals>(() =>
    items.value.reduce(
      (sum, item) => {
        if (item.status !== 'done' || !item.result) return sum

        return {
          original: sum.original + item.file.size,
          compressed: sum.compressed + item.result.blob.size,
          done: sum.done + 1,
        }
      },
      { original: 0, compressed: 0, done: 0 },
    ),
  )

  /** Release the memory held by a compressed result. */
  function revokeResult(item: ImageItem): void {
    if (item.result) URL.revokeObjectURL(item.result.url)
    item.result = undefined
  }

  /** Release all memory held by an item. */
  function dispose(item: ImageItem): void {
    revokeResult(item)
    URL.revokeObjectURL(item.originalUrl)
  }

  /** Compress queued images one at a time to limit memory use. */
  async function processQueue(): Promise<void> {
    if (isProcessing) return
    isProcessing = true

    let item = items.value.find((entry) => entry.status === 'queued')

    while (item) {
      const { id, revision } = item
      item.status = 'processing'

      try {
        const result = await compressImage(item.file, settings)
        const current = items.value.find((entry) => entry.id === id)

        if (current?.revision === revision) {
          revokeResult(current)
          current.result = { ...result, url: URL.createObjectURL(result.blob) }
          current.status = 'done'
        }
      } catch (error) {
        const current = items.value.find((entry) => entry.id === id)

        if (current?.revision === revision) {
          current.error = error instanceof Error ? error.message : 'Compression failed'
          current.status = 'error'
        }
      }

      item = items.value.find((entry) => entry.status === 'queued')
    }

    isProcessing = false
  }

  /** Add new images to the queue. */
  function addFiles(files: File[]): void {
    items.value.push(
      ...files.map((file): ImageItem => ({
        id: ++nextId,
        file,
        originalUrl: URL.createObjectURL(file),
        status: 'queued',
        revision: 0,
      })),
    )
    void processQueue()
  }

  /** Remove one image from the list. */
  function removeItem(id: number): void {
    const item = items.value.find((entry) => entry.id === id)
    if (!item) return

    dispose(item)
    items.value = items.value.filter((entry) => entry.id !== id)
  }

  /** Remove every image from the list. */
  function clearAll(): void {
    items.value.forEach(dispose)
    items.value = []
  }

  /** Download one compressed image. */
  function downloadItem(item: ImageItem): void {
    if (!item.result) return

    downloadUrl(item.result.url, outputName(item.file.name, item.result.blob.type))
  }

  /** Download all finished images one after another. */
  async function downloadAll(): Promise<void> {
    for (const item of items.value.filter((entry) => entry.status === 'done')) {
      downloadItem(item)
      await new Promise((resolve) => setTimeout(resolve, DOWNLOAD_GAP_MS))
    }
  }

  watch(settings, () => {
    // Mark results stale at once so outdated files cannot be downloaded.
    items.value.forEach((item) => {
      revokeResult(item)
      item.revision++
      item.error = undefined
      item.status = 'processing'
    })

    clearTimeout(timer)
    timer = setTimeout(() => {
      items.value.forEach((item) => (item.status = 'queued'))
      void processQueue()
    }, DEBOUNCE_MS)
  })

  return { items, settings, totals, addFiles, removeItem, clearAll, downloadItem, downloadAll }
}
