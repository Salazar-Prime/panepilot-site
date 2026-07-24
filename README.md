# PanePilot landing page

The private staging repository for PanePilot's single-page product site.

## Local development

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Use `npm run check` for structural and accessibility guards, and `npm run build`
to create the production site in `dist/`.

## Publishing later

The GitHub Pages workflow is intentionally guarded while this repository is
private. Personal-account GitHub Pages sites cannot use private access control.

When the site is ready to be public:

1. Change this repository's visibility to public.
2. Move `deployment/pages.yml` to `.github/workflows/pages.yml` and commit it.
3. Open **Settings → Pages** and select **GitHub Actions** as the source.
4. Run **Deploy PanePilot landing page** from the Actions tab.

The Vite build uses relative asset paths, so it works at the project URL without
a repository-name-specific base path.
