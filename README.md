# Software Studio

Public concept site at https://softwarestudio.github.io/ built with VitePress. The production domain is managed separately.

## Local preview

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the static output.

## Editing

- Edit the hero and service cards in the YAML at the top of docs/index.md. The process steps below it are Markdown.
- Add a Markdown file such as docs/testing.md with a single # heading. Link it as [Testing](./testing.md) in another Markdown file or /testing.html in navigation.
- Navigation and WhatsApp details live in docs/.vitepress/config.mjs. Regenerate docs/public/whatsapp.svg if the chat link changes.
- Keep the sample report clearly fictional. Use public material only. Never commit customer data, secrets, private project details or credentials.

Open a pull request for a build check. Merging to master publishes via GitHub Actions using the built-in Pages deployment permissions. Only docs/.vitepress/dist is deployed. Keep the preview on the github.io domain and retain the noindex directive.

The repository also has legacy branch publishing enabled. The workflow waits for it before deploying VitePress. Selecting GitHub Actions as the sole publishing source under Settings → Pages removes the temporary branch build.
