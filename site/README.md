# Delarvas website (usedrefrigeration.com)

Astro static site + [Pages CMS](https://pagescms.org) for editing. There's no server or database, and free hosting works.

## What's where

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The home page (approved design) |
| `src/pages/inventory/` | Inventory list (`/inventory/`) and one page per unit (`/inventory/<file-name>/`) |
| `src/content/inventory/*.md` | **One file per unit.** Edited through Pages CMS |
| `src/data/categories.json` | The 11 equipment cards on the home page |
| `src/data/site.json` | Phone, email, "based in", stats strip |
| `public/images/` | Photos (CMS uploads land here) |
| `public/_redirects` | 301s from the old 2010 site's pages |
| `../.pages.yml` | Pages CMS config (must sit at the repo root) |

Inventory stays out of sight until a unit is published. The **Inventory** nav link and the "Featured units" block only appear once at least one non-draft, unsold unit exists. Category cards switch from "Check availability" to "View N listed units" automatically.

## Run locally

Needs Node.js 20 or newer.

```bash
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deploy (Cloudflare Pages, free)

Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick `bennyleelu/delarvas-landing`:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Root directory | `site` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `PUBLIC_WEB3FORMS_KEY` = the Web3Forms access key |

Node 22 comes from `.node-version`. `public/_redirects` (301s from the old site) and `404.html` work as is. Every commit to `main`, including every Pages CMS save, rebuilds the site in about a minute. The free plan allows about 500 builds a month.

**Contact form:** posts to [Web3Forms](https://web3forms.com), which emails each request to the address the access key was made for. To change where leads go, create a new key for the new address and update `PUBLIC_WEB3FORMS_KEY`, then redeploy. For local testing, put `PUBLIC_WEB3FORMS_KEY=...` in `site/.env` (git-ignored).

**Custom domain:** Pages project → Custom domains → add `usedrefrigeration.com` once the domain has moved off Bluehost.

**Netlify (old):** the `delarvas-landing` Netlify project has builds stopped and can be deleted.

## Editing with Pages CMS

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository on the **main** branch (only `main` goes live). You'll see **Inventory**, **Equipment categories** and **Contact & stats**.
3. To add a unit: Inventory → Add entry. Fill in the title and photos, then Save. Leave *Draft* on to hide it while you're working on it.
4. To mark a unit sold, set Status → Sold. It leaves the list but keeps its page, which shows "This unit has sold" and links to the contact form.

To give someone else access (e.g. the owner), use Pages CMS's collaborator invite. They don't need a GitHub account.

`src/content/inventory/example-frick-screw-package.md` is a hidden template (draft). Delete it once real units exist.

Adding a **new category** means two edits: add it in *Equipment categories*, then add the same `id` to the category list in `.pages.yml`.
