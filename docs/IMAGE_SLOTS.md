# Image Slots & Media Replacement Guide

Every placeholder image in `/public/images/placeholders/` uses a lightweight brand-colour SVG so real site photography can be dropped in without changing component logic.

## Placeholder Slots

| Slot Name | Current File | Recommended Desktop | Recommended Mobile | Target Size | Where It Appears |
|---|---|---|---|---|---|
| `division-civil` | `/public/images/placeholders/division-civil.svg` | `1200x800` (3:2) | `800x600` (4:3) | `< 150 KB` WebP | Homepage `DivisionTiles` — Civil Engineering & Roads |
| `division-equipment` | `/public/images/placeholders/division-equipment.svg` | `1200x800` (3:2) | `800x600` (4:3) | `< 150 KB` WebP | Homepage `DivisionTiles` — Heavy Equipment Supplies |
| `division-supplies` | `/public/images/placeholders/division-supplies.svg` | `1200x800` (3:2) | `800x600` (4:3) | `< 150 KB` WebP | Homepage `DivisionTiles` — Corporate Supplies & PPE |
| `division-green-energy` | `/public/images/placeholders/division-green-energy.svg` | `1600x640` (5:2 wide) | `800x600` (4:3) | `< 150 KB` WebP | Homepage `DivisionTiles` — Green Energy & Solar wide tile |
| `heritage-side` | `/public/resources/equipment.webp` | `900x1200` (3:4) | `600x800` (3:4) | `< 150 KB` WebP | Homepage Heritage (`MediaFrame 3:4`) |
| `logistics-side` | `/public/resources/civileng2.webp` | `900x1200` (3:4) | `600x800` (3:4) | `< 150 KB` WebP | Homepage Logistics (`MediaFrame 3:4`) |
| `leader-avatars` | `/public/resources/clive_muyunda.webp`, `cydney_bwalya.webp` | `400x400` (1:1) | `240x240` (1:1) | `< 80 KB` WebP | `/about` Leadership (`MediaFrame 1:1`) |

## Green Energy Images Recommended for Replacement

The following files in `/public/resources/green-energy/` are illustrated, neon-styled, or stock-AI visuals that clash with Maktub's real industrial photography. They remain in place for now with `--media-grade-filter` applied via `<MediaFrame>`, and should be replaced with real site/installation photography:

| File | Page(s) | Current Size | Recommendation |
|---|---|---|---|
| `eco-light-bulb.webp` / `eco light bulb.webp` | `/green-energy` | `268.9 KB` | Replace with real solar/electrical installation photo (`4:3`) |
| `africalightbulb.webp` | `/green-energy` | — | Replace with real commercial solar array photo (`4:3`) |
| `solar-graphic.webp` / `solar grahic.webp` | `/green-energy` | — | Replace with real rooftop/ground-mount PV photo (`4:3`) |
| `savetheworld.webp` / `lets-save-the-world.webp` | `/green-energy` | `197.0 KB` | Replace with real BESS / microgrid site photo (`4:3`) |
| `green-energy-message.webp` / `top-view-paper-with-green-energy-message.webp` | `/`, `/green-energy` | `854.7 KB` | Replace with real industrial solar EPC photo (`16:9`, `< 150 KB`) |
| `world_future_council.jpg` | `/green-energy` | `1,724.7 KB` | Compress to WebP (`< 150 KB`) or replace with real site photo |

## Existing Hero Media (Compression Targets)

The hero poster `/images/hero/hero1.webp` (`233.1 KB`) is the LCP element on mobile. Hero videos only load on desktop viewports (`>= 1024px`) without `prefers-reduced-motion` or `Save-Data`.

| File | Current Size | Recommended Target | Notes |
|---|---|---|---|
| `/public/resources/hero1.mp4` | `7,898.1 KB` (~7.7 MB) | `<= 2.5 MB` (720p H.264/WebM, no audio) | Exceeds ~3 MB target; re-encode before final release |
| `/public/resources/hero2.mp4` | `5,063.2 KB` (~4.9 MB) | `<= 2.5 MB` (720p H.264/WebM, no audio) | Exceeds ~3 MB target; re-encode before final release |
| `/public/resources/hero3.mp4` | `13,850.9 KB` (~13.5 MB) | `<= 2.5 MB` (720p H.264/WebM, no audio) | Exceeds ~3 MB target; re-encode before final release |
