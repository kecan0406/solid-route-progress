import { HydrationScript } from '@solidjs/web'
import type { ParentProps } from 'solid-js'
import latin from 'pretendard/dist/web/variable/woff2-dynamic-subset/PretendardVariable.subset.91.woff2?url'

/**
 * Pretendard's Latin subset, the author's own file unmodified: it covers nearly every glyph on
 * this English site, so it is the one font on the critical path, preloaded with the HTML. The
 * face and range are copied from `pretendardvariable-dynamic-subset.css`, which `fonts.css`
 * loads in full once the page settles.
 */
const LATIN_FACE = `@font-face{font-family:'Pretendard Variable';font-style:normal;font-display:swap;font-weight:45 920;src:url(${latin}) format('woff2-variations');unicode-range:U+20-22,U+27-2a,U+2c-39,U+3a-3b,U+3f,U+41-4e,U+4f-5d,U+61-7b,U+7d,U+a0-a1,U+ab,U+ad-ae,U+b7,U+bb,U+bf,U+2013-2014,U+201c-201d,U+2122,U+ac00,U+ace0,U+ae30,U+b2e4,U+b85c,U+b9ac,U+c0ac,U+c2a4,U+c2dc,U+c774,U+c778,U+c9c0,U+d558}`

const THEME_INIT = `try{var t=localStorage.getItem('sp-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`

/** The document shell around `App.tsx`. Start mode injects the hashed scripts and styles. */
export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* the brand's files, all drawn from `brand.ts` by `scripts/brand.mjs` */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="oklch(1 0 0)" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="oklch(0.145 0 0)" media="(prefers-color-scheme: dark)" />
        {/* the docs as Markdown for agents (https://llmstxt.org, `llms.ts`) */}
        <link rel="describedby" href="/llms.txt" />
        {/* Site-wide Open Graph; each route adds its title, description, URL and card (`PageMeta`). */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="solid-route-progress" />
        <meta name="twitter:card" content="summary_large_image" />
        {/* Pretendard is bundled, so no font CDN. Only its Latin subset is on the critical path. */}
        <link rel="preload" href={latin} as="font" type="font/woff2" crossorigin="" />
        {/* eslint-disable-next-line solid/no-innerhtml -- a static constant, no user input */}
        <style innerHTML={LATIN_FACE} />
        {/* eslint-disable-next-line solid/no-innerhtml -- a static constant, no user input */}
        <script innerHTML={THEME_INIT} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
