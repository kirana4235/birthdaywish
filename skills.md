---
name: cinematic-frontend-builder
description: Builds high-polish, animated React + Vite + Tailwind CSS websites and dark-mode editorial interfaces iteratively. Enforces strict design systems, smooth CSS/Framer Motion animations, accessibility, and phase-by-phase verification.
---

# Cinematic Frontend Builder

Follow these rules whenever building or updating React, Vite, Tailwind CSS, and Framer Motion web applications.

## 1. Iterative Workflow (Mandatory)
- **Read first:** Read the entire user specification and inspect any existing project files before writing code. Preserve working code rather than rebuilding from scratch.
- **One phase at a time:** Break work into clear phases (Setup -> Theme/Config -> Core Sections -> Interactive Features -> Polish/Build).
- **Verify after every phase:** After completing a phase, run the dev server or build, check for console/runtime errors, verify mobile and desktop layouts, and fix any issues before moving to the next phase.
- **No shortcuts:** Never replace requested interactive features (envelopes, lightboxes, music players, marquees) with static placeholders or TODO comments.

## 2. Visual & Editorial Quality
- **Design System Discipline:** Lock colors, fonts, spacing, and subtle gradients into Tailwind config / CSS variables first. Avoid generic template layouts or excessive decorative clutter.
- **Dark-Mode & Glassmorphism:** Use deep dark surfaces (`#090909`, `#171717`), warm high-contrast typography (`#F4EFE6`, `#A8A29E`), and restrained metallic/gold accents (`#D6B879`) with generous whitespace.
- **Typography:** Pair expressive serif headings (e.g., Playfair Display) with clean sans-serif body/UI text (e.g., Inter). Ensure legible sizing across 360px mobile to 1440px desktop.

## 3. Motion & Animation Engineering
- **CSS Keyframes for Infinite Loops:** Always use pure CSS `@keyframes` (`transform: translateX(...)`) for continuous horizontal marquees/photo walls—never `setInterval` or React state updates.
  - Lock each row to a fixed height (e.g., `h-48 sm:h-64` with `w-auto`) so natural aspect ratios never create jagged rows.
  - Ensure each track has enough items to exceed wide screens (1440px+) *before* duplicating the sequence for a seamless `translateX(-50%)` loop.
  - Pause smoothly on hover (`@media (hover: hover)`) and keyboard focus.
- **Framer Motion for Entrances & Interactions:** Use Framer Motion for scroll-triggered reveals (`viewport={{ once: true }}`), interactive envelopes, gift boxes, and modal transitions. Do not animate every element simultaneously.
- **Celebration Effects:** Use `canvas-confetti` with theme-matched colors instead of animating dozens of DOM `<div>` elements.
- **Reduced Motion:** Always respect `prefers-reduced-motion: reduce` in both CSS and Framer Motion.

## 4. Layout, Media & Accessibility
- **True Masonry Galleries:** Use CSS multi-column layouts (`columns-2 md:columns-3 lg:columns-4` with `break-inside-avoid`) for mixed aspect ratio photo grids.
- **Lightbox Accessibility:** Support Escape to close, Left/Right arrow keys, touch-friendly controls, and restore focus to the triggering element when closed.
- **Audio Ethics:** Never auto-play audio before an explicit user click (e.g., clicking "Enter Experience"). Handle missing audio files gracefully with a clean UI state instead of throwing errors.
- **Responsive Safety:** Guarantee zero horizontal page overflow (`overflow-x-hidden` where appropriate) at 360px, 390px, 768px, 1024px, and 1440px.

## 5. Clean Data & Asset Architecture
- Keep all text, names, messages, letters, and photo arrays in centralized config files under `src/data/`.
- Store user-replaceable media in `public/images/` and `public/audio/` so files can be swapped without changing imports.
- During development, use clean curated placeholder URLs (never invent personal memories or claim placeholders are real photos).