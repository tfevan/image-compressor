import type { Faq } from '@/types/guide'

export const STEPS: readonly string[] = [
  'Drag, drop or paste your JPG, PNG or WebP images.',
  'Choose the quality, output format and maximum size.',
  'Compare the result, then download one image or all of them.',
]

export const FAQS: readonly Faq[] = [
  {
    question: 'Is this image compressor free?',
    answer: 'Yes. It is free to use, with no sign-up and no watermark.',
  },
  {
    question: 'Are my images uploaded to a server?',
    answer: 'No. Compression happens in your browser, so your images stay on your device.',
  },
  {
    question: 'How do I reduce the size of a PNG?',
    answer: 'PNG is lossless, so resize it or convert it to WebP for a much smaller file.',
  },
  {
    question: 'Which format is best for websites?',
    answer: 'WebP is usually a good choice because it keeps files small and supports transparency.',
  },
]
