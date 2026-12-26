import type {
  CompressRequest,
  CompressResponse,
  CompressResult,
  CompressSettings,
} from '@/types/image'

interface Pending {
  resolve: (result: CompressResult) => void
  reject: (error: Error) => void
}

const pending = new Map<number, Pending>()
let worker: Worker | null = null
let nextId = 0

/** Create the compression worker and wire up its responses. */
function createWorker(): Worker {
  const instance = new Worker(new URL('../workers/compress.worker.ts', import.meta.url), {
    type: 'module',
  })

  instance.onmessage = ({ data }: MessageEvent<CompressResponse>): void => {
    const job = pending.get(data.id)
    pending.delete(data.id)

    if ('error' in data) job?.reject(new Error(data.error))
    else job?.resolve(data.result)
  }

  instance.onerror = (): void => {
    pending.forEach((job) => job.reject(new Error('The compression worker crashed')))
    pending.clear()
    instance.terminate()
    worker = null
  }

  return instance
}

/** Compress an image in the background worker. */
export function compressImage(file: File, settings: CompressSettings): Promise<CompressResult> {
  worker ??= createWorker()
  const request: CompressRequest = { id: ++nextId, file, settings: { ...settings } }

  return new Promise((resolve, reject) => {
    pending.set(request.id, { resolve, reject })
    worker?.postMessage(request)
  })
}
