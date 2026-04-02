# plan.md — Astrolabe Landing Page (React + FastAPI + MongoDB)

## 1. Objectives
- ✅ Ship a premium, dark, cinematic landing page for **Astrolabe** with glass/3D depth and a pure-black aesthetic.
- ✅ Capture two lead types via working forms:
  - **Relocators waitlist** → `POST /api/waitlist/relocator` → `waitlist_relocators`
  - **Providers leads** → `POST /api/waitlist/provider` → `waitlist_providers`
- ✅ Implement an animation system using **CSS keyframes + IntersectionObserver** (no new npm packages), respecting `prefers-reduced-motion`.
- ✅ Ensure responsive UX (mobile-first), zero compile errors, and end-to-end tested data flow.
- 🔜 (Optional hardening) Improve accessibility polish, spam mitigation, and error-message consistency.

## 2. Implementation Steps

### Phase 1 — Core Flow POC (API + DB + simple submit UI)
**Status:** ✅ Completed (implemented directly and tested via curl + DB verification).

**Goal:** prove MongoDB persistence + API contract + client fetch works before building the full cinematic UI.

**User stories (POC)**
1. ✅ As a relocator, I can submit my details and see a success state so I know I’m on the waitlist.
2. ✅ As a provider, I can submit my company details and see a success state so I know my lead was received.
3. ✅ As a user, I see clear validation errors if I miss required fields.
4. ✅ As a user, I’m protected from double-submitting while the request is in-flight.
5. ✅ As an admin/dev, I can confirm records appear in MongoDB collections with timestamps.

**Backend (FastAPI)**
- ✅ Mongo connection via env (`MONGO_URL`, `DB_NAME`) using Motor.
- ✅ Create models/schemas and validate required fields.
- ✅ Implement endpoints:
  - ✅ `POST /api/waitlist/relocator`
  - ✅ `POST /api/waitlist/provider`
- ✅ Insert documents with `created_at` and `source="landing_page"`.
- ✅ Return `{ ok: true, message: ... }` success payloads.
- ℹ️ Note: For missing required fields, FastAPI/Pydantic can return **422** (expected behavior) in addition to custom **400** checks.

**Frontend (React)**
- ⏭️ Planned `/poc` route was **skipped**; testing performed via curl and then integrated directly into final landing page forms.

**POC validation**
- ✅ Manual test: submit both payloads → verify inserts in MongoDB.
- ✅ Negative tests: missing required fields, invalid email.

---

### Phase 2 — V1 App Development (full landing page + animations + forms)
**Status:** ✅ Completed.

**Goal:** build the full premium landing page around the proven endpoints.

**User stories (V1)**
1. ✅ As a visitor, I can instantly understand what Astrolabe does from the hero and supporting sections.
2. ✅ As a visitor, I can smoothly navigate to any section via the fixed glass navbar.
3. ✅ As a relocator, I can submit the waitlist form with confidence (clear fields, success state).
4. ✅ As a provider, I can submit a lead with all necessary service details.
5. ✅ As a mobile user, I can access all sections with a clean hamburger nav and readable typography.

**Design system + styling**
- ✅ Added Google Fonts: **Instrument Serif** (headings) + **Barlow** (body).
- ✅ Implemented liquid glass CSS utilities:
  - `.liquid-glass`, `.glass-card`, `.glass-button`, `.glass-nav`
  - Backdrop blur, subtle borders, inner highlights, premium shadows.
- ✅ Established global palette: pure/near-black background, off-white text, muted teal/blue accents.
- ✅ Implemented custom globe + particles visuals (CSS-only).

**Page structure (11 sections)**
1. ✅ **Navbar (fixed, pill, glass)**: anchors + smooth scroll + hamburger on mobile.
2. ✅ **Hero (100vh)**: particle background, rotating CSS globe, word-by-word blur reveal, stats counters.
3. ✅ **Pain Points**: 4 glass cards with hover lift + glow.
4. ✅ **How It Works**: 4-step flow layout (responsive).
5. ✅ **Dual Audience Split**: relocators vs providers panels + targeted CTAs.
6. ✅ **Features**: 6 cards in a responsive grid.
7. ✅ **Visual Storytelling**: stacked floating cards + parallax-like scroll transforms (reduced-motion safe).
8. ✅ **Waitlist Form**: posts to relocator endpoint; loading/success/error states.
9. ✅ **Provider Form**: posts to provider endpoint; loading/success/error states.
10. ✅ **FAQ**: 6-item accordion.
11. ✅ **Final CTA + Footer**: minimal links + brand lockup.

**Animations (no libs)**
- ✅ IntersectionObserver-based `reveal-on-scroll` (fade + translateY).
- ✅ Hero word-by-word reveal using span transitions.
- ✅ Stat count-up animation triggered when in view.
- ✅ Globe rotation + pulse, particle drift, route dash animations.
- ✅ `prefers-reduced-motion` respected via CSS and JS checks.

**Form UX**
- ✅ Client-side required checks + basic email validation.
- ✅ Disable submit during loading.
- ✅ Inline error message and clear success confirmation states.

**Phase 2 checkpoint testing (1 round E2E)**
- ✅ Verified anchors, smooth scroll, mobile nav.
- ✅ Verified animations do not break layout.
- ✅ Submitted both forms and confirmed DB inserts.

---

### Phase 3 — Hardening + Quality Pass
**Status:** 🔜 Optional / Recommended next.

**Goal:** stabilize UX, accessibility, and resilience.

**User stories (Hardening)**
1. As a keyboard user, I can tab through nav, accordions, and forms with visible focus.
2. As a motion-sensitive user, animations are reduced automatically.
3. As a user on slow networks, I see loading states and no UI freezes.
4. As a user, I don’t lose my typed form data if a submission fails.
5. As a maintainer, I can adjust section content/styles without touching core logic.

**Tasks**
- Accessibility: confirm focus states and add/verify `aria-*` where needed (nav + accordion + forms).
- Error handling consistency: optionally normalize backend errors to a consistent JSON envelope.
- Spam mitigation MVP: honeypot input + server-side ignore.
- Resilience: optional retry guidance on network failure.
- (Optional) Refactor UI further into smaller presentational components if desired.

**Phase 3 checkpoint testing (1 round E2E)**
- Regression test across desktop/mobile widths.
- Validate reduced-motion mode.
- Re-submit forms multiple times and confirm consistent behavior.

---

### Phase 4 — Optional Enhancements (only after approval)
**Status:** 📌 Backlog.

**User stories (Enhancements)**
1. As a visitor, I can see social proof (logos/quotes) to build trust.
2. As a relocator, I can choose cities/countries from suggestions for faster entry.
3. As a provider, I can upload a brochure/link for richer lead capture.
4. As the team, we can export leads or receive email notifications.
5. As an operator, we can view a simple admin dashboard for submissions.

**Candidates**
- Admin export endpoint (CSV) or simple admin page.
- Email notification integration.
- Provider verification workflow.

## 3. Next Actions
1. ✅ Backend endpoints + Mongo inserts are complete and verified.
2. ✅ Landing page V1 is complete and deployed in the current React app.
3. 🔜 If desired: complete Phase 3 hardening tasks (a11y polish + spam mitigation + error normalization).
4. 🔜 If desired: implement Phase 4 enhancements (social proof, exports, notifications).

## 4. Success Criteria
- ✅ Both endpoints reliably insert valid documents into correct MongoDB collections.
- ✅ Landing page matches design direction: pure dark cinematic + liquid glass + depth.
- ✅ All sections render correctly; responsive behavior verified.
- ✅ Animations work without libraries and respect `prefers-reduced-motion`.
- ✅ Forms have clear loading/success/error states; no double-submit; no console/compile errors.
- ✅ Testing results: **Backend 100%**, **Frontend 98% (minor note only)**, **Integration 100%**.