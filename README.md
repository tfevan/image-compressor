# Image Compressor

[![CI & Deploy](https://github.com/tfevan/image-compressor/actions/workflows/deploy.yml/badge.svg)](https://github.com/tfevan/image-compressor/actions/workflows/deploy.yml)

Fast, private image compression that runs entirely in your browser.

**[Live demo](https://image-compressor.talhaf.com)**

![Image Compressor screenshot](public/og-image.png)

## Features

- Compress, resize and convert JPG, PNG and WebP
- Drag and drop, file picker or paste from the clipboard
- Before/after comparison slider
- Single and bulk download
- Dark and light themes, responsive and keyboard friendly
- No server: images never leave your device

## Tech stack

Vue 3 (`<script setup>`), TypeScript, Tailwind CSS 4, Vite, Vitest and GitHub Actions.

## How it works

- Encoding runs in a **Web Worker** with `OffscreenCanvas`, so the UI stays responsive.
- Images are processed **one at a time** to keep memory use predictable.
- Each item carries a **revision number**, so results from outdated settings are discarded.
- A file is never replaced by a larger one when its format and dimensions are unchanged.

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `npm run dev`    | Start the development server |
| `npm test`       | Run unit tests               |
| `npm run lint`   | Lint the project             |
| `npm run format` | Format the code              |
| `npm run build`  | Type-check and build         |

## Project structure

```
src/
├── components/   UI components
├── composables/  Reactive state and logic
├── services/     Worker communication
├── workers/      Image encoding
├── utils/        Pure helpers
└── types/        Shared types
tests/            Unit tests
```

## Limitations

- PNG is lossless, so the quality setting does not apply to it.
- Files are limited to 50 MB each.
- Re-encoding removes EXIF metadata; a file kept as-is retains it.
- Requires a browser with `OffscreenCanvas` support. Tested in Chromium.

## License

[MIT](LICENSE)
