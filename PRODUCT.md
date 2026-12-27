# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Malaysian pre-clinical MBBS medical students (18+, Year 1–2 / Semesters 1–4 across 10 integrated organ-system modules and 7 biomedical disciplines) revising for high-stakes End-of-Block and professional examinations under tight exam countdowns, often on mobile phones between lectures or during late-night study sessions.
- **Secondary users:** Deck Admins (authorized student curators) who validate, package, and publish shared JSON question banks (`sharedPacks` / `sharedItems`) to Firebase Firestore for cohort-wide revision.

## Product Purpose

MedChamp V2 is an active-recall MBBS exam-revision Progressive Web App (PWA) designed to help medical students drill smarter and score higher without cognitive overload. Success means a student opens the app, immediately sees their current block's exam countdown and due recall queue, completes focused high-yield drills across authentic Malaysian MBBS exam formats, identifies weak lectures and error patterns, and retains high-yield facts through adaptive spaced repetition.

## Positioning

Unlike generic flashcard apps or foreign medical question banks that only offer 5-option MCQs, MedChamp V2 locks every question and grading engine strictly to Malaysian/UiTM MBBS examination formats:
- **MTF (Multiple True/False):** Strictly 5 statements (A–E) with optional negative marking (`+1 / −0.5`), abstain protection, trap-word highlighting, and net scoring (`-10..10`).
- **SBAQ / BAQ:** Strictly 4 options (A–D) with option-by-option distractor rationales and a Clinical Pearl.
- **SEQ / SAQ / PBQ:** Granular mark-by-mark rubric grading (`0.5` / `1` mark points) using local UK/US medical keyword stemming plus optional Gemini AI rubric verification.
- **3-Min OSPE:** Timed station circuits with interactive pinned diagrams (6 built-in SVGs, uploaded high-res WebP images, and Slide-to-OSPE pin builder), flagged lab panels (`high`/`low`/`pos`/`normal`), mark-by-mark sub-questions, and synthesized Web Audio warning chimes and station bells.
- **Clash Decks:** Rapid-fire clue matching and side-by-side multi-entity comparison matrices built specifically to disambiguate look-alike diseases, drugs, and anatomical structures.
- **Flashcards & Pre-Exam Cheat Sheets:** Flip and `{{cloze}}` cards paired with auto-synthesized, read-only per-lecture Cheat Sheets (clinical pearls, trap words, and clash tables).

## Operating Context

- **Navigation & daily flow:** A calm 5-tab architecture — **Home**, **Practice**, **Library**, **Create**, and **Analytics** — backed by a 30-second first-run onboarding modal (pick active module + optional exam date).
- **Home discipline:** Calm by default with strictly 3 blocks above the fold (Primary Focus Card + Exam Countdown, Active Block Scope Switcher defaulting to the student's current module, and a Compact Focus Strip showing daily streak, cards due today, and top 2 weak lectures).
- **Devices & connectivity:** Used as an installable home-screen PWA on iOS/Android phones (standalone safe areas, offline-first IndexedDB + service worker caching) and on laptops/tablets for bulk PDF lecture upload, JSON import/export, and timed mock papers.
- **Study rituals:** Daily FSRS spaced-repetition sprints, Night-Before Hotspots (repeated past-year items), timed OSPE bell circuits, peer sharing via `?pack=` cohort links and the Batch Deck Hub, and lecture-to-card generation via PDF text extraction, offline Tesseract OCR, Gemini Vision OCR, past-year bank parsing, and topic generation.

## Capabilities and Constraints

- **Strictly educational compliance:** MedChamp is strictly an educational exam-revision tool for medical students—never clinical diagnosis, patient management, or medical advice. The educational disclaimer must remain visible in the footer.
- **Free launch first:** Zero paywalls or checkout UI during community trust-building (only an optional future-ready `subscriptions/{uid}` schema hook).
- **Curriculum taxonomy lock:** 4 Semesters, 10 Modules (`MSK`, `CVS`, `RESPI`, `URS`, `CNS`, `GIT`, `HNL`, `REPRO`, `ENDOCRINE`, `ICD`), and 7 Disciplines (`ANA`, `PHY`, `PAT`, `PHM`, `BMM`, `MMP`, `PH`).
- **Adaptive scheduling & persistence:** FSRS spaced repetition engine with offline IndexedDB persistence, optional Google Sign-In cloud sync via backward-compatible Firestore collections (`studyItems`, `reviewStates`, `cohortPacks`, `cardAnnotations`, `dailyActivity`, `sharedItems`, `sharedPacks`, `aiExplanationCache`), and high-res WebP offload for OSPE media.
- **AI safety & transparency:** Server-authenticated Gemini AI routes (`/api/ai/*` with Firebase ID token verification, shared `aiExplanationCache`, quiet per-user daily limits, or optional tab-memory BYOK session key). AI-generated items default to `AI Draft` status until student-reviewed and marked `Verified`.
- **Zero V1 feature removal:** All MedChamp V1 capabilities (keyboard shortcuts in StudyRunner, audio station bells, PDF/OCR/PYQ studios, Deck Admin publishing, JSON backup export/import) must remain intact.

## Brand Commitments

- **Name & domain:** MedChamp (`https://medchamp-study.com/`)
- **Tagline:** "Drill Smarter. Score Higher"
- **Attribution:** "made by atoy"
- **Voice:** Calm, focused, supportive, and academically precise — reducing exam stress rather than gamifying anxiety.
- **Visual identity constraint:** Preserve MedChamp's established Pastel Light (`#F9FAFD` / `#4F86E8`) and Soft Midnight-Blue Dark Mode (`#10203A` → `#091323`) identity (documented separately in `DESIGN.md`).

## Evidence on Hand

- **PWA & brand assets:** `public/manifest.webmanifest`, `public/sw.js`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-192.png`, `public/icon-maskable-512.png`, `public/apple-touch-icon.png`, `public/og-image.png`, `public/favicon-32x32.png`, `public/favicon.ico`.
- **Curriculum & question banks:** `src/data/taxonomy.ts` (4 semesters, 10 modules, 7 disciplines) and built-in lazy-loaded seed banks totaling 1,350 curated UiTM MBBS cards across MSK, URS, and GIT (verified via `src/utils/studyLogic.test.ts` and `src/utils/uitmExamFormat.test.ts`).
- **Absences (do not fabricate):** No published student testimonials, cohort pass-rate benchmarks, institutional endorsements, or pricing tiers exist yet.

## Product Principles

1. **Calm focus over dashboard clutter:** Surface one active block and one clear next action on Home; tuck filter matrices, bulk tools, and simulators into dedicated tabs and collapsible drawers.
2. **Exam fidelity above generic convenience:** Never compromise Malaysian MBBS question constraints (5-statement MTF, 4-option SBAQ, granular SEQ/OSPE rubrics) for generic templates.
3. **Offline-first, zero-friction revision:** Every study flow, local rubric grader, timer bell, and cached bank must work reliably on mobile phones even with unstable campus Wi-Fi.
4. **Trustworthy active recall:** Clearly separate `Verified` items from `AI Draft` content, cite lecture sources, and keep all framing strictly educational.

## Accessibility & Inclusion

- **Target standard:** WCAG 2.1 AA across both Pastel Light and Midnight Dark modes (minimum 4.5:1 normal text contrast, 3:1 large text/UI component contrast).
- **Motion sensitivity:** Honor `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and intentional non-destructive CSS reduced-motion fallbacks.
- **Input & mobility:** Full keyboard operation in active study sessions (`Arrow` keys, `Space`, `Enter`, `1`/`2`/`3` confidence ratings), visible keyboard focus states, and comfortable mobile touch targets (44×44px target goal, ≥24×24px WCAG 2.5.8 minimum) with iOS/Android notch and home-indicator safe-area support.
