import { Script } from '@solidjs/meta'

const NAME = 'solid-route-progress'
const url = (path: string) => `${__SP_SITE__}${path}`

/**
 * A page's schema.org JSON-LD, for search engines and the agents that read them. `@solidjs/web`
 * escapes `<` inside a JSON script, on the server and the client, so no value can close the tag.
 *
 * The `key` gives the tag the same identity on both sides: without one a script gets a per-render
 * id, so hydration would leave the server's copy behind and add its own, and a client navigation
 * would keep the stale one.
 */
export function StructuredData(props: { graph: object[] }) {
  return (
    <Script key="structured-data" type="application/ld+json">
      {JSON.stringify({ '@context': 'https://schema.org', '@graph': props.graph })}
    </Script>
  )
}

/** The site. On the home page it gives Google the site name to show above each result. */
export const website = () => ({
  '@type': 'WebSite',
  name: NAME,
  url: url('/'),
  inLanguage: 'en',
})

/** The package, with the facts `package.json` holds (`vite.config.ts`). */
export const sourceCode = (description: string) => ({
  '@type': 'SoftwareSourceCode',
  name: NAME,
  description,
  url: url('/'),
  codeRepository: __SP_REPO__,
  programmingLanguage: 'TypeScript',
  license: 'https://spdx.org/licenses/MIT.html',
  version: __SP_VERSION__,
  sameAs: [`https://www.npmjs.com/package/${NAME}`],
})

/** A step of a page's breadcrumb trail. */
export interface Crumb {
  name: string
  path: string
}

/** Home, then `trail`: the breadcrumb Google can show in place of the URL. */
export const breadcrumbs = (trail: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: url(crumb.path),
  })),
})
