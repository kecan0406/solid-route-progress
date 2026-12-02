import { Link, Meta, Title } from '@solidjs/meta'
import { cardPath } from '~/brand'

/**
 * The per-page head: title, description, canonical URL, their Open Graph twins and the page's
 * link card (`scripts/brand.mjs` draws one per page). Render it once per route; `@solidjs/meta`
 * keys `<meta>` by name or property, so a second `PageMeta` would replace this one's tags. The
 * site-wide Open Graph tags (type, site name, card type) live in `Document.tsx`.
 */
export function PageMeta(props: { title: string; description: string; path: string }) {
  const url = () => `${__SP_SITE__}${props.path}`
  return (
    <>
      <Title>{props.title}</Title>
      <Meta name="description" content={props.description} />
      <Meta property="og:title" content={props.title} />
      <Meta property="og:description" content={props.description} />
      <Meta property="og:url" content={url()} />
      <Meta property="og:image" content={`${__SP_SITE__}${cardPath(props.path)}`} />
      <Meta property="og:image:width" content="1200" />
      <Meta property="og:image:height" content="630" />
      <Meta
        property="og:image:alt"
        content={`${props.title}: the page's title and description on a dark stage, under a progress bar two-thirds across.`}
      />
      <Link rel="canonical" href={url()} />
    </>
  )
}
