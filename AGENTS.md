# Acefluento development guide

These rules apply throughout the repository. Read and preserve `CLAUDE.md` and existing Claude documentation. State assumptions, keep solutions simple, make focused changes, and verify the result.

## Branches and deployment

- Always use a separate development branch for each task, such as `codex/fix-alf-booking`. Check the current branch, working tree, and base commit before editing. Preserve uncommitted work.
- Never push directly to production or the default branch. Use a reviewed pull request. Never force-push shared history.
- Never deploy without the owner's explicit approval. This includes previews and production. Check for automatic deployments before pushing or merging. If a push would trigger deployment, obtain approval first. Approval to edit code does not authorize deployment.
- Verify the production repository, branch, and deployed commit before relying on a production baseline. The inspected `main` differed from www.acefluento.com in branding and contact details. Preserve approved live content and reconcile differences before release.
- Never expose environment variables or secrets in source, generated pages, client bundles, logs, screenshots, or responses. Keep credentials server-side. Treat all static output as public.

## Implementation

- Preserve existing functionality, routes, deep links, approved copy, and branding. Avoid unrelated redesigns, refactoring, formatting, dependency changes, and cleanup. Check overlapping pull requests before duplicating work.
- Use Nuxt 2 static generation, Vue 2 Options API, TypeScript, Tailwind CSS 3, and Yarn Classic. Preserve `yarn.lock`. Keep Vue, its renderer, and its template compiler compatible. Handle framework upgrades separately.
- Compose routes in `pages/` and reuse components in `components/`. Check imports before editing `data/siteContent.ts` because some homepage content lives directly in components. ALF content and demo fixtures live in `data/alfContent.ts` and `data/alfDashboard.ts`.
- Keep the ALF dashboard clearly labeled as a demo. Use fictional data only. Never present sample reviews, campaigns, or AI responses as live integrations.
- Reuse Inter, the brand colors in `tailwind.config.js`, and shared styles in `assets/css/main.css`. Verify that Tailwind scans files containing new utility classes. Keep browser-only animation code in client plugins such as `plugins/animations.client.js`.
- Maintain responsive mobile layouts. Check navigation, buttons, forms, and overflow at phone, tablet, and desktop widths. Preserve keyboard access, visible focus, readable contrast, reduced motion, and usable content if animations fail.

## SEO and lead generation

- Protect titles, descriptions, canonical links, robots directives, Open Graph, Twitter cards, and JSON-LD structured data. Check both `nuxt.config.js` and page-level `head()` overrides in generated HTML. Use the verified preferred domain and a unique canonical per indexable route. Keep `/alf-dashboard` out of search results.
- Preserve indexed URLs, redirects, sitemap and crawler rules where present. Keep structured data accurate. Never invent business details, reviews, pricing, or results.
- Preserve GA4, Calendly, email and telephone links. Check shared calls to action from both marketing pages. The homepage uses `/#contact` and the ALF page uses `/alf-reputation-engine#demo`. Keep a usable fallback when a widget fails. Do not submit real leads or book appointments without permission.

## Verification and handoff

Run available build and quality checks before handoff. Use the repository scripts from the project root. With installation authorized, use `yarn install --frozen-lockfile` if dependencies are missing.

| Check | Command |
| --- | --- |
| ESLint and Prettier | `yarn lint` |
| Jest | `yarn test` |
| Nuxt build | `yarn build` |
| Vercel-equivalent static generation | `NODE_OPTIONS=--openssl-legacy-provider yarn generate` |

- Verify static output in `dist/`. Avoid `yarn lintfix` for routine checks because it rewrites files. Review the final diff for unintended changes and sensitive data.
- Existing Jest coverage is limited. Add targeted regression tests for behavior changes. Check affected routes, mobile navigation, CTA destinations, booking fallbacks, FAQs, and dashboard interactions as relevant.
- Explain changes in plain English. List affected files, checks passed, failures, skipped checks and reasons, and any remaining risks. Never claim unperformed verification.
- Always provide preview instructions after changes. For website changes, run `yarn dev`, open the local URL printed by Nuxt, and list the routes, viewport sizes, and expected behavior to review. For documentation-only changes, give the file path and Markdown preview steps. State whether anything was deployed.
