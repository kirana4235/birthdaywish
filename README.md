# Midnight Memories — Cinematic Digital Birthday Album

A responsive, editorial digital birthday album built with React, Vite, Tailwind CSS, Framer Motion, CSS keyframe marquees, Lucide icons, and `canvas-confetti`.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalizing the Album

All copy, names, photographs, messages, letter text, and audio settings are centralized in `src/data/`:

- **Name, Hero, Intro, Letter, Surprise & Music:** Edit `src/data/websiteConfig.js`
  - Change `personName` to the birthday person's name.
  - Replace the placeholder paragraphs inside `letter.paragraphs` with your own message.
  - Update `surprise.finalWish` and `surprise.revealImage`.
- **Short Emotional Messages:** Edit `src/data/messages.js`
- **Photographs:** Replace `public/images/photo-01.jpg` through `photo-12.jpg` with your own photographs (WebP or optimized JPEG recommended), and update captions, dates, categories, and aspect ratios in `src/data/photos.js`.
- **Background Music:** Replace `public/audio/birthday-song.wav` (or add an `.mp3` in `public/audio/`) and update `music.src` and `music.trackTitle` in `src/data/websiteConfig.js`. Audio never auto-plays before explicit user interaction.

> Note: The default photographs in `public/images/` are atmospheric editorial placeholder images created for development and do not depict real personal memories.
