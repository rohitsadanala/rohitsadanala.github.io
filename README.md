# Personal site (Stage 1)

## Publish
1. Create a GitHub repository named `YOUR-USERNAME.github.io`.
2. Set your username in `astro.config.mjs` and your details in `src/site.ts`.
3. In the repository, open Settings > Pages and set Source to GitHub Actions.
4. Upload these files to the `main` branch (include the hidden `.github` folder).

## Run locally
`npm install`, then `npm run dev` (needs Node 24 or a recent Node 22).

## Where to edit
- Home links: `src/data/links.json`
- About page: `src/pages/about.astro`
- Posts and docs: `src/content/`
