import { describe, expect, it } from 'vitest'
import {
  MAX_FILE_BYTES,
  fitWithin,
  formatBytes,
  outputName,
  partitionFiles,
  savedPercent,
} from '@/utils/image'

describe('fitWithin', () => {
  it('scales the longest side down and keeps the ratio', () => {
    expect(fitWithin(4000, 2000, 1000)).toEqual({ width: 1000, height: 500 })
    expect(fitWithin(2000, 4000, 1000)).toEqual({ width: 500, height: 1000 })
  })

  it('never enlarges an image', () => {
    expect(fitWithin(300, 200, 1000)).toEqual({ width: 300, height: 200 })
    expect(fitWithin(300, 200, null)).toEqual({ width: 300, height: 200 })
  })
})

describe('formatting helpers', () => {
  it('formats byte sizes', () => {
    expect(formatBytes(500)).toBe('500 B')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(2 * 1024 * 1024)).toBe('2.00 MB')
  })

  it('calculates savings, including growth and empty input', () => {
    expect(savedPercent(100, 25)).toBe(75)
    expect(savedPercent(100, 150)).toBe(-50)
    expect(savedPercent(0, 10)).toBe(0)
  })

  it('builds the download name from the output type', () => {
    expect(outputName('my.photo.png', 'image/webp')).toBe('my.photo-compressed.webp')
  })
})

describe('partitionFiles', () => {
  it('rejects unsupported and oversized files', () => {
    const good = new File(['a'], 'a.png', { type: 'image/png' })
    const gif = new File(['a'], 'a.gif', { type: 'image/gif' })
    const huge = new File(['a'], 'b.png', { type: 'image/png' })
    Object.defineProperty(huge, 'size', { value: MAX_FILE_BYTES + 1 })

    expect(partitionFiles([good, gif, huge])).toEqual({ accepted: [good], rejected: [gif, huge] })
  })
})
