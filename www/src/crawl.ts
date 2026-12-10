import routes from 'virtual:file-routes'

/**
 * The pages search engines should index: every route with a fixed path, once. `(group)` segments
 * (the `(site)` shell) add nothing to the URL, `/docs/` (the docs index) folds into `/docs`, the
 * canonical form, and the 404 catch-all has no fixed path.
 */
const PAGES = [
  ...new Set(
    routes
      .filter((route) => route.page && !/[*:]/.test(route.path))
      .map((route) => route.path.replace(/\/\([^/]+\)/g, '').replace(/(.)\/$/, '$1') || '/'),
  ),
].sort()

const xml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

/** `/robots.txt` and `/sitemap.xml`, served by `src/middleware.ts`, with their content types. */
export const CRAWL: Record<string, { type: string; body: string }> = {
  '/robots.txt': {
    type: 'text/plain; charset=utf-8',
    body: [
      'User-agent: *',
      'Allow: /',
      '',
      '# The docs as Markdown for agents: /llms.txt (index), /llms-full.txt (everything)',
      `Sitemap: ${__SP_SITE__}/sitemap.xml`,
      // the 1.x docs (`/v1`, proxied from their own app) list their pages there
      `Sitemap: ${__SP_SITE__}/v1/sitemap.xml`,
      '',
    ].join('\n'),
  },
  '/sitemap.xml': {
    type: 'application/xml; charset=utf-8',
    body: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...PAGES.map((path) => `  <url><loc>${xml(`${__SP_SITE__}${path}`)}</loc></url>`),
      '</urlset>',
      '',
    ].join('\n'),
  },
}
