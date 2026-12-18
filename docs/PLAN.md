# Nik Akman & Associates — Website Plan (v0.3)

_Last updated: 2026-12-18 · Status: Discovery (Phase 0): source documents received, facts to confirm_

## 1. Brief

| Item | Decision |
|---|---|
| Business | Accounting services (registered practice) |
| Goals | Enquiries, portfolio, stronger business outlook and identity. Prospects research the firm online before engaging |
| Audience | Private clients (individuals, sole proprietors, SMEs) |
| Language | English + Bahasa Melayu, switchable on every page |
| Brand | NA monogram logo (navy + red), vector extracted from signage artwork |
| Content available | Company profile 2023, signage artwork (Denai Alam), business cards (FTSC / NAMS), logo sheet |
| Domain | `naassociates.com.my` is printed on signage. **Confirm whether it is registered** |
| Repository | To be made private |

## 2. Workflow

```
_inbox uploads → build on claude/* branch → automatic preview link → review on phone + laptop
              → revisions → Pull Request → merge to main → live on domain
```

Nothing reaches the live site until the Pull Request into `main` is approved.

## 3. Technology

- **Astro** (static site): fast, no database, no plugins to patch, low lifecycle cost
- **Tailwind CSS** for styling, **GSAP** for motion
- Astro i18n routing: `/en/...` and `/ms/...` with language toggle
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

**Next design step:** 2–3 style concepts (hero + one section each) to choose from before the full build.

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
- [ ] Confirm items in section 11
- [ ] Who updates the site after launch (via Claude, or staff edit panel)?
- [ ] Reference websites liked/disliked
- [ ] Enquiry email + WhatsApp number
- [ ] Confirm status of `naassociates.com.my`; register if not held
- [ ] Create Cloudflare/Netlify account and connect GitHub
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

## 11. Source facts: confirm before use

Only confirmed facts will be published.

| # | Item | What the documents say | Confirm |
|---|---|---|---|
| 1 | Website scope | Materials cover 3 entities: Nik Akman & Associates (0304805-V), Focus Tax & Secretarial Consultancy (0201529-D), Nik Akman Accounting & Management Services (KT0120664-M); profile also mentions N&T Associates | NAA only, or NAA as the group site with sister firms? |
| 2 | Selangor branch | Profile + signage: Denai Alam, Shah Alam. Business cards: Oasis Centum, Ara Damansara, PJ | Which is current (or both)? |
| 3 | Phone / email | Different numbers and Gmail/Yahoo addresses across profile, cards, signage | One enquiry phone, one WhatsApp, one email for the site |
| 4 | Audit scope | Profile: "Audit and Assurance", Chartered Cooperative Auditor. Cards: no audit. Signage: "Accounting & Auditing" | Cooperative audit only, or also statutory company audit (approved company auditor licence)? |
| 5 | Professional titles | Profile: "Certified Accountant (Malaysia)". Cards: "Chartered Accountant (Malaysia)" | Exact title and body for the principal. Use of "Chartered Accountant" in Malaysia is regulated: **verify** |
| 6 | Reg. no. N028 | Logo sheet: Association of Malay Chartered Accountant Firms (AMCAF). Signage: "Chartered Accountant Firm, Registration No: N028" | Which body issued N028? |
| 7 | ICMA | Profile uses both "Institute of Cooperative & Management **Auditors**" and "...**Accountants**" | Correct name |
| 8 | Member logos | CTIM, ACA, MIA, ICMA, M.A.T.A, AMCAF on various materials | Which memberships are current; permission to display logos |
| 9 | Years of experience | Founded 2000; principal "almost 25 years" (2023) | Use "Since 2000"? |
| 10 | Tax agent licence | Principal described as Licensed Tax Agent | Licence no. to display? |

Typos spotted on existing print (not carried to website): "Practicioner" (FTSC cards), "www.namscom.my" (one NAMS card), "The Principle" → Principal (profile).
