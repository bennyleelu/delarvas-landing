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

## Deploy (Netlify, free)

1. Push this repo to GitHub.
2. Netlify → Add new site → Import from GitHub → pick the repo.
3. **Base directory:** `site`. Build command and publish folder come from `netlify.toml`.
4. Site settings → Forms → enable form detection. Under Forms → Notifications, add an email notification so each contact request is emailed (e.g. to sales@ or the owner's Gmail).
5. Domain management → add `usedrefrigeration.com` (and later `delarvas.com` as a redirecting alias).

Every commit, including every save in Pages CMS, rebuilds the site in about a minute. Netlify skips the build when a commit changes nothing inside `site/`.

**Current setup:** Netlify project `delarvas-landing` (https://delarvas-landing.netlify.app). Its production branch is `main`, so Pages CMS must edit the `main` branch for saves to go live. The site is private (Netlify team only) until visitor access is opened. The `contact` form is detected, but email notifications are not set up yet.

**Using Cloudflare Pages instead:** the build is the same (root `site`, `npm run build`, output `dist`), and `_redirects` works as is. Netlify Forms won't, so set `EXTERNAL_FORM_ACTION` in `src/components/ContactSection.astro` to a Formspree or Web3Forms endpoint.

## Editing with Pages CMS

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository. You'll see **Inventory**, **Equipment categories** and **Contact & stats**.
3. To add a unit: Inventory → Add entry. Fill in the title and photos, then Save. Leave *Draft* on to hide it while you're working on it.
4. To mark a unit sold, set Status → Sold. It leaves the list but keeps its page, which shows "This unit has sold" and links to the contact form.

To give someone else access (e.g. the owner), use Pages CMS's collaborator invite. They don't need a GitHub account.

`src/content/inventory/example-frick-screw-package.md` is a hidden template (draft). Delete it once real units exist.

Adding a **new category** means two edits: add it in *Equipment categories*, then add the same `id` to the category list in `.pages.yml`.
