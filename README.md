# AMJ Consterior website

Editable React + TypeScript website built with Vite and Tailwind CSS.

Recovered from the owner's archive on 5 November 2026. The original JavaScript build matches the active Hostinger deployment exactly; HTML and CSS match apart from a final newline. Dependencies and generated build files are excluded.

## Local development

Use Node.js 22.12 or later, or Node.js 24.

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Vite writes deployable files to `dist/`. `public/.htaccess` is copied into that build for client-side routing on Hostinger.

## Upload to GitHub

1. Create a private repository named `amj-consterior-website`.
2. Extract this ZIP on your computer.
3. Upload the contents of the extracted folder: `package.json`, `src/` and `public/` must be at the repository root.
4. Include `.gitignore` and `public/.htaccess`. If browser upload omits hidden files, add them with GitHub's Add file → Create new file.
5. Never upload `node_modules/`, `dist/`, `.env` files, passwords, private keys, or hosting/database backups.

## Deploy to Hostinger

Back up the live site. Build locally, then upload the contents of `dist/` into the existing `public_html`. Do not upload this source folder directly. Preserve the existing Google verification file, photo folders and any other server files not included here. Do not delete the whole document root.

Uploading to GitHub alone does not update Hostinger. This package does not configure automatic deployment.

## Configuration and status

- `src/App.tsx` preserves the existing public Web3Forms submission identifier. It is browser-visible by design, not a Hostinger credential or SMTP password. Never substitute a private API key; private credentials belong on a backend.
- Google Sheets still has a placeholder endpoint and needs configuration.
- The original website photo collection is absent. Images remain deferred; preserve existing server photos.
- This package preserves the original application. Previously prepared SEO/prerender/privacy changes are separate and have not been merged into this source or published.
- No license has been assigned. Keep this repository private unless the owner chooses otherwise.

The source was compared with the deployed build, and the ZIP was checked for excluded dependency/build/credential filenames. A fresh dependency install/build was not run in this environment.
