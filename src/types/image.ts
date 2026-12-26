export type ImageMimeType = 'image/jpeg' | 'image/png' | 'image/webp'

export type OutputFormat = 'original' | ImageMimeType

export interface CompressSettings {
  format: OutputFormat
  /** Encoder quality from 1 to 100, ignored for PNG. */
  quality: number
  /** Longest side in pixels, or null to keep the original size. */
  maxDimension: number | null
}

export interface CompressResult {
  blob: Blob
  width: number
  height: number
}

export interface CompressRequest {
  id: number
  file: File
  settings: CompressSettings
}

export type CompressResponse =
  { id: number; result: CompressResult } | { id: number; error: string }

export interface ImageItem {
  id: number
  file: File
  originalUrl: string
  status: 'queued' | 'processing' | 'done' | 'error'
  /** Bumped on every settings change so stale results are discarded. */
  revision: number
  result?: CompressResult & { url: string }
  error?: string
}
