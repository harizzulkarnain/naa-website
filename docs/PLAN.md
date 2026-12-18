# Nik Akman Associates — Website Plan (v0.2)

_Last updated: 2026-12-18 · Status: Discovery (Phase 0)_

## 1. Brief

| Item | Decision |
|---|---|
| Business | Accounting services (registered practice) |
| Goals | Enquiries, portfolio, stronger business outlook and identity. Prospects research the firm online before engaging |
| Audience | Private clients (individuals, sole proprietors, SMEs) |
| Language | English + Bahasa Melayu, switchable on every page |
| Brand | Colour palette derived from existing logo |
| Content available | Company profile, business card |
| Domain | None yet, to register |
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
- [ ] Upload company profile + business card → `_inbox/documents/`
- [ ] Logo vector file → `_inbox/logo/`
- [ ] Confirm exact services; tax agent / audit licence held?
- [ ] Who updates the site after launch (via Claude, or staff edit panel)?
- [ ] Reference websites liked/disliked
- [ ] Enquiry email + WhatsApp number
- [ ] Register domain
- [ ] Create Cloudflare/Netlify account and connect GitHub
- [ ] BM proofreader identified
- [ ] Principal/team/office photos
