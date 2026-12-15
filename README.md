# Portfolio

A modern, minimalist developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Motion.

## Features

- **Animated Video Banner:** Full-width landscape video hero banner with mute/unmute toggle, reduced-motion fallback, and fast-start streaming.
- **3D Tilt Avatar:** Interactive perspective tilt on mouse movement with spring physics and dynamic glare.
- **Command Palette (`Cmd + K` / `Ctrl + K`):** Spotlight modal for quick navigation, project shortcuts, theme toggling, and actions.
- **Projects Showcase:** Responsive project cards with ambient gradient meshes, dot matrix patterns, browser mockups, and dedicated `/projects/[slug]` detail pages.
- **Live Status & Chess Stats:** Real-time availability badge and live Chess.com ratings popover.
- **Seasonal Effects:** Automatic snowfall, festive string lights, and avatar Santa hat during the holiday window (Dec 1 – Jan 1).
- **Dynamic Theming:** Dark and light mode support with keyboard shortcut (`Ctrl + D` / `Cmd + D`).
- **Easter Egg:** Secret Konami Code arcade overlay (`↑ ↑ ↓ ↓ ← → ← → B A`).
- **Typography:** Configured with Plus Jakarta Sans, JetBrains Mono, and Instrument Serif.

## Configuration

Site metadata, navigation, projects, and contact details are centralized in:

- `config/site.ts` — Profile info, bio, availability status, socials, quote, SEO, and OpenGraph settings.
- `lib/data/project.tsx` — Featured project entries, tech stacks, screenshots, and links.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Cmd + K` / `Ctrl + K` | Open Command Palette |
| `Ctrl + D` / `Cmd + D` | Toggle Dark / Light Theme |
| `ESC` | Close Modals & Popovers |
| `↑ ↑ ↓ ↓ ← → ← → B A` | Trigger Konami Code Easter Egg |

## Tech Stack

- **Framework:** Next.js (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS, PostCSS
- **Animation:** Motion
- **Icons:** Lucide React, React Icons
- **Typography:** Next.js Font (Plus Jakarta Sans, JetBrains Mono)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Acknowledgments

Inspired by developer portfolios across the web.
