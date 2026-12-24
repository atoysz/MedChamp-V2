# MedChamp V2 — Engineering & Product Rules (`GEMINI.md`)

## 1. Mission & Non-Negotiable Rules
- **Product:** MedChamp V2, an active-recall MBBS exam revision PWA for 18+ medical students.
- **Compliance:** Strictly an educational exam-revision tool—never position or output clinical diagnosis, patient management, or medical advice. Keep the educational disclaimer in the footer.
- **Zero Feature Removal:** Preserve 100% of MedChamp V1 (`github.com/atoysz/medchamp-study`) features. Reorganize and upgrade them into V2's cleaner UX—never drop a V1 capability.
- **Free Launch First:** Do NOT add payment walls or checkout UI yet. Keep access free while building trust (optionally leave a clean `subscriptions/{uid}` schema hook for future DuitNow QR / FPX integration).

## 2. Strict Exam-Accuracy Specs (MBBS Format Lock)
Never deviate from these exact question and grading rules:
- **MTF (Multiple True/False):** Strictly **5 statements (A–E)** per question. Preserve V1's optional negative marking (`+1 / -0.5`), abstain support, trap-word highlighting, and net score (`-10..10`).
- **SBAQ / BAQ:** Strictly **4 choices (A–D)** per question (never 5), with option-by-option rationales and a Clinical Pearl.
- **SEQ / SAQ / PBQ:** Strictly **mark-by-mark rubric grading** (matching V1's `gradeSeqLocally` keyword-stemming rubric + optional Gemini AI rubric grader). Show exact marks earned (e.g., `3/4`) and which specific rubric points were hit vs. missed—never just an overall text answer.
- **Clash Decks:** Port **V1's exact Clash Deck mechanics and drill flow**, styled cleanly inside V2.
- **OSPE:** Keep **V2's upgraded OSPE visual layout** (`OspeDiagram.tsx`), paired with **V1's exact OSPE question types**: 6 built-in SVGs, uploaded images, PDF-slide-to-OSPE pin builder, lab panels with `high`/`low`/`pos`/`normal` flags, mark-by-mark sub-questions, countdown timer, and V1's Web Audio chime/station bell (`examAudio.ts`).
- **Flashcards:** Support both **Flip** and `{{cloze}}` deletion cards with hints and pearls.

## 3. UX & Visual Guardrails
- **5-Tab Navigation:** `Home`, `Practice`, `Library`, `Create`, `Analytics`.
- **Home Tab (Calm by Default):** Keep strictly 3 calm blocks above the fold (Primary Focus Card + Exam Countdown, Active Block Switcher defaulting to the student's current module, Compact Focus Strip with streak/due/top 2 weak lectures). Never dump full filter matrices or Exam Simulator forms back onto Home.
- **30-Second Guided Onboarding:** Keep `OnboardingModal.tsx` (pick active module + optional exam date → instant 3-card warm-up or dashboard).
- **Exact V1 Color & Midnight Theme (`src/index.css`):** Keep the Light Mode multi-pastel radial canvas (`#F9FAFD`, sky/blush/sage washes, `.mc-hero-card`, `#4F86E8` buttons, all 5 pastel pill classes) and Midnight Dark Mode (`#10203A → #0D192D → #091323`).
- **V2 Additions to Implement:**
  1. FSRS-style adaptive spaced repetition engine (upgrading V1's fixed intervals).
  2. Pre-Exam **Cheat Sheet** read-only toggle per lecture in Library (clinical pearls, trap words, Clash tables).
  3. Browsable **Batch Deck Hub** alongside existing `?pack=` Cohort Packs.
  4. High-res OSPE image support (compressed WebP + external/cloud storage instead of raw Firestore 24 KB JSON strings).

## 4. Architecture & Token-Saving Rules
- **Stay Modular:** Keep React components focused and modular (avoid creating 1,500+ line monoliths like V1). Put pure scoring, filtering, and FSRS logic in `src/utils/` with unit tests.
- **Port V1 Logic Directly (Don't Rewrite from Scratch):** Reuse proven V1 modules—`taxonomy.ts`, all 74 curated `seedDeck` items (split/lazy-loaded by module), `parser.ts`, `pdfExtractor.ts` (`pdfjs-dist` + `tesseract.js`), `lectureGenerator.ts`, `examAudio.ts`, `firestoreStore.ts`, `firestore.rules`, and `StudyRunner` keyboard shortcuts (`Arrow` keys, `Space`, `Enter`, `1`, `2`).
- **Firestore Collections (Backward-Compatible):** Preserve `studyItems`, `reviewStates`, `cohortPacks`, `cardAnnotations`, `dailyActivity`, and Deck Admin `sharedItems` (`isDeckAdmin()`). Add `aiExplanationCache` for shared AI responses.
- **Backend (`server.js`):**
  - Keep Firebase Admin ID token verification on all `/api/ai/*` routes.
  - Upgrade off `gemini-2.5-flash` to a current fast, low-cost Gemini model (configured via env var with safe default).
  - Check `aiExplanationCache` before calling Gemini; enforce quiet per-user daily AI rate limits; never expose API keys to the client.
- **PWA & Branding:** Generate `icon-192.png`, `icon-512.png`, and `apple-touch-icon.png` from `public/icon-v2-master.png`, and restore `manifest.webmanifest` + `sw.js`.

## 5. Verification Before Finishing Any Milestone
1. Run `npm run lint` (`tsc --noEmit`) with zero TypeScript errors.
2. Run unit tests (`studyLogic.test.ts` + FSRS/rubric tests) and ensure all pass.
3. Run `npm run build` and verify clean production bundle output.
4. Check mobile viewport layout and both Light + Midnight themes.
