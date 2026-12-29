# Software Studio

Source for the live VitePress site at https://softwarestudio.github.io/. The legacy WordPress domain is managed separately.

## Local development

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run start` to check the static output.

Run `npx playwright install chromium` and `npm run test:e2e` for local layout and responsive checks. The browser tests use only the local site server.

## Editing

- Edit the hero and service cards in the YAML at the top of docs/index.md. The process steps are below the frontmatter.
- Add a Markdown file such as docs/testing.md with a single # heading. Link it as `[Testing](./testing.md)` in another Markdown file or /testing.html in navigation.
- Navigation and WhatsApp details live in docs/.vitepress/config.ts. Regenerate docs/public/whatsapp.svg if the chat link changes.
- Keep the sample report clearly fictional. Use public material only. Never commit customer data, secrets, private project details or credentials.

## Content collections and checks

This branch pins VitePress 2.0.0-alpha.21 and the Bootstrap 6.0.0-alpha.2 grid with Vite 8.4.6. Re-test before moving either alpha into production. TypeScript 6.0.3 supports vue-tsc 3.4.5. TypeScript 7.1.2 failed the checker in the review environment. The theme uses the Bootstrap 6 grid and local design tokens. It does not require Bootstrap JavaScript.

- Copy editorial/post.md to docs/blog/short-slug.md. Use a quoted YYYY-MM-DD publication date, topic, title and description. Update the visible H1. The blog groups published posts by month, newest first. The homepage lists three. Use the actual publication date.
- Copy editorial/project.md to docs/projects/short-slug.md. Include sector, title and description. The project index updates on build. The existing long portfolio remains at /work.html.
- Keep drafts outside docs, for example in editorial, until ready. Future dates do not schedule publishing. Public repository files are public even when excluded from the build. Store confidential drafts separately.
- Add services under docs/services, then update navigation and the home cards. Add sectors under docs/industries and link from the industry index. Keep existing URLs stable. For a large archive, paginate before the index grows to hundreds of entries.
- Run npm run build to type-check the theme and check generated metadata, links, article order and footer versions. Run npm run test:e2e after building. See editorial for article and project templates.

## Indexing and launch

The default build is indexable. It generates canonical links, metadata, structured data, robots.txt and sitemap.xml for https://softwarestudio.github.io/. Use AZURE_PREVIEW_BUILD=true to exclude Azure builds from indexing and disable live analytics, chat and WhatsApp links.

If softwarestudio.co.uk is connected later, set SITE_ORIGIN=https://softwarestudio.co.uk in the production build environment at cutover. Test the switch locally with the following commands in a POSIX shell.

```sh
SITE_ORIGIN=https://softwarestudio.co.uk npm run build
SITE_ORIGIN=https://softwarestudio.co.uk npm run test:e2e
```

Run npm run build again without overrides to restore the GitHub Pages URLs. Preserve .html page routes and trailing slashes on index pages. Check redirects, canonical URLs and the sitemap against the new hostname before resubmitting in Search Console.

## Existing GitHub Pages deployment

Keep **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.

Pushes to `master` build the site and deploy only `docs/.vitepress/dist` to [GitHub Pages](https://softwarestudio.github.io/). To deploy without a new commit, select **Run workflow** on `master` in the [production workflow](.github/workflows/pages.yml). The deployment job retains its GitHub Pages environment approval requirements.

## Website version

The initial version is `0.0.1`. `package.json` is the source of truth; `predev`, `prebuild` and `postversion` regenerate the module consumed by the reusable footer version component. The build checks the rendered version in every Markdown page before publishing.

Use the manual [version bump workflow](.github/workflows/version-bump.yml) on `master` to run `npm version patch`, `minor` or `major`, commit both npm manifests and push an annotated Git tag. Versioning does not dispatch production deployment. GitHub Actions bot-token pushes do not trigger the Pages push workflow, so publish separately using the existing production workflow or a later normal push to `master`.
