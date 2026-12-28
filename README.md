# Software Studio

Public concept site at https://softwarestudio.github.io/ built with VitePress. The production domain is managed separately.

## Local preview

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the static output.

For the isolated PR build and browser checks, run `ISOLATED_PREVIEW=true npm run build`, `npx playwright install chromium`, and `ISOLATED_PREVIEW=true npm run test:e2e`. Open the report with `npx playwright show-report`. See [CHATGPT-PREVIEW.md](CHATGPT-PREVIEW.md) for PR review and artifact instructions.

## Editing

- Edit the hero and service cards in the YAML at the top of docs/index.md. The process steps below it are Markdown.
- Add a Markdown file such as docs/testing.md with a single # heading. Link it as `[Testing](./testing.md)` in another Markdown file or /testing.html in navigation.
- Navigation and WhatsApp details live in docs/.vitepress/config.mjs. Regenerate docs/public/whatsapp.svg if the chat link changes.
- Keep the sample report clearly fictional. Use public material only. Never commit customer data, secrets, private project details or credentials.

## Publishing the preview

Keep **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.

1. Open a pull request. The [PR validation workflow](.github/workflows/pr-validation.yml) builds and tests both production and isolated preview configurations without publishing. Download its isolated preview and browser report from the workflow run.
2. Merge into `master`. GitHub Actions builds the site and deploys only `docs/.vitepress/dist` to [GitHub Pages](https://softwarestudio.github.io/).
3. Check the [workflow run](https://github.com/SoftwareStudio/softwarestudio.github.io/actions/workflows/pages.yml) and open the preview to verify your changes.

To republish without a commit, select **Run workflow** on `master`. The workflow uses GitHub's built-in Pages permissions and needs no custom secrets.

Keep the preview on the github.io domain and retain the `noindex` directive. The content is still public.
