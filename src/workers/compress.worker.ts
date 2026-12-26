import type {
  CompressRequest,
  CompressResponse,
  CompressResult,
  CompressSettings,
} from '@/types/image'
import { fitWithin } from '@/utils/image'

/** Decode, resize and re-encode a single image off the main thread. */
async function compress(file: File, settings: CompressSettings): Promise<CompressResult> {
  const bitmap = await createImageBitmap(file)

  try {
    const { width, height } = fitWithin(bitmap.width, bitmap.height, settings.maxDimension)
    const type = settings.format === 'original' ? file.type : settings.format
    const canvas = new OffscreenCanvas(width, height)
    const context = canvas.getContext('2d')

    if (!context) throw new Error('Canvas is not available in this browser')

    // JPEG has no alpha channel, so transparent pixels would turn black.
    if (type === 'image/jpeg') {
      context.fillStyle = '#fff'
      context.fillRect(0, 0, width, height)
    }

    context.imageSmoothingQuality = 'high'
    context.drawImage(bitmap, 0, 0, width, height)

    const blob = await canvas.convertToBlob({ type, quality: settings.quality / 100 })

    if (blob.type !== type) throw new Error('This browser cannot export the selected format')

    // Never hand back a bigger file when nothing else about it changed.
    const unchanged = type === file.type && width === bitmap.width && height === bitmap.height

    return { blob: unchanged && blob.size >= file.size ? file : blob, width, height }
  } finally {
    bitmap.close()
  }
}

self.onmessage = async ({ data }: MessageEvent<CompressRequest>): Promise<void> => {
  let response: CompressResponse

  try {
    response = { id: data.id, result: await compress(data.file, data.settings) }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Compression failed'
    response = { id: data.id, error: message }
  }

  self.postMessage(response)
}
