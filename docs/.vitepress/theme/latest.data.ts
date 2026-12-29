import { createContentLoader } from 'vitepress'
import { newestFirst, type Post } from './posts.ts'
export declare const data: Post[]
export default createContentLoader('blog/*.md', { transform: pages => newestFirst(pages).slice(0, 3) })
