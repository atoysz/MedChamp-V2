---
name: MedChamp V2
description: Calm Pastel Light & Soft Midnight-Blue active-recall MBBS exam-revision design system
colors:
  sanctuary-cobalt: "#4F86E8"
  cobalt-button: "#376ED4"
  cobalt-hover: "#2B5FC2"
  cobalt-press: "#1D4ED8"
  cobalt-link: "#1D4ED8"
  midnight-link: "#82B8FF"
  daylight-canvas: "#F9FAFD"
  daylight-card: "rgba(255, 255, 255, 0.94)"
  daylight-card-elevated: "rgba(255, 255, 255, 0.97)"
  daylight-nav: "rgba(246, 250, 255, 0.92)"
  daylight-surface: "#F6FAFF"
  daylight-tint: "#F5FAFF"
  daylight-well: "#EAF3FE"
  daylight-active: "#DCEBFF"
  daylight-border: "#D7E3F4"
  daylight-hairline: "#D2E4F8"
  daylight-control-border: "#C7DDF6"
  ink-primary: "#13294B"
  ink-secondary: "#3C587A"
  ink-muted: "#4C688C"
  ink-subtle: "#5C799B"
  midnight-abyss: "#091323"
  midnight-deep: "#0D192D"
  midnight-top: "#10203A"
  midnight-well: "#0E1B30"
  midnight-card: "#122138"
  midnight-elevated: "#172A46"
  midnight-hover: "#1E3557"
  midnight-nav: "rgba(14, 27, 48, 0.96)"
  midnight-border: "#26416B"
  midnight-border-strong: "#32548A"
  midnight-ink: "#EDF4FF"
  midnight-ink-secondary: "#C2D6F2"
  midnight-ink-muted: "#96B2D6"
  sky-wash: "#EEF6FF"
  sky-border: "#BED9F7"
  sky-ink: "#1D4ED8"
  sky-dark-wash: "#132847"
  sky-dark-border: "#2D558A"
  sky-dark-ink: "#8CC2FF"
  blush-wash: "#FFF2F6"
  blush-border: "#F4C6D7"
  blush-ink: "#9C365C"
  blush-dark-wash: "#2D1826"
  blush-dark-border: "#6F3551"
  blush-dark-ink: "#F9ADC7"
  sage-wash: "#EEF8F1"
  sage-border: "#BDDDC8"
  sage-ink: "#266042"
  sage-dark-wash: "#112C24"
  sage-dark-border: "#276650"
  sage-dark-ink: "#8BE2B6"
  lavender-wash: "#F4F0FF"
  lavender-border: "#D5C6F7"
  lavender-ink: "#5B3E9E"
  lavender-dark-wash: "#231C3F"
  lavender-dark-border: "#54428D"
  lavender-dark-ink: "#CBB9FF"
  peach-wash: "#FFF7EB"
  peach-border: "#F3D4A7"
  peach-ink: "#8C521B"
  peach-dark-wash: "#332512"
  peach-dark-border: "#7C5924"
  peach-dark-ink: "#F8C982"
  white: "#FFFFFF"
typography:
  hero:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0em"
  metric-kpi:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0em"
    fontFeature: "tnum"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  mono-meta:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-button}"
    textColor: "{colors.white}"
    typography: "label"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
    textColor: "{colors.white}"
  button-primary-active:
    backgroundColor: "{colors.cobalt-press}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.daylight-tint}"
    textColor: "{colors.ink-primary}"
    typography: "label"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
    height: "48px"
  button-secondary-dark:
    backgroundColor: "{colors.midnight-elevated}"
    textColor: "{colors.midnight-ink}"
  card-standard:
    backgroundColor: "{colors.daylight-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  card-standard-dark:
    backgroundColor: "{colors.midnight-card}"
    textColor: "{colors.midnight-ink}"
  pill-sky:
    backgroundColor: "{colors.sky-wash}"
    textColor: "{colors.sky-ink}"
    typography: "label"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-sage:
    backgroundColor: "{colors.sage-wash}"
    textColor: "{colors.sage-ink}"
    typography: "label"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-blush:
    backgroundColor: "{colors.blush-wash}"
    textColor: "{colors.blush-ink}"
    typography: "label"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-lavender:
    backgroundColor: "{colors.lavender-wash}"
    textColor: "{colors.lavender-ink}"
    typography: "label"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-peach:
    backgroundColor: "{colors.peach-wash}"
    textColor: "{colors.peach-ink}"
    typography: "label"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  nav-item-active:
    backgroundColor: "{colors.daylight-active}"
    textColor: "{colors.cobalt-link}"
    typography: "label"
    rounded: "{rounded.lg}"
    padding: "10px 14px"
    height: "44px"
  nav-item-active-dark:
    backgroundColor: "{colors.midnight-elevated}"
    textColor: "{colors.midnight-link}"
  input-select:
    backgroundColor: "{colors.daylight-surface}"
    textColor: "{colors.ink-primary}"
    typography: "body"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  input-select-dark:
    backgroundColor: "{colors.midnight-elevated}"
    textColor: "{colors.midnight-ink}"
---

# Design System: MedChamp V2

## Overview

**Creative North Star: "The Calm Study Sanctuary"**

MedChamp V2 is crafted to lower exam anxiety during long MBBS revision sessions while preserving crisp academic clarity. In Pastel Light mode, soft radial daylight washes of sky, blush, and sage breathe behind translucent white cards (`rgba(255, 255, 255, 0.94)`), giving students a serene desk that never feels sterile or harsh. At night, Soft Midnight-Blue Dark Mode shifts smoothly into a quiet navy sky (`#10203A` → `#0D192D` → `#091323`) paired with cool slate-blue cards (`#122138`) and gentle luminous pastels that protect tired eyes without high-glare pure black or neon saturation.

Every decision favors scanability, restraint, and gentle ambient lift. Primary focus actions use a single confident Sanctuary Cobalt (`#4F86E8`), while five curated pastel families (Sky, Sage, Lavender, Blush, Peach) carry semantic meaning—distinguishing question formats, verified status, clinical pearls, trap words, weak lectures, and streaks at a glance. Visual noise, pure `#000000` dark surfaces, aggressive gamification chrome, and crowded multi-column dashboard walls are explicitly rejected.

**Key Characteristics:**
- Soft multi-pastel daylight radial canvas (`#F9FAFD`) paired with a calm Soft Midnight-Blue gradient dark mode (`#10203A` → `#091323`).
- Gentle ambient lift using translucent cards, subtle blue-tinted shadows, crisp `1px` borders, and frosted-glass (`12px` blur) navigation chrome.
- Five semantic pastel pill families (Sky, Sage, Lavender, Blush, Peach) with dedicated high-contrast light and midnight ink pairs.
- Tightly structured typography pairing `Inter` with tabular `JetBrains Mono` for exam countdowns, scores, card counts, and rubric marks.
- Fast, respectful micro-interactions (`150–250ms`, `MotionConfig reducedMotion="user"`) that confirm navigation and recall transitions without delaying study cadence.

## Colors

MedChamp uses a cool-neutral ink foundation anchored by a single Cobalt action accent and five softly saturated pastel families that map cleanly between Pastel Light and Soft Midnight-Blue Dark Mode.

### Primary
- **Sanctuary Cobalt Accent** (`#4F86E8`): Focus icons, active borders, progress hairlines, and PWA theme color (`--mc-accent`).
- **Cobalt Button Fill** (`#376ED4`, `4.77:1` WCAG 2.1 AA with `#FFFFFF` text): Primary CTA button rest fill (`.mc-btn-primary`, `--mc-btn-bg`), active segmented pills, and checkboxes.
- **Cobalt Hover** (`#2B5FC2`, `5.92:1`): Hover state for primary interactive actions (`--mc-btn-bg-hover`).
- **Cobalt Press / Daylight Link** (`#1D4ED8`, `6.70:1`): Active press state on primary buttons (`--mc-btn-bg-active`) and high-contrast interactive text links, active nav labels, and format tags in Light Mode.
- **Midnight Link** (`#82B8FF`): Primary interactive text links, active nav labels, focus rings, and hover accents in Midnight Dark Mode.

### Neutral (Pastel Light)
- **Daylight Canvas** (`#F9FAFD`): Base page background layered beneath three soft radial pastel washes (sky `rgba(212, 234, 255, 0.72)`, blush `rgba(252, 224, 236, 0.68)`, and sage `rgba(219, 242, 228, 0.62)`).
- **Daylight Card / Elevated Card** (`rgba(255, 255, 255, 0.94)` / `rgba(255, 255, 255, 0.97)`): Translucent white containers (`.mc-card`, `.mc-card-elevated`) that let the ambient pastel canvas whisper softly behind borders.
- **Daylight Nav Surface** (`rgba(246, 250, 255, 0.92)`): Frosted sidebar rail, mobile top bar, and mobile bottom bar (`.mc-nav-surface`).
- **Daylight Surface / Tint / Well** (`#F6FAFF` / `#F5FAFF` / `#EAF3FE`): Recessed input backgrounds, table headers, segmented-control tracks, and hover washes.
- **Daylight Active Fill** (`#DCEBFF`): Active navigation pill background and text-selection highlight.
- **Daylight Borders** (`#D7E3F4` card border, `#D2E4F8` section divider/nav hairline, `#C7DDF6` interactive input/button border).
- **Deep Navy Ink Hierarchy** (`#13294B` primary headings & body, `#3C587A` secondary copy, `#4C688C` muted labels, `#5C799B` subtle metadata/placeholders).

### Neutral (Soft Midnight-Blue Dark Mode)
- **Midnight Sky Gradient** (`#10203A` top → `#0D192D` mid → `#091323` abyss): Radial canvas background (`.dark .mc-page-bg`). Never pure black.
- **Midnight Surfaces** (`#0E1B30` recessed well/track, `#122138` standard card, `#172A46` elevated card/input/active nav pill, `#1E3557` interactive hover, `rgba(14, 27, 48, 0.96)` frosted nav surface).
- **Midnight Borders** (`#26416B` standard divider/card border, `#32548A` elevated card & interactive control border).
- **Midnight Ink Hierarchy** (`#EDF4FF` primary text, `#C2D6F2` secondary copy, `#96B2D6` muted labels and metadata).

### Semantic Pastel Families (Category & Feedback Pills)
- **Pastel Sky** (Light `#EEF6FF` / border `#BED9F7` / ink `#1D4ED8`; Dark `#132847` / `#2D558A` / `#8CC2FF`): Due queues, MTF & Flashcard badges, Shared Bank indicators, and AI ThinkingLoader status pills.
- **Pastel Sage** (Light `#EEF8F1` / border `#BDDDC8` / ink `#266042`; Dark `#112C24` / `#276650` / `#8BE2B6`): Clinical Pearls, Verified cards, SBAQ icon wells, correct answers, and success status banners.
- **Pastel Blush** (Light `#FFF2F6` / border `#F4C6D7` / ink `#9C365C`; Dark `#2D1826` / `#6F3551` / `#F9ADC7`): Weak lectures, trap words, flagged items, OSPE badges, destructive actions, and incorrect/alert states.
- **Pastel Lavender** (Light `#F4F0FF` / border `#D5C6F7` / ink `#5B3E9E`; Dark `#231C3F` / `#54428D` / `#CBB9FF`): Exam countdown badges, SEQ/SAQ format tags, AI Draft badges, and Flashcard explanation blocks.
- **Pastel Peach** (Light `#FFF7EB` / border `#F3D4A7` / ink `#8C521B`; Dark `#332512` / `#7C5924` / `#F8C982`): Daily streak flames, Clash Decks, Night-Before Hotspot repeat counts, mnemonics, hints, and Deck Admin badges.

### Hero Focus Gradient
- **Daylight Hero Wash** (`linear-gradient(135deg, #E1F0FF 0%, #FCEBF2 52%, #E4F5EB 100%)` with `#D6D9F3` border) and **Midnight Hero Wash** (`linear-gradient(135deg, #162E52 0%, #2B1D36 52%, #122D29 100%)` with `#344A72` border): Reserved strictly for primary focus hero banners (`.mc-hero-card`) such as the Home Primary Focus Card and incoming shared cohort pack callouts.

### Theme-aware colour utilities (`mc-*`)
To keep all 4 theme presets (`pastel-light` / Signature Batik, `midnight-dark`, `pink-matcha`, `liquid-chrome`) consistent across every screen and question type, `src/index.css` exposes semantic Tailwind v4 `@theme inline` colour utilities mapped to per-theme `--mc-c-*` CSS variables:

- Text & accents: `mc-ink`, `mc-sub`, `mc-muted`, `mc-link`, `mc-accent`, `mc-accent-hover`
- Borders: `mc-line`, `mc-line-strong`
- Surfaces: `mc-panel`, `mc-card`, `mc-well`, `mc-raised`

**Rule:** Always use `text-mc-ink`, `bg-mc-panel`, `border-mc-line-strong`, etc. instead of hard-coded arbitrary hex classes (`text-[#13294B]`, `bg-[#F6FAFF]`, `dark:bg-[#172A46]`, etc.) so every theme styles all screens and question formats coherently. Keep intentional fixed surfaces (e.g., `DuitNowPaymentCard.tsx` QR code wrapper and OSPE SVG diagrams) and semantic pastel feedback colours unchanged.

### Named Rules
**The Calm Sanctuary Palette Rule.** Never introduce pure `#000000` backgrounds, neon glows, or cold neutral grays (`#808080`); all neutrals remain cool-navy tinted in both Daylight (`#13294B`–`#F9FAFD`) and Midnight (`#091323`–`#EDF4FF`) modes.

**The Semantic Pastel Coding Rule.** Keep every `.mc-pill-*` family tied to its established study meaning (Sky = queue/MTF/info, Sage = verified/pearl/correct, Blush = weak/trap/error/OSPE, Lavender = countdown/SEQ/AI Draft, Peach = streak/Clash/Admin) so students recognize card metadata peripherally without reading labels.

## Typography

**Display & Body Font:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (weights 400, 500, 600, 700). Clean, legible neo-grotesque geometry tuned for dense clinical vignettes and mobile screens, with `text-wrap: balance` on headings (`h1`–`h4`) and `+0.005em` body letter-spacing in Midnight Dark mode to keep light-on-dark strokes open.

**Monospace Data Font:** `JetBrains Mono, ui-monospace, SFMono-Regular, monospace` (weights 400, 500, 600, 700). Applied to card counts, exam timers, rubric marks, format codes, and hotspot multipliers—always paired with `.tabular-nums` (`font-variant-numeric: tabular-nums`) so numbers never jitter as timers or counters update.

### Hierarchy
- **Hero Headline** (Bold 700, `24px` mobile / `30px` sm+, line-height `1.2`, tracking `-0.025em`): Primary Home focus statement.
- **Page Title** (Bold 700, `24px`, line-height `1.25`, tracking `-0.025em`): Top-of-tab headings (`Practice`, `Library`, `Create Studio`, `Analytics`).
- **Metric KPI** (Bold 700, `30px`, line-height `1.15`, tabular numerals): Daily streak count and cards due today on Home.
- **Section / Card Title** (Bold 700, `16px`–`18px`, line-height `1.35`): Format cards, simulator headers, cohort pack titles, and modal headings.
- **Body Copy** (Regular 400 / Medium 500, `14px`–`16px`, line-height `1.625`): Vignettes, descriptions, explanations, and educational disclaimer.
- **UI Label / Control** (Semibold 600, `12px`–`14px`, line-height `1.35`): Buttons, navigation labels, form labels, and toggle switches.
- **Micro Metadata & Badges** (Semibold 600 / Bold 700, `11px`–`12px`, `JetBrains Mono` for codes/counts): Lecture codes (`LEC-01 · ANA · Sem 2`), verification pills, and mobile bottom-bar captions (`10px`).

### Named Rules
**The Tabular Score Rule.** Every numerical score, countdown timer, percentage mastery, and card counter must apply `tabular-nums` (and `font-mono` for inline metadata badges) to prevent horizontal layout jitter.

## Layout

- **Application Shell:** Dual-shell responsive frame. Desktop/tablet (`md: ≥768px`) renders a sticky left sidebar rail (`240px` at `md`, `256px` at `lg`, full viewport height `h-screen`) alongside a fluid main canvas. Mobile (`<768px`) replaces the rail with a sticky top bar (`52px` + `env(safe-area-inset-top)`) and a fixed 5-tab bottom navigation bar (`64px` + `env(safe-area-inset-bottom)`).
- **Content Container:** Centered `max-w-6xl` (`1152px`) container with horizontal padding `16px` (`px-4`), `24px` (`sm:px-6`), and `40px` (`lg:px-10`), vertical padding `24px`–`32px`, and extra mobile bottom clearance (`pb-24` on `<main>`, `pb-28` on `<footer>`) above the fixed bottom bar.
- **Grid Patterns:**
  - **Home Focus Strip:** 1 column mobile, 3 equal columns (`md:grid-cols-3`, `16px` gap).
  - **Practice Format Cards:** 1 column mobile, 2 columns `sm`, 3 columns `lg` (`16px` gap, `min-h-[164px]`).
  - **Library Folder Browser:** Single-column stack on mobile/tablet; 3-column split on desktop (`lg:grid-cols-[172px_minmax(0,0.85fr)_minmax(0,1.35fr)]`, `16px` gap).
  - **Cohort Packs Hub:** 1 column mobile, 2 columns `md` (`16px` gap).
- **Spacing Rhythm:** `4px` base unit with `24px` (`space-y-6`) vertical rhythm between major page sections, `16px` (`gap-4`) between cards, and `20px`–`32px` internal card padding (`p-5` standard, `p-6 sm:p-8` hero).
- **Breakpoints:** Standard Tailwind v4 breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) plus targeted mobile micro-breakpoints (`min-[390px]`, `min-[430px]`, `min-[440px]`) in the mobile top bar.

## Elevation & Depth

Surfaces communicate hierarchy through gentle ambient lift—pairing translucent backgrounds with soft cobalt-tinted drop shadows in Daylight and deeper navy shadows in Midnight, always framed by a crisp `1px` structural border so cards remain distinct even in low-brightness environments.

### Shadow Vocabulary
- **Standard Card Ambient Lift** (`.mc-card`): Light `0 8px 24px -14px rgba(37, 99, 235, 0.14)` / Dark `0 10px 28px -16px rgba(2, 8, 18, 0.48)`. Used for standard workspace containers, filter bars, KPI cards, and folder panels.
- **Hero Focus Lift** (`.mc-hero-card`): Light `0 10px 28px -14px rgba(37, 99, 235, 0.16)` / Dark `0 14px 34px -16px rgba(3, 9, 20, 0.55)`. Used for Home primary hero and shared pack callouts.
- **Elevated Modal / Overlay Lift** (`.mc-card-elevated`): Light `0 14px 36px -14px rgba(37, 99, 235, 0.18)` / Dark `0 18px 42px -16px rgba(2, 8, 18, 0.65)`. Used for Onboarding, Install App, and Inline Card Editor modals over a translucent backdrop (`bg-[#091323]/60 backdrop-blur-xs`).
- **Navigation Frosted Glass** (`.mc-nav-surface`): `backdrop-filter: blur(12px)` over `rgba(246, 250, 255, 0.92)` (Light) or `rgba(14, 27, 48, 0.96)` (Dark), bounded by a `1px` border (`#D2E4F8` / `#26416B`).
- **ThinkingLoader Status Shadow** (`.mc-tl`): Light `inset 0 0 0 1px #BED9F7, 0 2px 8px -4px rgba(37, 99, 235, 0.16)` / Dark `inset 0 0 0 1px #2D558A, 0 4px 14px -6px rgba(2, 8, 18, 0.55)`.

### Named Rules
**The Crisp Hairline + Soft Ambient Lift Rule.** Every floating surface pairs a `1px` cool-tinted border with a negative-spread downward shadow (`-14px` to `-16px` spread), avoiding muddy gray halos or stark borderless flat boxes.

## Shapes

- **Generous Pillows (`24px` / `rounded-3xl`):** Reserved for Hero Focus cards, Timed Exam Simulator containers, Cohort Pack cards, StudyRunner question sheets, and bottom-sheet/centered modals.
- **Primary Cards & Major Actions (`16px` / `rounded-2xl`):** Standard cards, primary CTA buttons, sidebar/mobile active navigation pills, segmented tab shells, and search inputs.
- **Controls & Icon Wells (`12px` / `rounded-xl`):** Select inputs, secondary compact buttons, format icon squares (`40×40px`), filter toggle chips, and compact utility links.
- **Tight Chips (`8px` / `rounded-lg`):** Inline bulk-action triggers and inner segmented buttons.
- **Full Capsules (`9999px` / `rounded-full`):** Exam countdown badges, Home block-scope toggle pills, Library quick-filter pills, status badges (`Verified`, `AI Draft`, `Shared Bank`), and `ThinkingLoader` capsules.

## Components

### Primary Button (`.mc-btn-primary`)
Confident, calm focal CTA used for launching study sessions, simulators, and primary commits.
- **Shape & Spacing:** `16px` radius (or `12px` in compact toolbars), `48px` minimum height on primary hero CTAs (`40px`–`46px` in secondary toolbars), `12px 24px` padding, `14px` Semibold (`600`) text.
- **States:** Rest `#376ED4` / `#FFFFFF` text (`4.77:1` WCAG AA); Hover `#2B5FC2`; Active `#1D4ED8`; Focus-visible `2px solid #376ED4` (Dark `#82B8FF`) with `2px` offset; Disabled reduced opacity (`45%`–`50%`) with `cursor-not-allowed`.

### Secondary Surface Button
Low-glare companion button for secondary actions like "Upload Lecture PDF", "Test Chime & Bell", or "Share Link".
- **Shape & Spacing:** `16px` or `12px` radius, `40px`–`48px` height, `12px 20px` padding, `1px` border (`#C7DDF6` Light / `#32548A` Dark).
- **States:** Light `bg-white/85` or `#F5FAFF` → Hover `#EAF3FE` / `#FFFFFF`; Dark `#172A46` → Hover `#1E3557`.

### Hero Focus Card (`.mc-hero-card`)
The signature Home centerpiece pairing the tri-pastel daylight wash (or deep midnight wash) with balanced left-aligned copy and right-aligned CTA actions.
- **Shape & Spacing:** `24px` radius, `24px`–`32px` padding, `1px` `#D6D9F3` (Light) / `#344A72` (Dark) border, Hero Focus Lift shadow.

### Standard Card (`.mc-card`) & Format Drill Card
Modular study container used across KPI strips, Practice format launchers, Library browser columns, and Cohort Packs.
- **Shape & Spacing:** `16px` or `24px` radius, `20px`–`24px` padding, translucent white (`rgba(255,255,255,0.94)`) or Midnight card (`#122138`), `1px` border (`#D7E3F4` / `#26416B`).
- **Interactive Hover:** Format cards shift border to `#4F86E8` (Light) / `#82B8FF` (Dark), brighten title text to Cobalt/Midnight Link, and nudge the play chevron `+2px` right.

### Semantic Pastel Pills (`.mc-pill-sky`, `.mc-pill-sage`, `.mc-pill-blush`, `.mc-pill-lavender`, `.mc-pill-peach`)
Signature academic highlighter badges carrying `1px` tinted borders and high-contrast ink in both themes.
- **Usage:** Compact status badges (`rounded-full`, `4px 10px`, `11px`–`12px` Semibold), icon containers (`32×32px`–`40×40px`, `rounded-xl`), or full-width callout boxes (`rounded-2xl`, `16px` padding for Clinical Pearls and Trap Word warnings).

### Navigation Rail & Mobile Bottom Bar
Persistent 5-tab navigation (`Home`, `Practice`, `Library`, `Create`, `Analytics`) over `.mc-nav-surface` frosted glass.
- **Active State:** Spring-animated `layoutId` pill (`stiffness: 460, damping: 36, mass: 0.8`) in `#DCEBFF` / `#BED9F7` border (Light) or `#172A46` / `#32548A` border (Dark) behind `#1D4ED8` / `#82B8FF` label and icon.
- **Touch & Density:** Sidebar items enforce `min-h-[44px]`; mobile bottom bar uses a 5-column `64px` grid plus `env(safe-area-inset-bottom)`.

### Form Inputs & Collapsible Filter Controls
Clean, recessed form fields inside Practice filters, Exam Simulator forms, and Library search/toolbars.
- **Shape & Spacing:** `12px`–`16px` radius, `38px`–`44px` height, `#F6FAFF` (Light) / `#172A46` (Dark) fill, `1px` `#C7DDF6` / `#32548A` border, `focus:ring-2 focus:ring-[#4F86E8]/40`.

### AI ThinkingLoader Status Pill (`.mc-tl`)
Self-contained live status capsule (adapted from `affectui`, MIT) displayed during AI generation and Vision OCR in Create Studio.
- **Anatomy:** `34px` (`md`) or `28px` (`sm`) full-radius capsule using Pastel Sky light/dark tokens, animated 8-ray Cobalt/Midnight-Link spinner transitioning to a Sage check mark on completion, and smoothly rolling shimmer phase text (`360ms` width glide, `cubic-bezier(0.22, 1, 0.36, 1)`).

## Do's and Don'ts

### Do:
- **Do** preserve the calm 3-block Home layout above the fold (Primary Focus Card, Active Block Scope Bar, Compact 3-Card Focus Strip) and keep heavy filter matrices inside collapsible drawers or dedicated tabs.
- **Do** use semantic `.mc-pill-*` classes and `.mc-card` / `.mc-hero-card` / `.mc-btn-primary` / `.mc-nav-surface` utility classes so Pastel Light and Soft Midnight-Blue Dark Mode stay synchronized.
- **Do** pair every numeric counter, percentage, exam timer, and rubric mark with `tabular-nums` (and `font-mono` for compact metadata badges).
- **Do** keep micro-interactions fast (`150–250ms`), subtle, and wrapped inside `<MotionConfig reducedMotion="user">`.
- **Do** ensure interactive controls meet accessible contrast (`≥4.5:1` text) and comfortable touch targets (`44px` preferred on mobile, `≥24px` WCAG 2.5.8 minimum) across both Light and Midnight Dark themes.

### Don't:
- **Don't** use pure `#000000` or harsh neutral gray backgrounds in dark mode—always stay within the Soft Midnight-Blue palette (`#091323`–`#1E3557`).
- **Don't** swap pastel pill colors arbitrarily across semantic roles (e.g., never style an error/trap warning with `.mc-pill-sage` or a Clinical Pearl with `.mc-pill-blush`).
- **Don't** bypass focus-visible indicators on buttons, selects, or custom switches, or hide primary navigation chrome behind gesture-only controls.
- **Don't** add clinical-diagnosis visual tropes (e.g., red hospital cross alarms, emergency siren reds) or gamified casino popups that break MedChamp's calm educational sanctuary tone.
