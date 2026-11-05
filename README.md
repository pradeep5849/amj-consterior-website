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

Build locally, then upload the contents of `dist/` into the existing `public_html`. Do not upload this source folder directly. Preserve the existing Google verification file, photo folders and any other server files not included here. Do not delete the whole document root.

Uploading to GitHub alone does not update Hostinger. This package does not configure automatic deployment.

## Configuration and status

- `src/App.tsx` preserves the existing public Web3Forms submission identifier. It is browser-visible by design, not a Hostinger credential or SMTP password. Never substitute a private API key; private credentials belong on a backend.
- Enquiries use email only, as requested. Google Sheets integration has been removed.
- The original website photo collection is absent. Existing stock images are used directly, with responsive sizes and explicit design-inspiration labels; they are not presented as completed AMJ projects.
- The source now includes the non-image corrections described below. They are proposed in a PR and are not published to Hostinger.
- No license has been assigned. Keep this repository private unless the owner chooses otherwise.

The original source was compared with the deployed build before corrections. The corrected source has passed a clean dependency install, production build, prerender tests and local browser navigation checks.

## Crawlable production build

The production build now renders all 61 public routes to HTML, generates route-specific titles/descriptions/canonical URLs and structured business data, and creates `sitemap.xml`, `robots.txt`, `llms.txt`, and real missing-page handling. React continues to handle interactive navigation. Image delivery now avoids missing local-file requests, uses responsive stock-photo sizes, labels inspiration images, and prioritizes the visible hero. The optional llms.txt summary does not guarantee discovery or citations by AI services.

The source-level build replaces the earlier one-off patch. Email-only delivery is configured; no private endpoint or credentials have been invented. The privacy notice describes the current enquiry flow and should be checked against actual business practices before deployment. Full route code splitting is still a separate performance task.

```sh
npm ci
npm run build
npm test
```

GitHub Actions runs these checks on pull requests and main. After a successful run, open **Actions → Build website → latest successful run → Artifacts → amjconsterior-hostinger-dist** to download the deployable files. Hidden files, including `.htaccess`, are included. Actions does not deploy to Hostinger.

For a manual demo update, upload the new assets and `_prerender` directory first, then the root files and `.htaccess`. Extract as an overlay: preserve photos, Google verification, favicon and any existing server files not supplied by this build. Do not delete the whole document root or upload the repository source in place of the build. Clear Hostinger/CDN cache, check mobile/desktop navigation, verify unknown URLs return 404, and confirm robots/sitemap content and a controlled enquiry delivery test. The build is static and needs no private runtime variables in hPanel.

The source now passes lint, including the previous unused-variable, effect-state and hook dependency findings. Dependency updates and a patched minimatch override clear the reported npm advisories. The override crosses a transitive major version and has been checked against lint and the build; reassess it when upstream dependencies adopt the patched version. Local browser checks do not validate live Apache/LiteSpeed headers or real network performance.

## Demo completion status

The active deployment target is `mintcream-chicken-736622.hostingersite.com`, tracking `fix/crawlable-pages-and-enquiries`. Keep the existing live website unchanged. Moving the domain is a separate owner-approved step. Canonical URLs continue to identify www.amjconsterior.in for the eventual production domain.

Form checks intercept network calls and cover required fields, phone/email validation, explicit opt-in, success and failure behavior. Real inbox delivery must be confirmed with one owner-submitted enquiry; automated tests do not send email. The public Web3Forms identifier remains browser-visible by design.
