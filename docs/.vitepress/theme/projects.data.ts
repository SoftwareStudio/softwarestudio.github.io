import { createContentLoader } from 'vitepress'
export declare const data: { title: string, description: string, url: string, sector: string }[]
export default createContentLoader('projects/*.md', {
  transform: pages => pages.filter(p => !p.url.endsWith('/')).map(({ url, frontmatter: fm }) => {
    if (!fm.title || !fm.sector || !fm.description) throw new Error('Incomplete project ' + url)
    return { url, title: fm.title, description: fm.description, sector: fm.sector }
  }).sort((a, b) => a.title.localeCompare(b.title))
})
