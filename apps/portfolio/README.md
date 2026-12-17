# Portfolio

Frederic Bahr's personal portfolio, live at [fredericbahr.github.io](https://fredericbahr.github.io). It shows who he is, his Werdegang, his Projekte and a contact form, in German and English.

Built with Astro, React islands, Tailwind CSS and swup page transitions. It replaces the 2021 React site, and was moved to Astro for performance.

## Development

Run these from the repository root:

```bash
npx turbo run dev --filter=portfolio     # dev server
npx turbo run build --filter=portfolio   # astro check + production build into dist/
npm run check                            # Biome lint and format check
```

## Languages

German is the default language and has no prefix (`/contact`); English lives under `/en` (`/en/contact`). Both languages use the same slugs.

- Interface copy: `src/i18n/ui.ts`. English must define every key German does; the type enforces it.
- Project and experience data: `src/lib/projects.ts` and `src/lib/experience.ts`, with `{ de, en }` values where the text differs.
- Legal texts: Markdown in `src/legal/<lang>/`. Only the German version is legally binding.
- Each page in `src/pages/` has an English twin in `src/pages/en/` that renders the same component from `src/components/pages/`.

Legal and 404 pages are `noindex` and left out of the sitemap (`src/lib/sitemap.ts`). GitHub Pages serves `404.html` for every missing path; for `/en/…` paths it hands over to the English 404.

## Share images

`src/pages/og/[lang]/[slug].png.ts` renders a 1200×630 Open Graph image per page and language at build time, with satori and resvg. The list of images and the page-to-image mapping live in `src/lib/og.ts`.

## Contact form

The form (`src/components/contact-form.tsx`) sends through EmailJS. It needs three variables, declared in the `env` schema of `astro.config.mjs`:

| Variable | Where to find it in EmailJS |
| --- | --- |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | Account → General → Public Key |
| `PUBLIC_EMAILJS_SERVICE_ID` | Email Services → the Gmail service |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | Email Templates → the portfolio template |

Locally they go in `apps/portfolio/.env`. Without them the site still builds, but the form shows its error message.

## Deployment

`.github/workflows/deploy-portfolio.yml` builds the site on every push to `main` that touches the portfolio, and pushes `dist` to [fredericbahr/fredericbahr.github.io](https://github.com/fredericbahr/fredericbahr.github.io), which GitHub Pages serves. It can also be started by hand from the Actions tab.

The workflow needs four Actions secrets: the three EmailJS variables above and `PORTFOLIO_DEPLOY_KEY`, an SSH deploy key with write access to the Pages repository only. To create all four, run:

```bash
bash scripts/setup-portfolio-deploy.sh
```
