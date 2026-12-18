# Nik Akman & Associates — Website Plan (v0.5)

_Last updated: 2026-12-18 · Status: Phase 2: site built on dev branch, awaiting content confirmation and hosting_

## 1. Brief

| Item | Decision |
|---|---|
| Business | Accounting services (registered practice) |
| Goals | Enquiries, portfolio, stronger business outlook and identity. Prospects research the firm online before engaging |
| Audience | Private clients (individuals, sole proprietors, SMEs) |
| Language | English + Bahasa Melayu, switchable on every page |
| Brand | NA monogram logo (navy + red), vector extracted from signage artwork |
| Content available | Company profile 2023, signage artwork (Denai Alam), business cards (FTSC / NAMS), logo sheet |
| Domain | Not yet registered; to buy. Recommend `naassociates.com.my` (already printed on signage) |
| Repository | To be made private |

## 2. Workflow

```
_inbox uploads → build on claude/* branch → automatic preview link → review on phone + laptop
              → revisions → Pull Request → merge to main → live on domain
```

Nothing reaches the live site until the Pull Request into `main` is approved.

## 3. Technology

- **Astro** (static site): fast, no database, no plugins to patch, low lifecycle cost
- Plain CSS design system + small vanilla scripts (Tailwind/GSAP dropped: fewer dependencies, lower upkeep)
- Routes `/en/...` and `/ms/...`; root `/` redirects by browser language; language switch keeps the same page
- Self-hosted fonts (Barlow, Barlow Condensed): no third-party font requests
- Node.js ≥ 22.23.4 required to build (Astro 7)
- **Hosting:** Cloudflare (recommended) or Netlify. Free tier allows commercial use, has a preview link per branch, free SSL, and works with private repos. _Verify current free-tier terms at sign-up._
- **Contact form:** serverless function or form service, decided with hosting

## 4. Design direction: "canggih, but credible"

Accounting = trust, precision, being current.

- Light, clean base with deep tones from the logo; dark sections only for emphasis
- Data-inspired motion: animated lines, figures, ledger/grid patterns (no heavy 3D)
- Bento-grid service tiles, liquid-glass navigation, large confident typography
- Smooth page transitions (View Transitions), subtle micro-interactions
- Persistent mobile CTAs: **WhatsApp us** / **Book a consultation**
- Real photography (principal, team, office). No stock "handshake" photos

**Non-negotiables:** mobile-first; Core Web Vitals "good" (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1);
honours reduced-motion settings; accessible contrast.

**Chosen direction (2026-12-18): Concept C · Monogram.** Condensed uppercase type, NA monogram, logo-angle diagonals, red service band.

## 5. Sitemap (services to confirm from company profile)

| Page | Content |
|---|---|
| Home | Hero, who we help, services snapshot, why us, key facts, CTA |
| About | Firm story, principal/team, registrations and licences |
| Services | One section/page per service actually offered |
| Who we help | Individuals, sole proprietors, SMEs, startups |
| Portfolio | Sectors served and engagement types; no client names without consent |
| Insights (optional) | Tax deadlines, Budget updates, e-Invoicing explainers (good for SEO) |
| FAQ | Common private-client questions |
| Contact | Form, WhatsApp, map, office hours |
| Footer | SSM no., licence/registration nos., privacy notice, disclaimer |

## 6. Domain and email

- Recommended: `.com.my` (requires SSM documents via a MYNIC-accredited registrar)
- Candidates: `nikakman.com.my`, `nikakmanassociates.com.my`. **Availability not checked**
- Consider also holding the matching `.com`
- Recommended: business email on the domain (Google Workspace or Microsoft 365)

## 7. Compliance: to verify, not assumed

| Item | Status |
|---|---|
| MIA By-Laws on professional conduct: rules on publicity/marketing (claims, testimonials, naming clients) | **Verify** with principal / MIA |
| Licence/registration numbers to display (tax agent, MIA firm no., SSM) | Firm to confirm |
| PDPA 2010 (amended 2024): privacy notice for contact form | Legal requirement; wording to be reviewed |
| General disclaimer: site content is not financial/tax advice | Recommended |

## 8. Phases

| Phase | Output | Owner |
|---|---|---|
| 0 Discovery | Answers + `_inbox` uploads | Client |
| 1 Concepts | 2–3 style options, pick one | Claude, then client |
| 2 Build | Full bilingual site + preview link | Claude |
| 3 Content & SEO | Copy from profile, metadata, schema, sitemap | Claude drafts, client verifies |
| 4 Review | Device testing, revisions | Both |
| 5 Launch | PR → main, domain DNS, Search Console, form test | Claude + client (accounts/DNS) |

## 9. Open items

- [ ] Make repository private
- [x] Company profile + business cards + signage received (held locally until repo is private)
- [x] Logo vector extracted from signage artwork (original AI file still preferred)
- [x] Section 11 confirmed (contact details and N028 pending)
- [ ] Who updates the site after launch (via Claude, or staff edit panel)?
- [ ] Reference websites liked/disliked
- [ ] Enquiry email + WhatsApp number
- [ ] Buy domain (recommend `naassociates.com.my`)
- [x] Site built: 5 pages × 2 languages + 404 (dev branch)
- [ ] Create Cloudflare/Netlify account and connect GitHub (build `npm run build`, output `dist`)
- [ ] BM proofreader identified
- [ ] Principal/team/office photos

## 10. Brand palette (from logo vector)

| Role | Colour | Notes |
|---|---|---|
| Primary navy | `#2A367E` | Logo "N" + rule. 10.9 : 1 on white: safe for text |
| Accent red | `#EC1D27` | Logo "A". 4.4 : 1 on white: **large text / shapes only** |
| Red for small text/links | `#C8141F` | Darkened for AA contrast (5.9 : 1 on white) |
| Deep navy (dark sections) | `#141A3D` | Proposed; white text 16.9 : 1 |
| Red on dark | `#FF4D55` | Proposed; 5.2 : 1 on deep navy |
| Neutrals | off-white / cool greys | Proposed |

Do not put red text directly on the logo navy (2.5 : 1, unreadable).
Logo has a white keyline around the "A"; a clean single-colour/reversed version will be prepared for dark backgrounds.
Typefaces on existing artwork: Helvetica Neue Condensed (wordmark), Myriad Pro. Web fonts to be proposed.

## 11. Confirmed facts (client, 2026-12-18)

| # | Item | Decision |
|---|---|---|
| 1 | Website scope | **Nik Akman & Associates (0304805-V) only.** Sister firms not featured |
| 2 | Offices | Kota Bharu (main) + **Selangor: Denai Alam, Shah Alam**. Oasis Centum PJ not used |
| 3 | Phone / WhatsApp / email | _Pending: client to decide_ |
| 4 | Audit scope | **Cooperative audit** (not statutory company audit) |
| 5 | Principal's title | **Chartered Accountant** |
| 6 | Reg. no. N028 | _Pending: client to confirm issuing body_ |
| 7 | ICMA | **Institute of Cooperative & Management Accountants** |
| 8 | Memberships | All current: CTIM, ACA, MIA, ICMA, M.A.T.A, AMCAF (logo-use permission still advisable) |
| 9 | Domain | To buy |
| 10 | Tax agent licence no. | **Not shown** for now |

Services for the site: Cooperative Audit · Tax Advisory, Compliance & Consultancy · Accounting · Company Secretarial · Company & Business Formation · Corporate Business Advisory.

Typos spotted on existing print (not carried to website): "Practicioner" (FTSC cards), "www.namscom.my" (one NAMS card), "The Principle" → Principal (profile).

## 12. Pre-launch content checklist

Drafted from the 2023 company profile, so the firm must confirm each item before `main` goes live.

| # | Item | Where |
|---|---|---|
| 1 | Service descriptions and "Typically includes" bullets for all six services | `src/data/site.ts` → `services` |
| 2 | Principal's credentials list (CA Australia, MAICSA, CTP, licensed tax agent, cooperative auditor) | `src/data/site.ts` → `principal` |
| 3 | "Close to three decades" experience line for the principal | `src/i18n/ui.ts` → `about.principalP` |
| 4 | "Overseen by a Chartered Accountant and licensed tax agent" claim | `src/i18n/ui.ts` → `why.2p` |
| 5 | Membership names, esp. ACA = "Certified Accountant Malaysia" | `src/data/site.ts` → `memberships` |
| 6 | Kota Bharu Branch 1 (Lot 4, 2nd Floor, No. 268): include or not? Currently omitted | `src/data/site.ts` → `offices` |
| 7 | Contact details: WhatsApp, phone, email, office phones | `src/data/site.ts` → `contact`, `offices[].phone` |
| 8 | Contact form service (decide with hosting) | `contact.formEndpoint` |
| 9 | Privacy notice wording (DRAFT): review against PDPA 2010 (as amended) | `src/pages/[lang]/privacy.astro` |
| 10 | BM proofread by a fluent reader | `src/i18n/ui.ts`, `src/data/site.ts` |
| 11 | Principal portrait + office photos (placeholder in About) | `_inbox/photos/` |
| 12 | Firm registration no. N028: issuing body, then show in footer | `firm.firmRegNo` |
| 13 | Domain: if not `naassociates.com.my`, update `astro.config.mjs` and `public/robots.txt` | |
| 14 | Membership logo use permission (logos not yet on site; text only) | |
