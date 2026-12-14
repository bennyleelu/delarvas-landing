# CLAUDE.md

Notes for working on this repo. Read `README.md` and `site/README.md` for the setup itself.

## Stack

- Astro static site in `site/`. Build: `cd site && npm run build` → `site/dist/`.
- Content is edited through Pages CMS (`.pages.yml` at the repo root), which commits straight to `main`.
- Hosted on Cloudflare Pages (project `delarvas-landing`, root `site`, output `dist`). Every push to `main` deploys to production. There is no staging step, so build before pushing.
- Contact form posts to Web3Forms. The access key comes from the `PUBLIC_WEB3FORMS_KEY` build variable; without it the form shows a "call or email us" message.

## Where content lives

- `site/src/data/site.json`: phone, email, "based in", stats strip.
- `site/src/data/categories.json`: the 11 equipment cards on the home page.
- `site/src/content/inventory/*.md`: one file per unit. `draft: true` hides it. The Inventory nav link and "Featured units" block appear only when a non-draft, unsold unit exists.
- `site/public/_redirects`: 301s from the old 2010 site's URLs. Keep them; they carry 15 years of search history.

## Rules for content and copy

- The business name is **Delarvas Inc.** (not "Delarvas USA, LLC").
- Never publish a street address (it is the owner's home) or a fax number. Location is "Longwood, Florida" only.
- One single home page. Don't add back on purpose-removed sections: "How buying works", "From our yard", Cryogenics, IQF, Ice makers, Plate freezers, Miscellaneous categories.
- Contact form field names stay `first_name`, `last_name`, `email`, `telephone`, `comments`.
- No inventory prices or stock lists beyond what the owner publishes through the CMS.

## Gotchas

- `.pages.yml` is YAML: quote any label containing ` #` or a leading `&`/`*`. An unquoted `#` once broke the whole CMS ("invalid configuration").
- Category ids in `.pages.yml` (inventory → category select) must match the `id`s in `categories.json`. Adding a category means editing both.
- The CMS commits to `main`, so pull before editing content files locally to avoid conflicts.
- We left Netlify because every production deploy cost 15 credits on its free plan (about 20 CMS saves a month). Don't move hosting back to a per-deploy credit plan.

## Local tooling

If `node`/`npm` aren't on PATH, this machine has Node 22 at `~/.local/node/bin`.
