# Image Optimization Studio

A frontend-only image compression and resizing tool. Everything happens in
the browser — nothing is ever uploaded to a server.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- [Pica](https://github.com/nodeca/pica) for high-quality Lanczos-filter
  image resizing, paired with the Canvas API for encoding/compression

## Features

- Drag-and-drop or click-to-browse upload (JPEG, PNG, WebP, GIF, BMP)
- Side-by-side before/after comparison with a draggable loupe-style divider
- Live quality slider (JPEG/WebP lossy encoding)
- Resize controls with a width/height aspect-ratio lock and quick presets
- Output format selection: JPEG, PNG, WebP
- Real-time compression statistics: size delta, dimensions, bytes saved,
  processing time
- One-click download of the optimized file, and a reset button to start over

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # to preview the production build locally
```

The production build is a fully static site (`dist/`) — it can be hosted
on any static host (Netlify, Vercel, GitHub Pages, S3, etc.) with no backend.

## How it works

1. The chosen file is decoded into an `HTMLImageElement`.
2. On any change (quality, resize, format), the image is drawn to an
   off-screen `<canvas>`.
3. If the target dimensions differ from the source, Pica resizes the
   canvas using a higher-quality filter than the browser's native
   `drawImage` scaling.
4. `canvas.toBlob()` encodes the result at the chosen format and quality.
5. The resulting blob is compared against the original file size to produce
   the live statistics, and can be downloaded directly.

Processing is debounced (~180ms) so dragging the quality or resize inputs
stays smooth instead of re-encoding on every intermediate value.
