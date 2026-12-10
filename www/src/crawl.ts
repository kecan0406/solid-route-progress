import { DOC_PAGES } from '~/docs'

const PAGES = ['/', '/showcase', ...DOC_PAGES.map((page) => page.href)]

const xml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

/**
 * `/sitemap.xml`, served by `src/middleware.ts`. Crawlers only read the origin's own `robots.txt`,
 * which the 2.x site serves, so that file names this sitemap.
 */
export const SITEMAP = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...PAGES.map((path) => `  <url><loc>${xml(`${__SP_SITE__}${path}`)}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
