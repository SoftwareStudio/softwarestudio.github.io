import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

// package.json is the single source of truth for the website version.
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
if (typeof version !== 'string' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version)) {
  throw new Error('package.json must contain a valid semantic version')
}

if (process.argv.includes('--verify')) {
  // Verify the actual static HTML sent to Pages and Azure, not just Vue state.
  // Keep this build assertion separate from Playwright's layout-only tests.
  const docs = new URL('../docs/', import.meta.url)
  const dist = new URL('.vitepress/dist/', docs)
  const pages = readdirSync(docs, { withFileTypes: true })
    .filter(file => file.isFile() && file.name.endsWith('.md'))
    .map(file => file.name.replace(/\.md$/, '.html'))
  if (!pages.length) throw new Error('No site pages found to verify')
  for (const page of pages) {
    const html = readFileSync(new URL(page, dist), 'utf8')
    const blocked = /<meta\b(?=[^>]*\bname=["'](?:robots|googlebot)["'])(?=[^>]*\bcontent=["'][^"']*\b(?:noindex|none)\b)[^>]*>/i.test(html)
    if (process.env.AZURE_PREVIEW_BUILD !== 'true' && blocked) {
      throw new Error(page + ' blocks indexing on GitHub Pages')
    }
    if (!html.includes('data-site-version="' + version + '"') ||
        !html.includes('>v' + version + '</span>')) {
      throw new Error(page + ' is missing footer version v' + version)
    }
  }
  console.log('Verified footer v' + version + ' in ' + pages.length + ' generated pages')
} else {
  // Ignore this generated module in Git; clean checkouts recreate it before building.
  const output = new URL('../docs/.vitepress/theme/version.generated.js', import.meta.url)
  writeFileSync(output, '// Generated from package.json; do not edit.\nexport const siteVersion = ' + JSON.stringify(version) + '\n')
  console.log('Generated site version v' + version)
}
