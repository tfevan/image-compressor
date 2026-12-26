import type { Feature } from '@/types/feature'

export const FEATURES: readonly Feature[] = [
  {
    title: 'Private by design',
    description: 'Your images never leave your device. Everything runs in the browser.',
    icon: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4',
  },
  {
    title: 'Lightning fast',
    description: 'No upload queue and no waiting on a server. Compression starts instantly.',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  },
  {
    title: 'Full control',
    description: 'Tune quality, resize dimensions and convert between JPG, PNG and WebP.',
    icon: 'M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M6 14v6',
  },
]
