# Software Studio

Source for the live VitePress site at https://softwarestudio.co.uk/. GitHub Pages is the production hosting platform; legacy URL redirects must be verified separately.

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

## Build, test and publish

All hosts serve the same VitePress output. The [shared build](.github/actions/build-site/action.yml) uses Node 24, installs locked dependencies, builds the site, checks the generated HTML and runs Playwright on the static output. Deployment jobs consume that tested artifact.

| Event or manual action | Result |
| --- | --- |
| Push or merge to `master` | Build, test, publish to GitHub Pages and verify the public footer. |
| [Build and deploy Pages](.github/workflows/pages.yml) on `master` | Leave Publish selected to redeploy. Clear it to run checks and download the artifact without deploying. |
| [Version bump and deploy](.github/workflows/version-bump.yml) on `master` | Choose patch, minor or major. Build and test the next version, push both manifests and its annotated tag atomically, then publish those files to Pages. |
| Open, update or reopen a PR targeting `master` | Run the same checks. Eligible in-repository PRs publish the artifact to Azure. Forks and Dependabot changes only run tests. |
| Close or merge a PR | Remove its Azure environment. Merging to master also starts the Pages workflow. |
| [Test and deploy Azure](.github/workflows/site-layout.yml) on `master` | Publish master to Azure on demand when the resource is available. Manage the resource separately. |

To start any manual action, select it under **Actions**, choose **Run workflow** and select **master**. Set Pages deployment source to **GitHub Actions**. The github-pages environment retains its approval rules.

### Versioning

`package.json` controls the footer. The build regenerates the version module and verifies it on every content page. The release workflow calls the Pages workflow directly because commits made with the Actions token do not start another push run. A failed test leaves master and tags unchanged. If the push succeeds but publishing fails, rerun **Build and deploy Pages** on current master without incrementing again. A newer master revision supersedes an older build.

### Host settings

Both hosts use the same Analytics container, WhatsApp links, QR code, chat, search metadata and sitemap. Filter Analytics by hostname for production reporting. Host-level HTTP headers may still differ. End-to-end tests check the integration markup and intercept external traffic.

The canonical origin is `https://softwarestudio.co.uk`. Both workflows explicitly use this origin and the configuration rejects a conflicting non-empty `SITE_ORIGIN`. The former repository Actions variable no longer controls these workflows. Local builds default to the same primary domain. Azure previews retain production canonicals; verify preview indexing restrictions separately.

The build verifies the exact sitemap inventory, unique canonicals and matching social/schema URLs. Playwright checks missing-route HTTP status on the local preview. These checks do not prove the hosting platform's HTTP behavior. After an approved deployment, verify the public sitemap, production canonicals, unknown-path 404s and legacy redirects using direct HTTP GETs without following redirects first. Redirect sources must not be submitted in the sitemap; preserve equivalent app and legal destinations. Do not redirect unrelated retired URLs to the homepage.
