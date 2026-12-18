# Nik Akman & Associates — Official Website

Bilingual (English / Bahasa Melayu) website for Nik Akman & Associates (0304805-V), a chartered accountant firm in Kota Bharu and Shah Alam.

Built with [Astro](https://astro.build) as a static site: fast, no database, nothing to patch on a server.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Production: what is live on the domain |
| `claude/*` | Development: every change is built and previewed here first, then merged into `main` via Pull Request |

## Where things live

| What | File |
|---|---|
| Firm facts, offices, services, memberships, principal | `src/data/site.ts` |
| Contact details (WhatsApp, phone, email, form endpoint) | `src/data/site.ts` → `contact` |
| All interface text in EN and BM | `src/i18n/ui.ts` |
| Pages | `src/pages/[lang]/` (`index`, `services`, `about`, `contact`, `privacy`) |
| Design system (colours, type, buttons) | `src/styles/global.css` |
| Logo (vector) | `src/components/LogoSprite.astro`, `public/brand/` |
| Domain | `astro.config.mjs` → `site`, and `public/robots.txt` |

Contact details set to `null` are hidden. Buttons fall back to the Contact page until a WhatsApp number is set.

## Run locally

Requires Node.js 22.23.4 or newer (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
```

## Deploy (Cloudflare or Netlify)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | `22.23.5` (env var `NODE_VERSION` if not read from `.nvmrc`) |
| Production branch | `main` |

Every other branch gets its own preview URL automatically.

## Other folders

- `concepts/`: the three original design concepts (reference only, not part of the site)
- `_inbox/`: drop folder for raw logos, documents and photos. Not served
- `docs/PLAN.md`: project plan, confirmed facts and the pre-launch checklist
