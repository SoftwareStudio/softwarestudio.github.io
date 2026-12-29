# Software Studio

The live site is https://softwarestudio.github.io/ and uses VitePress. The default Pages build allows indexing and generates canonical links, robots.txt and sitemap.xml for this host. Azure previews use `AZURE_PREVIEW_BUILD=true` to keep previews out of search results.

When a custom domain is connected, change `origin` in docs/.vitepress/config.mjs to the new HTTPS origin without a trailing slash. Rebuild and check redirects, canonical URLs and the sitemap before submitting the new sitemap in Search Console.

## Local development

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the static output.

Run `npx playwright install chromium` and `npm run test:e2e` for local layout and responsive checks. The browser tests use only the local site server.

## Editing

- Edit the hero and service cards in the YAML at the top of docs/index.md. The process steps below it are Markdown.
- Add a Markdown file such as docs/testing.md with a single # heading. Link it as `[Testing](./testing.md)` in another Markdown file or /testing.html in navigation.
- Navigation and WhatsApp details live in docs/.vitepress/config.mjs. Regenerate docs/public/whatsapp.svg if the chat link changes.
- Keep the sample report clearly fictional. Use public material only. Never commit customer data, secrets, private project details or credentials.

## Production deployment

Keep **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.

Pushes to `master` build the site and deploy only `docs/.vitepress/dist` to [GitHub Pages](https://softwarestudio.github.io/). To deploy without a new commit, select **Run workflow** on `master` in the [production workflow](.github/workflows/pages.yml). The deployment job retains its GitHub Pages environment approval requirements.

## Website version

The initial version is `0.0.1`. `package.json` is the source of truth; `predev`, `prebuild` and `postversion` regenerate the module consumed by the reusable footer version component. The build checks the rendered version in every Markdown page before publishing.

Use the manual [version bump workflow](.github/workflows/version-bump.yml) on `master` to run `npm version patch`, `minor` or `major`, commit both npm manifests and push an annotated Git tag. Versioning does not dispatch production deployment. GitHub Actions bot-token pushes do not trigger the Pages push workflow, so publish separately using the existing production workflow or a later normal push to `master`.
