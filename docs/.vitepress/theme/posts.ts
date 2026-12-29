import type { ContentData } from 'vitepress'

export interface Post {
  url: string
  title: string
  description: string
  date: string
  topic: string
}

export function newestFirst(pages: ContentData[]): Post[] {
  return pages.filter(p => !p.url.endsWith('/')).map(({ url, frontmatter: fm }) => {
    const { title, description, date, topic } = fm
    if (![title, description, date, topic].every(v => typeof v === 'string' && v.trim()) ||
        !/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)
      throw new Error(`${url} needs title, description, quoted ISO date and topic`)
    return { url, title, description, date, topic }
  }).sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url))
}
