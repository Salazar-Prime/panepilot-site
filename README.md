# PanePilot landing page

The public source repository for PanePilot's single-page product site.

## Local development

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Use `npm run check` for structural and accessibility guards, and `npm run build`
to create the production site in `dist/`.

## Deployment

The production build is published from the `gh-pages` branch:

```bash
npm ci
npm run check
npm run build
```

The Vite build uses relative asset paths, so it works at the project URL without
a repository-name-specific base path. `deployment/pages.yml` is retained as an
optional GitHub Actions deployment template for a future automated workflow.
