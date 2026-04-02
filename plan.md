# plan.md — Astrolabe Landing Page (React + FastAPI + MongoDB)

## 1. Objectives
- Ship a premium, dark, cinematic landing page for **Astrolabe** with 11 sections and strong glass/3D depth.
- Capture two lead types via working forms:
  - **Relocators waitlist** → `POST /api/waitlist/relocator` → `waitlist_relocators`
  - **Providers leads** → `POST /api/waitlist/provider` → `waitlist_providers`
- Implement animation system using **CSS keyframes + IntersectionObserver** (no new npm packages), respecting `prefers-reduced-motion`.
- Ensure responsive UX (mobile-first), zero compile errors, and end-to-end tested data flow.

## 2. Implementation Steps

### Phase 1 — Core Flow POC (API + DB + simple submit UI)
**Goal:** prove MongoDB persistence + API contract + client fetch works before building the full cinematic UI.

**User stories (POC)**
1. As a relocator, I can submit my details and see a success state so I know I’m on the waitlist.
2. As a provider, I can submit my company details and see a success state so I know my lead was received.
3. As a user, I see clear validation errors if I miss required fields.
4. As a user, I’m protected from double-submitting while the request is in-flight.
5. As an admin/dev, I can confirm records appear in MongoDB collections with timestamps.

**Backend (FastAPI)**
- Add Mongo connection helper (env-driven URI/db).
- Create models/schemas for both payloads; validate required fields.
- Implement endpoints:
  - `POST /api/waitlist/relocator`
  - `POST /api/waitlist/provider`
- Insert documents with `created_at`, `source="landing"`.
- Return `{ ok: true }` + minimal metadata.

**Frontend (React)**
- Add a temporary `/poc` route with two minimal forms.
- Implement `fetch` calls, loading/success/error states.

**POC validation**
- Manual test: submit both forms → verify Mongo inserts.
- Negative tests: missing required fields, invalid email.
- Do not proceed until both flows are stable.

---

### Phase 2 — V1 App Development (full landing page + animations + forms)
**Goal:** build the full 11-section premium landing page around the proven endpoints.

**User stories (V1)**
1. As a visitor, I can instantly understand what Astrolabe does from the hero and supporting sections.
2. As a visitor, I can smoothly navigate to any section via the fixed glass navbar.
3. As a relocator, I can submit the waitlist form with confidence (clear fields, privacy microcopy, success state).
4. As a provider, I can submit a lead with all necessary service details (service type, coverage, message).
5. As a mobile user, I can access all sections with a clean hamburger nav and readable typography.

**Design system + styling**
- Add Google Fonts (Instrument Serif italic for headings, Barlow for body) and wire via Tailwind/CSS.
- Create reusable CSS utilities:
  - `.liquid-glass`, `.glass-card`, `.glass-button`, `.glass-nav`
  - inner highlight + subtle border + backdrop blur
- Establish global palette: near-black bg, off-white text, muted blue/teal accents.

**Page structure (11 sections)**
1. **Navbar (fixed, pill, glass)**: anchors + smooth scroll + hamburger on mobile.
2. **Hero (100vh)**: particle background (CSS), rotating CSS globe, word-by-word blur reveal headline, stat counters.
3. **Pain Points**: 4 glass cards, hover lift + glow.
4. **How It Works**: 4-step horizontal flow with connecting lines (responsive stack on mobile).
5. **Dual Audience Split**: relocators vs providers columns + tailored bullets.
6. **Features**: 6 cards (3x2 desktop, 1x6 mobile).
7. **Visual Storytelling**: stacked floating glass UI cards + parallax (scroll-based transform).
8. **Waitlist Form**: posts to relocator endpoint; robust states.
9. **Provider Form**: posts to provider endpoint; robust states.
10. **FAQ**: 6-item accordion (React state) + smooth height animation.
11. **Final CTA + Footer**: minimal links + brand lockup.

**Animations (no libs)**
- IntersectionObserver-based `reveal-on-scroll` (fade + translateY 30px).
- Hero word-by-word reveal: split text into spans; CSS blur/fade with stagger.
- Stat count-up: JS count animation triggered once on intersection.
- Globe rotation: CSS keyframes.
- Implement `prefers-reduced-motion` fallbacks (disable transforms/staggers/counters).

**Form UX**
- Client-side required checks + basic email validation.
- Disable submit during loading; show inline error; show success confirmation + reset option.

**Phase 2 checkpoint testing (1 round E2E)**
- Run the app, verify all anchors, mobile nav, animations don’t break layout.
- Submit both forms and confirm DB inserts.

---

### Phase 3 — Hardening + Quality Pass
**Goal:** stabilize UX, accessibility, and resilience.

**User stories (Hardening)**
1. As a keyboard user, I can tab through nav, accordions, and forms with visible focus.
2. As a motion-sensitive user, animations are reduced automatically.
3. As a user on slow networks, I see loading states and no UI freezes.
4. As a user, I don’t lose my typed form data if a submission fails.
5. As a maintainer, I can adjust section content/styles without touching core logic.

**Tasks**
- Accessibility: focus states, aria labels for accordion/nav, form field associations.
- Error handling: backend returns consistent validation errors; frontend displays mapped messages.
- Add simple spam mitigation MVP (e.g., honeypot field + server-side ignore).
- Refactor UI into small components (Section, GlassCard, AccordionItem, FormField).
- Add basic rate limiting guard (lightweight in-app check) if needed.

**Phase 3 checkpoint testing (1 round E2E)**
- Regression test across desktop/mobile widths.
- Validate reduced-motion mode.
- Re-submit forms multiple times and confirm consistent behavior.

---

### Phase 4 — Optional Enhancements (only after approval)
**User stories (Enhancements)**
1. As a visitor, I can see social proof (logos/quotes) to build trust.
2. As a relocator, I can choose “cities/countries” from suggestions for faster entry.
3. As a provider, I can upload a brochure/link for richer lead capture.
4. As the team, we can export leads or receive email notifications.
5. As an operator, we can view a simple admin dashboard for submissions.

**Candidates**
- Admin export endpoint (CSV) or simple admin page (no auth unless requested).
- Email notification integration (would require new external integration + POC).

## 3. Next Actions
1. Implement FastAPI Mongo connection + both POST endpoints + schema validation.
2. Build `/poc` minimal page with two forms calling the endpoints.
3. Manually verify inserts in MongoDB; fix until stable.
4. Build the full 11-section landing page with glass system + animations.
5. Run one full end-to-end test pass (nav, mobile, both forms, FAQ, reduced motion).

## 4. Success Criteria
- Both endpoints reliably insert valid documents into correct MongoDB collections.
- Landing page matches design direction: pure dark cinematic + liquid glass + depth.
- All 11 sections render correctly; responsive behavior verified.
- Animations work without libraries and respect `prefers-reduced-motion`.
- Forms have clear loading/success/error states; no double-submit; no console/compile errors.
