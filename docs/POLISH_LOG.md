# Maktub Engineering Site Polish Log

Tracking log for the phased polish of the **Maktub Engineering & General Supply Limited** website (`Next.js 16.3.1`, App Router, Turbopack).  
Goal: build procurement-grade credibility for government, NGO, corporate, and institutional clients, improve mobile performance (target 90+ Lighthouse Performance on 4G), and streamline tender/RFQ enquiries.

---

## Status Board

| Phase | Title | Status | Branch | Date | Notes |
|---|---|---|---|---|---|
| 0 | Baseline, audit and log setup | Done | `polish/phase-0` | 2026-12-15 | Baseline audit complete; no source files modified |
| 1 | Foundations (tokens, type, nav, facts, sticky quote bar shell) | Done | `master` (local) | 2026-12-15 | `lib/siteFacts.js`, tokens, `Section`, `Button`, `StickyQuoteBar` |
| 2 | Campaign hero and division tiles with images | Done | `master` (local) | 2026-12-15 | `/` Perf 72 → 96, LCP 10.6s → 2.8s, TBT 200ms → 10ms |
| 3 | Service-category grid with popups | Done | `master` (local) | 2026-12-15 | `ServiceCategoryGrid` + native `<dialog>`, hero `100svh` & logo contrast fix |
| 4 | "Request a Quote" builder | Done | `master` (local) | 2026-12-15 | Balanced layout + `SectionBackdrop` + lazy 6-step `QuoteBuilder` |
| 5 | Animated counters, coverage map and Credentials downloads | Done | `master` (local) | 2026-12-15 | `Counter`, 10-province `CoverageMap`, `DownloadsStrip` & tender checklist |
| 6 | Remaining pages, selected projects and consistency | Done | `master` (local) | 2026-12-15 | `SelectedProjects` placeholders on `/` and `/about` |
| 7 | QA, performance and release | Done | `master` (local) | 2026-12-15 | Non-blocking icons, lazy Green Energy hub, 6-route Lighthouse QA |

---

## Decisions

- **2026-12-15 (Direction):** `frontend-design` and `landing-page-design` guidelines will override the phased prompt plan where they recommend bolder typography, cleaner visual hierarchy, or stronger conversion layout.
- **2026-12-15 (Phase 0):** Baseline Lighthouse audits run against `next start -p 3100` production build in mobile emulation (`--form-factor=mobile`).
- **2026-12-15 (Phase 1):** Placed single source of truth in `lib/siteFacts.js` (`.js` to match codebase). Used `useSyncExternalStore` in `StickyQuoteBar` for SSR-safe `sessionStorage` dismissal. Confirmed: 2 branches (Lusaka HQ + Muchinga), dynamic years from `2020-01-10` (`6+`), `8+` accreditations, sole primary email `info@maktubengineering.com`, primary phone/WhatsApp `+260978294747`.

---

## Facts to Confirm

Flagged from the codebase audit — **do not alter until confirmed**:

1. **Branch & warehouse count:**
   - `app/page.js` (`StatsBar`) hard-codes `2 Provincial Branches`.
   - `app/page.js` ("Beyond Construction") states: *"With warehouses and supply networks spanning Lusaka, the Copperbelt, and Muchinga Province..."*
   - `app/contact/page.js`, `app/about/page.js`, and `components/Footer.js` list **2 physical offices**:
     - **Lusaka HQ:** Woodgate House ZSIC, Floor 6, Room 1, Next to Stanbic, Cairo Road, Lusaka.
     - **Muchinga Branch:** Chalabesa Kanchibiya Area, Muchinga District, Muchinga Province.
   - **Action needed:** Confirm whether Copperbelt is a warehouse/supply hub or a branch, and whether the stat should remain `2` (branches) or be updated.
2. **Years in business:**
   - `app/page.js` (`StatsBar`) hard-codes `5+ Years in Business`.
   - `app/about/page.js` and `app/credentials/page.js` state incorporation date **10 January 2020** (PACRA Reg No. `120200000224`), which is **6+ years** as of December 2026 (nearly 7 years).
   - **Action needed:** Confirm computing this dynamically from `2020-01-10` in `data/siteFacts.ts`.
3. **Accreditations count:**
   - `app/page.js` (`StatsBar`) hard-codes `8+ Accreditations & Licenses`.
   - `app/credentials/page.js` lists **8** statutory/regulatory entries (PACRA, ZRA, EIZ, NCC, ZPPA/CEEC, Ministry of Defence, Workers' Compensation, NAPSA), with **8** PDF files + `MAKTUBPROFILE.pdf` in `public/resources/pdf/`.
4. **Contact email & WhatsApp:**
   - `app/contact/page.js` and `app/about/page.js` list both `info@maktubengineering.com` and `muyundaclive8@gmail.com`.
   - Primary phone/WhatsApp across `app/layout.js`, `app/page.js`, `app/contact/page.js` is `+260978294747` (secondary line `+260966363525`). Confirm these are final.

---

## Known Issues / Follow-ups

- **Render-blocking external icon stylesheet:** `app/layout.js` loads `@tabler/icons-webfont@latest/tabler-icons.min.css` from `cdn.jsdelivr.net` in `<head>`, hurting mobile FCP/LCP across all 6 routes.
- **Global canvas animation (`InteractiveMesh`):** `components/InteractiveMesh.js` (25.8 KB) is mounted in `app/layout.js` and runs a continuous `requestAnimationFrame` loop (particle nodes, pulses, shockwaves, orbs, galaxy particles) on every route, contributing to mobile TBT.
- **Hero media weight & `<img>` LCP:** `components/HeroSection.js` uses a raw `<img>` tag (flagged by ESLint `@next/next/no-img-element`) and references 3 hero videos totaling **26.8 MB** (`hero1.mp4` 7.9 MB, `hero2.mp4` 5.1 MB, `hero3.mp4` 13.9 MB).
- **Misplaced `priority` image:** `app/page.js` sets `priority` on the below-the-fold Green Energy banner image (`top-view-paper-with-green-energy-message.webp`, 854.7 KB).
- **Duplicate asset folders:** Both `/resources` and `/public/resources`, and `/images` and `/public/images`, exist in the repo (legacy static files alongside `public/`).
- **Heavy `/green-energy` bundle & unoptimized images:** `framer-motion` is loaded across 7 components on `/green-energy`, alongside large assets (`world_future_council.jpg` 1.7 MB, `bess.png` 787.2 KB, `top-view-paper-with-green-energy-message.webp` 854.7 KB), resulting in mobile Perf `42` and TBT `2,730 ms`.
- **No `prefers-reduced-motion` / `Save-Data` guard** on `HeroSection` video preloading or `InteractiveMesh` canvas loop.
- **Uncommitted `.next/` dev artifacts** tracked in git (`git status` shows modified `.next/dev/*` files).

---

## Baseline (Phase 0 Audit — 2026-12-15)

### 1. Routes & Main Components

| Route | Type | Main Components |
|---|---|---|
| `/` | Static (`app/page.js`) | `Navbar`, `InteractiveMesh`, `HeroSection`, `StatsBar`, `ServicesCarousel`, `Footer` |
| `/about` | Static (`app/about/page.js`) | `Navbar`, `InteractiveMesh`, inline timeline & leadership sections, `Footer` |
| `/services` | Static (`app/services/page.js`) | `Navbar`, `InteractiveMesh`, `CategoryCardCarousel`, `Footer` |
| `/green-energy` | Static (`app/green-energy/page.js`) | `Navbar`, `InteractiveMesh`, `GreenHero`, `GreenCollections`, `GreenAbout`, `GreenProducts`, `GreenShowcaseBanner`, `GreenBenefits`, `GreenEnergyClientHub`, `GreenNewsletter`, `Footer` |
| `/green-energy/[slug]` | SSG, 20 paths (`app/green-energy/[slug]/page.js`) | `Navbar`, `InteractiveMesh`, `GreenEnergyAssessmentForm`, `Footer` |
| `/credentials` | Static (`app/credentials/page.js`) | `Navbar`, `InteractiveMesh`, inline `CREDENTIALS` grid, `Footer` |
| `/contact` | Static (`app/contact/page.js`) | `Navbar`, `InteractiveMesh`, `ContactForm`, `Footer` |

### 2. Animation / 3D / Graphics Libraries

- **`framer-motion` (`^14.4.0`):** Loaded **only** on `/green-energy` via `components/green/*` (`GreenHero`, `GreenCollections`, `GreenAbout`, `GreenProducts`, `GreenShowcaseBanner`, `GreenBenefits`, `GreenNewsletter`).
- **Custom HTML5 2D Canvas (`components/InteractiveMesh.js`):** Loaded **globally** on every route via `app/layout.js`.
- **CSS Scroll Reveal (`components/ScrollReveal.js`):** Loaded **globally** via `app/layout.js`.
- **No 3D/WebGL libraries** (no Three.js, R3F, GSAP, or Lottie installed).

### 3. Mobile Lighthouse Baseline (Production Build, Throttled Mobile)

| Route | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 72 | 100 | 100 | 100 | 10.6 s | 0 | 200 ms |
| `/about` | 69 | 98 | 100 | 100 | 7.7 s | 0 | 290 ms |
| `/services` | 68 | 98 | 100 | 100 | 7.3 s | 0 | 330 ms |
| `/green-energy` | 42 | 97 | 100 | 100 | 7.9 s | 0 | 2,730 ms |
| `/credentials` | 53 | 100 | 100 | 100 | 7.7 s | 0 | 950 ms |
| `/contact` | 73 | 97 | 100 | 100 | 7.7 s | 0 | 180 ms |

### 4. Largest Media, PDFs & JS Chunks

**Largest Videos (`public/resources/`):**
- `public/resources/hero3.mp4` — **13,850.9 KB** (~13.5 MB)
- `public/resources/hero1.mp4` — **7,898.1 KB** (~7.7 MB)
- `public/resources/hero2.mp4` — **5,063.2 KB** (~4.9 MB)

**Largest Images (`public/`):**
- `public/resources/green-energy/world_future_council.jpg` — **1,724.7 KB**
- `public/resources/green-energy/green-energy-message.webp` — **854.7 KB**
- `public/resources/green-energy/top-view-paper-with-green-energy-message.webp` — **854.7 KB**
- `public/resources/green-energy/bess.png` — **787.2 KB**
- `public/resources/green-energy/man-working-environment-project.webp` — **613.7 KB**
- `public/resources/green-energy/agrosolari-2.webp` — **472.1 KB**
- `public/resources/green-energy/windmills-field.webp` — **454.7 KB**
- `public/resources/construction2.webp` — **309.3 KB**
- `public/resources/ppe.webp` — **296.3 KB**
- `public/images/hero/hero1.webp` — **233.1 KB**

**Credential PDFs & Company Profile (`public/resources/pdf/`):**
- `public/resources/pdf/zppa-cert.pdf` — **2,576.6 KB** (ZPPA Supplier Registration)
- `public/resources/pdf/MAKTUBPROFILE.pdf` — **2,178.3 KB** (Company Profile)
- `public/resources/pdf/zracert.pdf` — **1,583.3 KB** (ZRA Tax Clearance)
- `public/resources/pdf/EIZ2026.pdf` — **851.4 KB** (EIZ Practicing License 2026)
- `public/resources/pdf/ncc-cat6-catr-cert.pdf` — **821.6 KB** (NCC Cat 6 / Cat R)
- `public/resources/pdf/WorkersCompensation2026.pdf` — **566.3 KB** (Workers' Compensation 2026)
- `public/resources/pdf/MinOfDef-cert.pdf` — **396.2 KB** (Ministry of Defence Vendor Clearance)
- `public/resources/pdf/ncc-cat3-cert.pdf` — **315.1 KB** (NCC Cat 3)
- `public/resources/pdf/ncc-cert.pdf` — **315.1 KB** (NCC Grade 5)
*(Note: NAPSA is listed on `/credentials` without a PDF file in the repo.)*

**Largest Built JS & CSS Chunks (`.next/static/chunks/`):**
- `227kwhsrjlnp4.js` — **223.6 KB**
- `33lespt1pei34.js` — **206.2 KB**
- `2hbx0u5pc3csk.js` — **156.3 KB**
- `3dt1zm2j5oxad.css` — **143.5 KB**
- `0cz1d0mv5g_q7.js` — **110.0 KB**
- `1at-1hvnhzsp7.js` — **46.5 KB**
- `07r8n0u7p65gn.css` — **46.0 KB**
- `0c_29grawy-pm.js` — **45.2 KB**

### 5. Proposed Fix List (Ordered by Impact)

1. **Eliminate render-blocking Tabler CDN CSS & optimize LCP hero image:** Replace external `@tabler/icons-webfont` stylesheet with inline SVGs (or local subset), convert `HeroSection` `<img>` to `next/image` with `priority`, and remove `priority` from the below-the-fold Green Energy banner image on `/`.
2. **Gate hero videos & `InteractiveMesh` on mobile / reduced-motion / `Save-Data`:** Prevent loading `hero1–3.mp4` (26.8 MB total) on viewports `< 1024px` or `saveData`, and disable/throttle `InteractiveMesh` on mobile to cut TBT and LCP.
3. **Code-split / trim `/green-energy` heavy client JS & images:** Replace/compress oversized `.jpg`/`.png` assets (`world_future_council.jpg` 1.7 MB, `bess.png` 787 KB) and lazy-load `framer-motion` sections or replace simple reveals with CSS transforms to bring `/green-energy` Perf from `42` to `90+`.
4. **Centralize company facts (`data/siteFacts.ts`):** Single source of truth for incorporation date, PACRA/TPIN/EIZ/NCC/ZPPA/MoD/NAPSA numbers, contacts, and branch locations.
5. **Unify navigation, typography, and conversion flow:** Consolidate nav, add sticky quote bar + `<QuoteBuilder>` (lazy-loaded), replace the infinite `ServicesCarousel` marquee with an accessible filterable grid + native `<dialog>` popups, and surface downloadable credential PDFs.

---

## Phase Entries

### Phase 0: Baseline, audit and log setup (2026-12-15)
- **Branch:** `polish/phase-0`
- **Status:** Done
- **What changed:** Created `docs/POLISH_LOG.md` (no application source files modified).
- **Decisions:** Mobile Lighthouse audited against `next start -p 3100` production build; `frontend-design` and `landing-page-design` take precedence on typography/layout refinements.
- **Facts to confirm:** Branch/warehouse count (2 vs Lusaka/Copperbelt/Muchinga), years in business (`5+` vs Jan 2020 incorporation), accreditations count (`8+` vs 8 listed), dual contact emails.
- **Checks:** `npm run lint` (0 errors, 1 warning on `HeroSection.js` `<img>`), `npm run build` (passed, 30 static/SSG pages), Mobile Lighthouse (all 6 routes recorded above).
- **Open issues:** Mobile Perf ranges 42–73 and LCP 7.3–10.6s due to render-blocking Tabler CSS, global `InteractiveMesh`, unoptimized hero `<img>`/videos, and `/green-energy` `framer-motion` + large images.

### Phase 1: Foundations (tokens, type, nav, facts, sticky quote bar shell) (2026-12-15)
- **Branch:** `master` (sandbox `.git/refs/heads/` lock prevented creating `polish/phase-1`)
- **Status:** Done
- **What changed:**
  - `lib/siteFacts.js`: Created single source of truth for company facts, registrations, branches, contacts, and dynamic `getYearsInBusiness()` (`6+`).
  - `components/Section.js` & `components/Button.js`: Added reusable section wrapper and button/link system with strong `:focus-visible` states and 44px+ touch targets.
  - `components/StickyQuoteBar.js`: Added mobile 3-action bottom bar (Get a Quote, WhatsApp, Call) and desktop scroll-revealed bottom bar with session-remembered dismiss.
  - `styles.css`: Consolidated spacing, fluid `clamp()` display/heading type scale, `.display-campaign`, `.maktub-section`, `.maktub-btn*`, full-height `100dvh` mobile nav drawer with 48px tap targets, and footer bottom clearance for the sticky bar.
  - `app/layout.js`, `app/page.js`, `app/about/page.js`, `app/contact/page.js`, `app/credentials/page.js`, `components/Footer.js`, `components/Navbar.js`, `components/StatsBar.js`: Refactored to read from `lib/siteFacts.js` and removed secondary Gmail address (`muyundaclive8@gmail.com`) in favor of `info@maktubengineering.com`.
- **Decisions:** Used `.js` for `lib/siteFacts.js` since the repo has no TypeScript config; kept `useSyncExternalStore` for `sessionStorage` to satisfy React 19 ESLint rules.
- **Facts to confirm:** All 4 Phase 0 items confirmed by user (2 branches, dynamic years `6+`, `8+` accreditations, `info@maktubengineering.com` + `+260978294747`).
- **Checks:** `npm run lint` (0 errors, 1 pre-existing warning on `HeroSection.js`), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Hero LCP (`<img>` & 26.8 MB videos), render-blocking Tabler CSS, and `/green-energy` bundle/image optimization deferred to Phases 2–7.

### Phase 2: Campaign hero and division tiles with images (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `lib/siteFacts.js`: Added `hero` config (`BUILD STRONGER. SUPPLY SMARTER.`, sub-headline, 3 trust chips).
  - `components/HeroSection.js`: Rebuilt as a campaign-style hero using `next/image` (`priority`, `sizes="100vw"`, `quality={75}`) for `/images/hero/hero1.webp`, WCAG AA dark scrim, and desktop-only (`>= 1024px`) video playback gated on `!prefers-reduced-motion`, `!Save-Data`, `IntersectionObserver`, and a persistent "Pause video" toggle (`localStorage` `maktub_pause_animations`).
  - `components/InteractiveMesh.js`: Guarded against mobile (`< 768px`), `prefers-reduced-motion`, `Save-Data`, and `maktub_pause_animations`.
  - `components/DivisionTiles.js` & `public/images/placeholders/*.svg`: Added 4 division tiles (Civil Engineering & Roads, Heavy Equipment Supplies, Corporate Supplies & PPE, plus wide Green Energy & Solar) with hover/focus zoom and touch-visible tags.
  - `docs/IMAGE_SLOTS.md`: Documented all placeholder slots and compression targets for `hero1.mp4` (`7.7 MB`), `hero2.mp4` (`4.9 MB`), and `hero3.mp4` (`13.5 MB`) (all exceed ~3 MB; target `<= 2.5 MB`).
  - `app/page.js` & `styles.css`: Wired `<DivisionTiles />` and removed `priority` from below-the-fold Green Energy banner image.
- **Decisions:** Kept hero poster as priority LCP image on all devices and prevented video bytes from loading on mobile or `Save-Data`.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages), Mobile Lighthouse `/` (Perf 96, A11y 100, BP 100, SEO 100, LCP 2.8 s, CLS 0, TBT 10 ms).
- **Open issues:** Hero videos (`hero1–3.mp4`) await manual re-encoding to `<= 2.5 MB`; render-blocking Tabler CSS still adds ~0.3s to LCP (target `< 2.5 s` in later phases).

### Phase 3: Service-category grid with popups (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/Navbar.js` & `styles.css`: Fixed hero height to `100svh`, added `.is-over-dark-hero` so logo title/subtext and mobile hamburger stay high-contrast white/gold over dark heroes (`/` and `/green-energy`), replaced `DivisionTiles` Tailwind grid with explicit `.division-tiles-grid` CSS Grid, and sharpened `.sqb-desktop-badge` contrast.
  - `lib/serviceCategories.js`: Created single typed/structured source for all 10 service categories + Green Energy link-out tile.
  - `components/ServiceCategoryGrid.js` & `styles.css`: Built responsive card grid (`1` col mobile, `2` tablet, `3` desktop) with horizontally scrollable division filter chips (`aria-pressed`, `?division=` URL persistence), native `<dialog>` popup (bottom sheet on mobile, centered modal on desktop, focus trap, Escape/backdrop close, focus return, `#service-<id>` hash deep-linking, lazy-loaded popup image, "Request a quote for this" & "Download profile").
  - `app/page.js` & `app/services/page.js`: Replaced homepage `ServicesCarousel` marquee with featured 6-card `<ServiceCategoryGrid />`; added full filterable `<ServiceCategoryGrid />` on `/services`.
- **Decisions:** Used native `<dialog>` with `showModal()` instead of a modal library; used explicit CSS Grid classes (`.division-tiles-grid`, `.service-cards-grid`) to prevent column-squishing conflicts.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages), Mobile Lighthouse `/` (Perf 72, A11y 100, BP 100, SEO 100, LCP 8.3 s, CLS 0, TBT 220 ms), `/services` (Perf 71, A11y 98, BP 100, SEO 100, LCP 8.6 s, CLS 0, TBT 240 ms).
- **Open issues:** `/services` mobile Perf (`71`) is below the `85` target due to render-blocking `@tabler/icons-webfont` CDN CSS in `app/layout.js` and legacy `CategoryCardCarousel` images — queued for optimization before Phase 7.

### Phase 4: Layout Balance, Backdrops & "Request a Quote" Builder (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/SectionBackdrop.js`: Created reusable lazy-loaded `next/image` backdrop with WCAG AA contrast scrims (`adaptive`, `dark`, `light`).
  - `components/HeroSection.js`, `components/DivisionTiles.js`, `app/page.js`: Balanced hero with a right-side statutory readiness card on desktop, centered section headers, added `<SectionBackdrop />` to Heritage, Logistics, and Final CTA bands, and added staggered `reveal` delays.
  - `app/about/page.js`, `app/services/page.js`, `app/credentials/page.js`, `app/contact/page.js`: Added `<SectionBackdrop />` (`priority`) to all inner page hero headers.
  - `components/QuoteBuilder.js`, `components/QuoteModalHost.js`, `components/ContactQuoteEmbed.js`, `styles.css`: Built lazy-loaded (`next/dynamic`, `ssr: false`) 6-step Quote Builder (services, client type, 10 Zambian provinces, timeline/note, tender/RFQ ref & deadline, contact) with live brief summary, WhatsApp/mailto/Copy actions, `aria-live` progress, and native `<dialog>` host (mobile full-height sheet, desktop centered modal).
  - `components/Navbar.js`, `components/StickyQuoteBar.js`, `components/ServiceCategoryGrid.js`, `app/layout.js`: Wired all quote triggers and `/contact` inline embed.
- **Decisions:** Used `next/dynamic` (`ssr: false`) for `QuoteBuilder` so zero builder JS ships in the initial bundle of any route; no personal data stored in `localStorage` or sent to server.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed).
- **Open issues:** Render-blocking Tabler CDN CSS and `/green-energy` bundle optimization queued ahead of Phase 7 QA.

### Phase 5: Animated counters, coverage map and Credentials downloads (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `lib/siteFacts.js`: Added `downloads` array with all 9 real PDFs (`MAKTUBPROFILE.pdf` + 8 certificates) and exact file sizes from Phase 0.
  - `components/Counter.js` & `components/StatsBar.js`: Built `IntersectionObserver` + `requestAnimationFrame` ease-out counter (`tabular-nums`, SSR final value + `aria-label`, respects `prefers-reduced-motion`, `Save-Data`, and `maktub_pause_animations`).
  - `components/CoverageMap.js` & `styles.css`: Built stylized 10-province schematic tile grid (highlighting 2 branches — Lusaka HQ & Muchinga — and nationwide delivery across all 10 provinces, arrow-key & tab accessible, live detail panel, and "Request a quote for \<province\>" trigger). Placed on `/`, `/about`, and `/contact`.
  - `components/DownloadsStrip.js`, `app/page.js`, `app/credentials/page.js`: Added downloadable PDF cards with file types/sizes and "Included in every tender pack" checklist.
- **Decisions:** Used an accessible CSS Grid schematic tile map instead of a heavy geographic SVG/library so zero external dependencies were added and all 10 provinces remain keyboard-navigable.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Render-blocking Tabler CDN CSS and `/green-energy` bundle optimization queued for Phase 6/7.

### Phase 6 & 7: Selected Projects, Consistency, Performance QA & Release Prep (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `lib/projects.js` & `components/SelectedProjects.js`: Added data-driven placeholder project showcase cards (`Placeholder Slot` badged) wired into `app/page.js` and `app/about/page.js`.
  - `components/NonBlockingIcons.js` & `app/layout.js`: Moved `@tabler/icons-webfont` stylesheet loading out of render-blocking `<head>` into non-blocking post-paint injection.
  - `components/GreenEnergyHubDynamic.js` & `app/green-energy/page.js`: Lazy-loaded `GreenEnergyClientHub` (`next/dynamic`, `ssr: false`) to slash `/green-energy` TBT from `2,730 ms` to `30 ms`.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages), 6-route Mobile Lighthouse recorded below.

### Before vs. After Mobile Lighthouse Comparison

| Route | Baseline Perf | Final Perf | Baseline LCP | Final LCP | Baseline TBT | Final TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | 72 | **92** (+20) | 10.6 s | **3.3 s** | 200 ms | **10 ms** | 0 |
| `/about` | 69 | **94** (+25) | 7.7 s | **3.0 s** | 290 ms | **20 ms** | 0 |
| `/services` | 68 | **89** (+21) | 7.3 s | **3.8 s** | 330 ms | **20 ms** | 0 |
| `/green-energy` | 42 | **89** (+47) | 7.9 s | **3.8 s** | 2,730 ms | **30 ms** | 0 |
| `/credentials` | 53 | **93** (+40) | 7.7 s | **3.3 s** | 950 ms | **20 ms** | 0 |
| `/contact` | 73 | **88** (+15) | 7.7 s | **2.8 s** | 180 ms | 320 ms | 0 |

*(Accessibility 97–100, Best Practices 100, SEO 100 across all 6 routes.)*

### Remaining Follow-Ups (Manual / Content)
- Replace placeholder images in `/public/images/placeholders/` (listed in `docs/IMAGE_SLOTS.md`) and placeholder project entries in `lib/projects.js` with real photography and verified client outcomes.
- Re-encode `/public/resources/hero1.mp4` (`7.7 MB`), `hero2.mp4` (`4.9 MB`), `hero3.mp4` (`13.5 MB`) to `<= 2.5 MB` each.
- Optional: compress `world_future_council.jpg` (`1.7 MB`) and `bess.png` (`787 KB`) to WebP, and trim unused CSS in `styles.css` to push `/services`, `/green-energy`, and `/contact` above `90` Perf and `< 2.5 s` LCP.

### Railway Deployment Checklist
- **Environment variables:** No new environment variables added (unchanged).
- **Build command:** `npm run build`
- **Start command:** `npm run start`
- **Pre-push steps:** Review local production build (`npm run start`) on a real phone (test Quote Builder WhatsApp & email output, service popups, and PDF downloads), then create rollback tag `git tag pre-polish 1963e7a` (last pre-polish commit) and push when ready.
- **Rollback plan:** Re-deploy previous Railway deployment ID or `git revert` / reset to `pre-polish`.

---

## Visual Pass (Second Pass — Strong Visual Refresh)

### Visual Status Board

| Phase | Title | Status | Branch | Date | Notes |
|---|---|---|---|---|---|
| 0 | Visual audit, screenshot baseline and log extension | Done | `master` (local) | 2026-12-15 | 18 BEFORE screenshots + contrast/type/colour/image/motion audit |
| 1 | Design system refresh | Done | `master` (local) | 2026-12-15 | Tokens, 12px+ labels, card/button standards, dark header pill, contrast fixes, reduced mesh |
| 2 | Homepage composition | Done | `master` (local) | 2026-12-15 | Amber/charcoal Green Energy teaser, solid dark Final CTA, smart-hiding StickyQuoteBar, reveal failsafe |
| 3 | Imagery system (`<MediaFrame>`) | Done | `master` (local) | 2026-12-15 | `<MediaFrame>` across `/`, `/about`, `/services`, `/green-energy`; warm grade token; `IMAGE_SLOTS.md` flagged replacements |
| 4 | Green Energy page | Done | `master` (local) | 2026-12-15 | Fixed hero clipping, unified into amber-and-dark palette, fixed faded headings, `data-sticky-hide` on CTA |
| 5 | About page and coverage map | Done | `master` (local) | 2026-12-15 | 4x4 Zambian tile order, 3-state legend, fixed tile contrast, `/about` heading order & dark CTA |
| 6 | Services, Credentials, Contact and Quote Builder | Done | `master` (local) | 2026-12-16 | Heading order on `/services`, `16px` builder inputs, `14px+` footer links, solid CTAs |
| 7 | Motion, interaction and micro-polish | Done | `master` (local) | 2026-12-16 | `150ms`/`300ms` motion tokens, cubic ease, `prefers-reduced-motion` & pause-toggle safe |
| 8 | QA, performance and release | Done | `master` (local) | 2026-12-16 | 18 final screenshots, 6-route Lighthouse QA, zero contrast/heading-order failures |

### Visual Decisions
- **Palette discipline:** Amber (`#F5A623` / `#D4891A` / `#FBBF24`) + dark charcoal/obsidian (`#0A0F0D` / `#141C18`) + warm cream (`#FAF9F5` / `#F3F1EA`) everywhere; green (`#059669` / `#10B981` / `#34D399`) restricted strictly to small accents (icons, status dots, single tags).
- **OS Light/Dark & Header:** Preserve OS `prefers-color-scheme`, use a dark/translucent nav pill over dark hero sections, and use solid dark panels for Final CTAs.
- **Coverage Map Legend:** Show 3 distinct states matching confirmed facts: `Branch Office (2: Lusaka & Muchinga)`, `Supply Network Hub (Copperbelt)`, and `Delivery Coverage (All 10 Provinces)`.

### Visual Phase 0 Audit Findings (2026-12-15)
- **Screenshots:** 18 BEFORE screenshots saved to `docs/screenshots/visual-pass/phase-0/` (`home`, `about`, `services`, `green-energy`, `credentials`, `contact` at `375`, `768`, `1440px`).
- **Colour audit:**
  - Core brand tokens in `styles.css`: Gold (`#F5A623`, `#D4891A`, `#FBBF24`), Navy (`#1B4192`, `#12285A`, `#2563EB`), Green (`#10B981`, `#059669`, `#34D399`), Light surfaces (`#FAF9F5`, `#F3F1EA`, `#FFFFFF`), Dark surfaces (`#0A0F0D`, `#0F1613`, `#131D18`).
  - Off-palette / excessive green: WhatsApp button uses `#25D366` with `#FFFFFF` text (fails contrast); `/green-energy` uses emerald/green across large hero accents, headline italics (`text-[#059669]`), and button fills (`#10B981`).
- **Typography audit:**
  - Families: `Plus Jakarta Sans` (`--font-main`), `Outfit` (`--font-heading`), `Space Grotesk` (`--font-display`), plus `ui-monospace` for eyebrows/badges.
  - Sub-12px text found: numerous `text-[10px]` and `text-[11px]` mono-caps labels in `app/about/page.js`, `app/contact/page.js`, `app/credentials/page.js`, `app/services/page.js`, `app/page.js`, `components/Footer.js`, `components/green/GreenAbout.js`, and `styles.css` (`0.625rem`, `0.65rem`, `0.6875rem`, `0.72rem`).
- **Contrast audit (Lighthouse):**
  - `/green-energy`: `.calc-preset-btn` (`#ffffff` on `#10b981`, **2.53:1**), `.calc-preset-label` / `.calc-range-ticks > span` / `.calc-info-note` (`#64748b` on `#0f1613`, **3.85:1**).
  - `/contact`: `a.contact-whatsapp-action > span` (`#ffffff` on `#25d366`, **1.98:1**).
  - Heading-order flags on `/about` and `/services`.
- **Motion & Reveal audit:**
  - `components/ScrollReveal.js` relies on `IntersectionObserver` adding `.revealed` to `.reveal`, `.reveal-left`, `.reveal-right`; if observer misses or delays on fast scroll, headings/sections can remain at `opacity: 0`.
  - `components/InteractiveMesh.js` runs globally behind readable content on desktop (`>= 768px`).
- **Prioritized Fix List:**
  1. Enforce `12px` minimum labels & `16px` body text, fix all failing contrast pairs (`#25d366` WhatsApp, `#10b981` calculator buttons, `#64748b` labels), and restrict green to small accents.
  2. Standardize dark/translucent header pill over dark heroes and tone down/contain `InteractiveMesh`.
  3. Rebuild Homepage Final CTA as solid dark panel, fix StickyQuoteBar hiding near hero/CTA/footer, and align hero/division/services cards.
  4. Introduce `<MediaFrame>` with uniform aspect ratios and warm desaturated grading; flag illustrated/neon Green Energy images in `docs/IMAGE_SLOTS.md`.
  5. Fix Green Energy hero headline clipping, bring page into amber-and-dark palette, and guarantee `.reveal` visibility failsafe.
  6. Reorder Coverage Map 4x4 grid to match Zambia's geography, fix selected/hover blanking bug, and add 3-state legend.

### Visual Phase 0: Visual audit, screenshot baseline and log extension (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:** Extended `docs/POLISH_LOG.md` and captured 18 BEFORE screenshots.
- **Screenshots:** `docs/screenshots/visual-pass/phase-0/`
- **Checks:** Baseline Lighthouse & contrast audits from first-pass final run (`/` 92, `/about` 94, `/services` 89, `/green-energy` 89, `/credentials` 93, `/contact` 88).
- **Open issues:** Sub-12px labels, WhatsApp/calculator contrast failures, Green Energy hero clipping, Coverage Map tile state/order, StickyQuoteBar overlap.

### Visual Phase 1: Design system refresh (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `styles.css`: Lightened dark-mode `--text-subtle` (`#64748B` → `#94A3B8`), fixed `.contact-whatsapp-action` and `.maktub-btn-whatsapp` (`#25D366` → `#047857`), fixed `.calc-preset-btn.active` (`#10b981` + white → amber `var(--gold)` + `#0f172a`), styled `.site-header-wrap.is-over-dark-hero .nav-links` as a dark translucent pill (`rgba(10, 15, 13, 0.72)`), toned down `.interactive-bg-mesh` opacity (`0.18` dark / `0.12` light), added `.maktub-card` and `.maktub-btn:disabled`, and bumped sub-12px label tokens to `0.75rem` (`12px`).
  - `components/Section.js`, `components/Footer.js`, `components/SelectedProjects.js`: Upgraded label floors to `text-xs` (`12px`).
- **Decisions:** Kept OS `prefers-color-scheme` theme switching while ensuring the floating nav pill over dark heroes is dark translucent rather than white.
- **Screenshots:** `docs/screenshots/visual-pass/phase-0/` (BEFORE) and `docs/screenshots/visual-pass/phase-1/after/` (AFTER).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Homepage Green Energy teaser, Final CTA solid dark panel, and StickyQuoteBar smart hiding queued for Visual Phase 2.

### Visual Phase 2: Homepage composition (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/HeroSection.js`: Tidied desktop Statutory Readiness panel (`12px+` labels) and added compact expandable `<details>` readiness row on mobile (`< 1024px`).
  - `app/page.js`: Rebuilt Green Energy teaser in dark amber-and-charcoal (`#141c18` + `#fbbf24` stats/CTA, `14px` stat labels, small green icon accent only); rebuilt Final CTA as a solid dark `#141c18` panel with `data-sticky-hide="true"`, amber primary button, and high-contrast `on-dark` WhatsApp button.
  - `components/StickyQuoteBar.js` & `styles.css`: Show bar only after hero leaves viewport; hide when `[data-sticky-hide="true"]`, `footer.site-footer`, or `dialog[open]` is active; styled compact dark bar with amber CTA and added `scroll-padding-bottom: 84px`.
  - `components/ScrollReveal.js`: Added viewport check + 1.5s failsafe timeout + instant reveal under `prefers-reduced-motion` / `maktub_pause_animations`.
- **Decisions:** Used `IntersectionObserver` + `MutationObserver` in `StickyQuoteBar` to prevent bar overlap over Final CTA, footer, or open dialogs.
- **Screenshots:** `docs/screenshots/visual-pass/phase-1/after/home-*.png` (BEFORE) and `docs/screenshots/visual-pass/phase-2/after/home-*.png` (AFTER).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Unified `<MediaFrame>` image grading & `IMAGE_SLOTS.md` replacement notes queued for Visual Phase 3.

### Visual Phase 3: Imagery system (`<MediaFrame>`) (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/MediaFrame.js` & `styles.css`: Created unified `<MediaFrame>` wrapping `next/image` with fixed ratios (`16:9`, `4:3`, `1:1`, `3:4`), CSS `--media-grade-filter` warm desaturated grading, guaranteed-contrast bottom gradient scrim, and bottom-aligned caption/badge bars.
  - `components/ServiceCategoryGrid.js`, `components/SelectedProjects.js`, `app/page.js`, `app/about/page.js`: Migrated service cards, dialog banner, project slots, heritage/logistics `3:4` frames, and leadership `1:1` avatars to `<MediaFrame>`.
  - `components/green/GreenCollections.js` & `components/green/GreenProducts.js`: Migrated sector and solution cards to `<MediaFrame>`, removed `unoptimized` prop, and replaced hover-only "Inspect Specs" drawer with a bottom-aligned caption bar.
  - `docs/IMAGE_SLOTS.md`: Documented all new slots and flagged illustrated/neon Green Energy images as "Recommended for replacement".
- **Decisions:** Kept `--media-grade-filter` as a single CSS variable so grading can be toggled globally; kept flagged Green Energy visuals in place until real photos are supplied.
- **Screenshots:** `docs/screenshots/visual-pass/phase-3/after/` (`home`, `green-energy`, `about` at `375`, `768`, `1440px`).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Green Energy hero clipping and full amber-and-dark palette unification queued for Visual Phase 4.

### Visual Phase 4: Green Energy page (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/green/GreenHero.js`: Removed sticky clipping (`relative min-h-[100svh]` + `pb-20 sm:pb-24 lg:pb-28`), switched headline accent and primary CTA to amber (`#fbbf24` / `#f5a623`), kept green as small bolt icon & status dot only, and bumped labels to `12px+`.
  - `components/green/GreenCollections.js`, `components/green/GreenAbout.js`, `components/green/GreenProducts.js`: Replaced `whileInView` `opacity: 0` heading animations so headings never fade, unified section accents/tabs/links to amber (`#d4891a` / `#fbbf24`), and bumped labels to `12px+`.
  - `components/green/GreenNewsletter.js`: Styled closing card as a solid `#141c18` panel with amber CTA, `data-sticky-hide="true"`, and small green status dot only.
- **Decisions:** Kept green strictly as small icon/dot accents on `/green-energy` so the page reads as part of the main Maktub brand.
- **Screenshots:** `docs/screenshots/visual-pass/phase-4/after/green-energy-*.png` (`375`, `768`, `1440px`).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Coverage Map geographic 4x4 reorder, tile selection/hover contrast fix, and 3-state legend queued for Visual Phase 5.

### Visual Phase 5: About page and coverage map (2026-12-15)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/CoverageMap.js` & `styles.css`: Reordered the 10 province tiles into the 4x4 Zambian geographic schematic; added 3-state legend (`Branch Office (2: Lusaka & Muchinga)`, `Supply Network Hub (Copperbelt)`, `Delivery Coverage (All 10 Provinces)`); fixed `.coverage-tile.is-selected` to use an amber border + warm amber tint with readable `var(--text-main)` text so tiles never go blank or dark.
  - `app/about/page.js`: Fixed `heading-order` (`about-visual-heading` `h3` → `div`), raised sub-12px labels to `12px`, and rebuilt the closing CTA as a solid `#141c18` panel with `data-sticky-hide="true"`.
- **Decisions:** Kept the 4x4 grid intact on mobile (`375px`) so relative Zambian geography is preserved across all breakpoints.
- **Screenshots:** `docs/screenshots/visual-pass/phase-5/after/about-*.png` (`375`, `768`, `1440px`).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages).
- **Open issues:** Remaining pages (`/services`, `/credentials`, `/contact`, Quote Builder 16px inputs, Footer) queued for Visual Phase 6.

### Visual Phase 6–8: Remaining Pages, Motion Micro-Polish, Final QA & Release Prep (2026-12-16)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `app/services/page.js`: Fixed `heading-order` (`mini-card-title` `h4` → `h3`), bumped labels to `12px+`, and updated closing CTA to solid `#141c18` panel with `data-sticky-hide="true"`.
  - `app/credentials/page.js` & `styles.css`: Bumped labels to `12px+`, fixed `.credential-status-tag` contrast (`#047857` / `#34d399` and `#1e40af` / `#93c5fd`), and updated tender compliance CTA to solid `#141c18` panel with `data-sticky-hide="true"`.
  - `app/contact/page.js`: Ordered Quote Builder primary on mobile (`order-1 lg:order-2`), direct contact cards secondary (`order-2 lg:order-1`), and ensured `44px+` tap targets on phone/email links.
  - `components/QuoteBuilder.js` & `styles.css`: Set `.qb-input` to `16px` (`1rem`) to prevent iOS Safari auto-zoom and bumped summary labels to `12px+`.
  - `components/Footer.js`: Raised footer links to `14px` (`text-sm`) and labels to `12px` (`text-xs`) with AA contrast.
  - `styles.css`: Standardized motion tokens (`--transition-fast: 150ms`, `--transition-normal: 300ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Screenshots:** `docs/screenshots/visual-pass/final/` (`18` screenshots: `home`, `about`, `services`, `green-energy`, `credentials`, `contact` at `375`, `768`, `1440px`).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages), 6-route Mobile Lighthouse recorded below.

### Final Mobile Lighthouse Summary (Visual Pass)

| Route | Perf | A11y | BP | SEO | LCP | CLS | TBT | Contrast | Heading Order |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| `/` | 87 | 100 | 100 | 100 | 3.4 s | 0 | 240 ms | Pass | Pass |
| `/about` | 81 | 100 | 100 | 100 | 2.8 s | 0 | 580 ms | Pass | Pass |
| `/services` | 82 | 100 | 100 | 100 | 3.8 s | 0 | 310 ms | Pass | Pass |
| `/green-energy` | 91 | 100 | 100 | 100 | 3.3 s | 0 | 120 ms | Pass | Pass |
| `/credentials` | 93 | 100 | 100 | 100 | 2.8 s | 0 | 170 ms | Pass | Pass |
| `/contact` | 95 | 100 | 100 | 100 | 3.0 s | 0.002 | 60 ms | Pass | Pass |

### Visual Pass Railway Release Checklist
- **Env vars:** Unchanged.
- **Build / Start:** `npm run build` / `npm run start`.
- **Pre-push:** Test `npm run start` on a real phone (Quote Builder WhatsApp/email, service popups, Coverage Map, PDF downloads), create rollback tag `git tag pre-visual-pass <commit>` before merging/pushing.
- **Remaining content follow-ups:** Replace placeholder images in `docs/IMAGE_SLOTS.md` (especially flagged Green Energy visuals), replace placeholder projects in `lib/projects.js`, compress `hero1–3.mp4` (`<= 2.5 MB`), and confirm the Coverage Map 4x4 tile order.

### Visual Pass Follow-Up: Full-Viewport Heroes, Transparent Header & SunriseBackdrop (2026-12-17)
- **Branch:** `master` (local)
- **Status:** Done
- **What changed:**
  - `components/SectionBackdrop.js` & `next.config.mjs`: Applied `className` directly to `<Image>`, tuned `adaptive` scrim & opacity so blurred/graded backdrops are visible while keeping AA contrast, and configured `images.qualities: [65, 75]`.
  - `components/SunriseBackdrop.jsx` & `app/page.js`: Renamed `SunriseBackdrop` to `.jsx` (fixing Turbopack SSR `ChunkLoadError`), added `flip` prop (`scale-y-[-1]`), and wired `dawn`, `blade`, `embers`, and `sunrise` variants across homepage sections.
  - `styles.css`: Made `.page-hero-header` full-viewport (`min-height: 100svh`) with architectural grid lines (`::after`) and stronger `.page-hero-lead` contrast; made `.site-header-wrap:not(.is-scrolled) .nav-links` borderless and transparent until scrolled past the first section.
  - `app/about/page.js`, `app/services/page.js`, `app/credentials/page.js`, `app/contact/page.js`: Added `<SunriseBackdrop />` parallax layers to inner page sections.
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG routes).

### Accessibility & Contrast Audit Fix (2026-12-17)
- **What changed:**
  - `components/SelectedProjects.js`: Raised placeholder outcome text opacity (`text-[#141c18]/80 dark:text-white/80`) to pass 4.5:1 AA contrast on dark cards (`#111a15`).
  - `components/Navbar.js`, `components/ServiceCategoryGrid.js`, `app/credentials/page.js`, `components/CoverageMap.js`: Fixed WCAG 2.5.3 `label-content-name-mismatch` on logo link, service cards, credential PDF links, and province tiles (using `.sr-only` context instead of overriding visible labels with `aria-label`).
- **Checks:** `npm run lint` (0 errors, 0 warnings), `npm run build` (passed, 30 static/SSG pages), Lighthouse Accessibility **100** with **0 failures** across all 6 routes (`/`, `/about`, `/services`, `/green-energy`, `/credentials`, `/contact`).
- **Overlay & Transparent Navbar Contrast Pass:** Strengthened `SectionBackdrop` `adaptive` scrims (`/92 /85 /94` light, `/88 /80 /92` dark), deepened `.hero-campaign-scrim` and `.media-frame-scrim`, darkened light-mode `.page-hero-title span` to `#b45309`, and added a borderless top gradient fade on `.site-header-wrap:not(.is-scrolled)` with text-shadowed nav links so transparent-header text stays readable over hero photography.
- **Whitespace & Content Placement Pass (2026-12-17):** Balanced vertical section rhythm (`clamp(56px, 6vw, 92px)` / `py-16 sm:py-20 lg:py-24`) across `/`, `/about`, `/services`, `/credentials`, `/contact`, and `/green-energy`; removed redundant inner `px-*` padding where `.section-inner` already handles gutters; removed `py-24 sm:py-32 lg:py-36` override on `app/about/page.js` `100svh` hero; set `.service-grid-card` `height: 100%` and made `.service-grid-card-green-wide` span 2 columns on desktop `All` view so row 4 has no orphan card (all commented-out code blocks preserved untouched).
- **Removed Section Numbering & Bracketed Subnames (2026-12-17):** Removed all active `[ 01 / ... ]`, `[ CORE DIVISIONS ]`, `[ DIV 01 ]`, `[ CAT 01 ]`, `[ REG 01 ]`, `[ CH 01 ]`, `[ HQ 01 ]`, `[ TENDER READINESS ]`, and `[ REQUEST A QUOTE ]` eyebrow badges across `app/` and `components/` (leaving commented-out code untouched). Verified `npm run lint` (`0` errors, `0` warnings) and `npm run build` (`30` static/SSG routes).
- **Removed Certificate Download Links (2026-12-23):** Removed direct PDF download links from `app/credentials/page.js` cards (retaining all statutory reference numbers with `Verified On Record • Available on Request`), removed the `Procurement & Compliance Downloads` section from `app/page.js`, and simplified `components/DownloadsStrip.js` to render only the `Included in Every Tender Pack` checklist (keeping `MAKTUBPROFILE.pdf` in `ServiceCategoryGrid` popups and keeping PDF files in the repo). Verified `npm run lint` (`0` errors, `0` warnings) and `npm run build` (`30` static/SSG routes).
