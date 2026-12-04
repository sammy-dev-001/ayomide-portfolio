# Changelog & Project Status

All notable changes and outstanding work for the Ayomide Daniyan portfolio.

## Unreleased — 2026-12-04

### Added

- Real project cover images for all six flagship projects, with optimised WebP assets in
  `public/images/projects/`.
- Clickable reference-screen galleries in the case-study drawer.
- `ProjectMedia.jsx`, which renders project imagery and falls back to the old schematic previews if
  an image is missing or fails to load.
- `api/contact.js`, a Vercel serverless endpoint that validates briefs, blocks simple bots with a
  honeypot, and forwards submissions to Web3Forms.
- A required reply-email field on the project brief form.
- `CHANGELOG.md` for ongoing change and issue tracking.
- `.env.example` documenting the required Web3Forms environment variable.

### Changed

- Enabled the X / Twitter profile: `https://x.com/wale_daniyan`.
- Contact form now posts to `/api/contact` and falls back to a prefilled `mailto:` draft when the
  endpoint is unavailable.
- Updated `vercel.json` routing so `/api/*` is handled before the SPA fallback.
- Documented the Web3Forms endpoint setup in `README.md`.
- Confirmed the canonical/OG domain is `https://ayomidedaniyan-dev.vercel.app`.

### Removed

- Removed the unused `Snapchat-559297133.jpg` duplicate.
- Moved local source screenshots to the gitignored `design-source/` folder.
- Renamed the mislabelled `edufi-ai mode.png` source capture to `playrave-vs-ai.png`.
- Removed the unreferenced `public/images/projects/screens/kinetic-strings.png`.

## Known Issues / Not Yet Fixed

- [ ] **Add the Web3Forms key.** Set `WEB3FORMS_ACCESS_KEY` in Vercel before the contact form can
  send email. Until then it falls back to `mailto:`.
- [ ] **Add a downloadable CV.** The contact section currently opens an email request instead of
  linking to a PDF.
- [ ] **Add mobile install links.** EduFi and Budget Tool have no TestFlight, Play Store, or EAS
  update URL, so their drawer action is informational only.
- [ ] **Add real TeamBot / Budget Tool screenshots.** Their current covers are high-fidelity
  reference mockups, not captures from a running build.
- [ ] **Add `robots.txt`, `sitemap.xml`, and structured data.**
- [ ] **Confirm the production domain.** Both `ayomidedaniyan-dev.vercel.app` and
  `ayomidedaniyan.vercel.app` currently resolve; keep the canonical tags aligned with the chosen
  primary domain.
- [ ] **Add quality gates.** The repo has no lint, test, typecheck, or CI workflow.
- [ ] **Guard the global clipboard helper.** `App.jsx` assumes `navigator.clipboard` exists, which
  can fail on insecure LAN development URLs.
- [ ] **Relink the Vercel CLI project.** The local `.vercel` metadata points at a project the
  current Vercel CLI account cannot access, so `vercel dev`/`vercel build` fail until the project is
  relinked or the correct team is selected. Git-based deployments are unaffected.

## Deployment Notes

- The contact endpoint needs `WEB3FORMS_ACCESS_KEY` in Vercel Production/Preview environments.
- Use `vercel dev` to test the form locally; plain `npm run dev` does not serve `api/contact.js`.
- Project source captures live in `design-source/` locally and are intentionally excluded from Git.
- As of 2026-12-04, production is still serving the previous build
  (`index-Bo_kZTYL.js`) after commit `73cfed4` was pushed. Trigger a Vercel deployment once the
  project is relinked or the Git integration is connected.
- The current local Vercel CLI account is not authorized for the linked project, so a manual
  `vercel --prod` deploy needs the correct account/team or a dashboard deploy.
