# Tianle Yang · Personal Homepage

Personal academic homepage for Tianle Yang (`www.tianleyang.com`), built as a static **Vite + TypeScript** multi-page site with an interactive pixel-art study scene.

## Local development (Windows PowerShell)

Install dependencies on the first run, then start the local dev server:

```powershell
npm.cmd install
npm.cmd run dev
```

Build for production (runs TypeScript type-checking first, then outputs the static site to `dist/`):

```powershell
npm.cmd run build
npm.cmd run preview
```

## Planned structure

- `index.html` — main study homepage entry
- `src/` — TypeScript modules and CSS styles
- `public/` — static files copied directly to `dist/` (`CNAME`, artwork, audio, downloadable PDFs)
- `content/home/` — editable HTML fragments for the homepage panels
- `Seminars/` — standalone seminar pages auto-discovered by `vite.config.mjs`

## Branches

- `main` — current homepage source
- `pixel2026` — previous pixel homepage (archived branch)
- `archive/old-main` — earlier homepage snapshot (archived tag)
