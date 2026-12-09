# Kanika Kanugo — UX/UI Designer Portfolio

Zero-dependency static UX/UI & service design portfolio with interactive case study animations, custom editorial hero, interactive role hub, guestbook, and inline PDF resume viewer.

## Structure

- `index.html` — Main HTML shell, font imports, and top header navigation (including Resume button)
- `styles/tokens.css` — Design tokens (palette, typography, radii, and motion curves)
- `styles/components.css` — Component styles, responsive layouts, and project animations
- `scripts/portfolio-data.js` — Portfolio copy, links, side projects, and case studies (`SealQ`, `Croma`, `Delhi Metro Sarthi`, `SmartAssist`)
- `scripts/pet-and-cursor.js` — Minimal custom cursor interactions
- `scripts/app.js` — Hash router (`#/`, `#/work/:slug`, `#/guestbook`) and interactive UI handlers
- `assets/` — Optimized PNG/JPG visuals and resume PDF (`kanika-resume.pdf`)
- `vercel.json` — Static Vercel config with inline PDF headers

## Deploying on Vercel

1. Push/upload all files in this folder to a GitHub repository.
2. Connect the repository to the **`portfolio-website-design`** project on Vercel (Framework Preset: **Other**, Build Command: blank, Output Directory: `.`).
