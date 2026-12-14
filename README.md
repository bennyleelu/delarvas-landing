# Delarvas Inc. website (usedrefrigeration.com)

A single-page website for Delarvas Inc., which sells used, remanufactured and surplus industrial (mostly ammonia) refrigeration equipment. Optional inventory listings appear only when units are published.

| | |
|---|---|
| **Built with** | [Astro](https://astro.build), as a static site (no server, no database) |
| **Edited with** | [Pages CMS](https://app.pagescms.org), on the `main` branch |
| **Hosted on** | Cloudflare Pages (free): https://delarvas-landing.pages.dev |
| **Contact form** | [Web3Forms](https://web3forms.com), which emails each request |

## How it fits together

```
Pages CMS save ──► commit to main on GitHub ──► Cloudflare Pages builds site/ ──► live in about a minute
```

Every push to `main`, from the CMS or from code, redeploys the site.

## Repo layout

| Path | What it is |
|---|---|
| `site/` | The Astro project. **[site/README.md](site/README.md)** has the details: running it locally, deploy settings, editing |
| `.pages.yml` | Pages CMS config: what the editor shows (Inventory, Equipment categories, Contact & stats) |
| `CLAUDE.md` | Notes for AI coding assistants working on this repo |

## Quick start

```bash
cd site
npm install
npm run dev      # http://localhost:4321
```

Needs Node.js 20 or newer.

## Status

- [x] New site live on `delarvas-landing.pages.dev`
- [ ] Contact form key (`PUBLIC_WEB3FORMS_KEY`) set in Cloudflare
- [ ] usedrefrigeration.com pointed at Cloudflare. The old 2010 site still runs on Bluehost until the domain moves.
