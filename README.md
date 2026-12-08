# Henon Hailu — Portfolio

Personal portfolio built with React, Tailwind CSS v4, and Framer Motion. Live at https://henonh.github.io.

## Develop

```bash
npm install
npm run dev
```

## Editing content

The easiest way is the local editor: double-click **`Edit Portfolio.bat`** (or run `npm run edit`).
It opens `http://localhost:5173/__admin/` next to a live preview of the site.

- **Profile**: name, tagline, intro, photo upload, resume PDF upload.
- **Experience**: company, role, description, tags, logo upload, linked project, order.
- **Projects**: every field, plus drag-and-drop image upload (auto-converted to WebP), captions, reorder, cover image, NDA flag.
- **Project order**: Featured cards, Others list, or Hidden.
- **Commit & push**: commits this folder and pushes to `HenonH/HenonH.github.io` (`main`). It refuses to publish anywhere else.

Save with the **Save** button or `Ctrl+S`; the preview tab reloads automatically.
The editor only runs with the dev server, so it is never part of the published site.

Under the hood all content lives in `src/data/content.json`, and uploaded files go to `public/`
(`projects/<id>/`, `logos/`, `me-*.webp`, `resume.pdf`).

Pushing to `main` deploys automatically via GitHub Actions.
