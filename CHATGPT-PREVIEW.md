# Reviewing a pull request

Use Node 24. From a clean checkout, replace `N` with the PR number:

```sh
git fetch origin pull/N/head:preview-pr-N
git switch preview-pr-N
npm ci
ISOLATED_PREVIEW=true npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open http://127.0.0.1:4173/ in a browser. Review navigation and content at desktop and mobile widths, in both light and dark modes. The PR build preserves contact button layout, disables contact links and substitutes a non-scannable QR placeholder; it retains `noindex`. The normal build remains the production build.

In another terminal, with the preview server stopped, run:

```sh
npx playwright install chromium
ISOLATED_PREVIEW=true npm run test:e2e
npx playwright show-report
```

On Linux, `npx playwright install --with-deps chromium` also installs browser system dependencies. The tests serve the built output, check internal links and assets, JavaScript errors and axe WCAG AA violations, and save screenshots in the HTML report. Automated checks do not replace manual accessibility or visual review.

To test the production configuration locally, stop the server and run `ISOLATED_PREVIEW=false npm run build` followed by `ISOLATED_PREVIEW=false npm run test:e2e`. Do not publish this build as a PR preview.

## PR status and artifacts

In the PR **Checks** tab, open **PR validation / browser-tests (preview)** and inspect the logs. The run uploads `isolated-preview` after a successful build, and `playwright-report-preview` and `playwright-report-production` (including screenshots and failure traces) even when tests fail, if files exist. Download the artifacts from the workflow run; they expire after seven days. The report can be opened locally as `playwright-report/index.html`. A failed or pending check is not a successful review.

To inspect the downloaded `isolated-preview` zip, extract it into an empty directory and serve that directory at the root of a local HTTP server, for example `python3 -m http.server 4173 --bind 127.0.0.1 --directory /absolute/path/to/extracted-preview`. Open http://127.0.0.1:4173/. PR artifacts are untrusted active content: use an isolated browser or VM, not an authenticated production browser, and do not expose the server to the network.

ChatGPT's embedded preview is environment-dependent: it may not access GitHub artifacts, localhost, the branch, browser state, or an externally hosted site. A URL or a screenshot alone does not establish that the current PR was built or reviewed. Provide the actual run, status and screenshots, and verify them in a browser when access is available. The AI must not approve or merge the PR; a human reviewer makes that decision.

## Pages limitation

There is deliberately no `/preview/pr-N/` URL or automated PR comment. GitHub Pages serves one deployment for this site: the current master deployment replaces the whole site. A PR deployment would overwrite production and other previews unless a trusted publisher assembled a fresh, complete production-and-active-preview snapshot and serialized **all** publication and close/update events. It would also serve untrusted PR JavaScript on the production origin. The existing workflow has no trusted isolated storage or safe same-origin publication mechanism. Running PR code with Pages or comment write privileges is not an acceptable workaround. Therefore PRs use the downloadable artifact instead; each run has its own immutable artifact and retention handles cleanup. No close-event deletion or public preview lifecycle is claimed.

Master pushes and manual master dispatches continue to publish the normal production build. No Pages or branch-protection settings are changed by this PR.

## Required status check

A repository administrator may configure the branch ruleset or branch protection for `master` to require **Studio preview / build** after this workflow is present on the default branch and has run. Confirm the exact check name in the PR Checks tab; do not require the deployment job, which is intentionally skipped for PRs. This change does not configure branch protection.
