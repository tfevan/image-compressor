import type { ImageMimeType } from '@/types/image'

export const ACCEPTED_TYPES: readonly ImageMimeType[] = ['image/jpeg', 'image/png', 'image/webp']

const EXTENSIONS: Record<ImageMimeType, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

/** Check whether a MIME type can be compressed. */
export function isSupportedType(type: string): type is ImageMimeType {
  return (ACCEPTED_TYPES as readonly string[]).includes(type)
}

/** Scale dimensions down so the longest side fits the limit. */
export function fitWithin(
  width: number,
  height: number,
  max: number | null,
): { width: number; height: number } {
  const scale = max ? Math.min(1, max / Math.max(width, height)) : 1

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

/** Format a byte count as a readable size. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

/** Calculate the percentage saved, negative when the file grew. */
export function savedPercent(before: number, after: number): number {
  return before ? Math.round((1 - after / before) * 100) : 0
}

/** Build the download name matching the output format. */
export function outputName(name: string, type: string): string {
  const base = name.replace(/\.[^.]+$/, '')
  const extension = isSupportedType(type) ? EXTENSIONS[type] : 'img'

  return `${base}-compressed.${extension}`
}
