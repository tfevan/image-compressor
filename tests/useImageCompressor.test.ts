import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, type EffectScope } from 'vue'
import { useImageCompressor } from '@/composables/useImageCompressor'
import { compressImage } from '@/services/compressor'

vi.mock('@/services/compressor', () => ({ compressImage: vi.fn() }))

const file = new File(['original-data'], 'photo.png', { type: 'image/png' })
const result = { blob: new Blob(['tiny']), width: 10, height: 10 }

describe('useImageCompressor', () => {
  let scope: EffectScope

  beforeEach(() => {
    vi.useFakeTimers()
    vi.mocked(compressImage).mockReset().mockResolvedValue(result)
    scope = effectScope()
  })

  afterEach(() => {
    scope.stop()
    vi.useRealTimers()
  })

  /** Create the composable inside a disposable effect scope. */
  function setup(): ReturnType<typeof useImageCompressor> {
    return scope.run(() => useImageCompressor())!
  }

  it('compresses added files and reports totals', async () => {
    const { addFiles, items, totals } = setup()

    addFiles([file])
    await vi.runAllTimersAsync()

    expect(items.value[0]?.status).toBe('done')
    expect(totals.value).toEqual({ original: file.size, compressed: 4, done: 1 })
  })

  it('records an error message when compression fails', async () => {
    vi.mocked(compressImage).mockRejectedValue(new Error('Broken image'))
    const { addFiles, items } = setup()

    addFiles([file])
    await vi.runAllTimersAsync()

    expect(items.value[0]).toMatchObject({ status: 'error', error: 'Broken image' })
  })

  it('recompresses after the settings change', async () => {
    const { addFiles, items, settings } = setup()

    addFiles([file])
    await vi.runAllTimersAsync()
    settings.quality = 40
    await vi.runAllTimersAsync()

    expect(compressImage).toHaveBeenCalledTimes(2)
    expect(items.value[0]?.status).toBe('done')
  })

  it('removes a single item and clears the rest', () => {
    const { addFiles, removeItem, clearAll, items } = setup()

    addFiles([file, file])
    removeItem(items.value[0]!.id)
    expect(items.value).toHaveLength(1)

    clearAll()
    expect(items.value).toHaveLength(0)
  })
})
