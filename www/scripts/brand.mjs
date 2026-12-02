// Draws every brand file in `public/` from `src/brand.ts` and `src/docs.ts`, in headless
// Chromium: the favicons, the touch and app icons with the manifest, a link card per page, the
// README's banners and the repository's social preview. Run from the repo root after changing the
// mark, a page's title or description, or the copy below: `node www/scripts/brand.mjs`
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { chromium } from 'playwright'
import { cardPath, faviconSvg, MARK, OFF_PAGE } from '../src/brand.ts'
import { DOC_PAGES, DOCS } from '../src/docs.ts'

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'))
const HOST = new URL(pkg.homepage).host
const out = (path) => {
  const file = new URL(`../public${path}`, import.meta.url).pathname
  mkdirSync(dirname(file), { recursive: true })
  return file
}
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** Copy for a card: escaped, and the package's name never broken at its hyphens. */
const copy = (text) =>
  esc(text).replaceAll(pkg.name, `<span style="white-space:nowrap">${pkg.name}</span>`)

// The landing's and the showcase's copy, as their routes give it (`routes/index.tsx`,
// `routes/(site)/showcase.tsx`); the docs pages bring their own from `docs.ts`.
const PAGES = [
  {
    path: '/',
    label: 'Route progress bar for SolidJS',
    title: 'Progress, drawn in CSS.',
    description:
      'A route progress bar for SolidJS. Its drift is one long CSS transition: no JavaScript steps it, and any stylesheet themes it.',
    fill: 0.62,
  },
  {
    path: '/showcase',
    label: 'Showcase',
    title: 'Showcase',
    description: 'Sites and apps that show a route progress bar drawn by solid-route-progress.',
    fill: 0.86,
  },
  // the bar has got as far through the docs as the page sits in their reading order
  ...DOC_PAGES.map((page, i) => ({
    path: page.href,
    label: `Docs · ${DOCS.find((group) => group.pages.includes(page)).group}`,
    title: page.title,
    description: page.description,
    fill: 0.16 + (0.78 * i) / (DOC_PAGES.length - 1),
  })),
]

const font = readFileSync(
  new URL(
    '../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2',
    import.meta.url,
  ),
).toString('base64')

/** The file's page: the site's font on `ground`, sized to the file. */
const doc = (width, height, body, ground = 'oklch(0.11 0 0)') => /* html */ `<!doctype html>
<style>
  @font-face { font-family: Pretendard; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 45 920; }
  * { margin: 0; box-sizing: border-box; }
  body { width: ${width}px; height: ${height}px; overflow: hidden; position: relative; background: ${ground};
    color: oklch(0.985 0 0); font-family: Pretendard, sans-serif; }
  .mono { font-family: ui-monospace, Menlo, monospace; }
</style>${body}`

/** The mark at `scale` times its size in `color`, lit from within unless `glow` is off. */
const mark = (scale, color = 'oklch(0.985 0 0)', glow = true) =>
  `<span style="position:relative;display:inline-block;flex:none;width:${MARK.width * scale}px;height:${MARK.height * scale}px;border-radius:999px;overflow:hidden;background:color-mix(in oklch, ${color} 16%, transparent)"><i style="position:absolute;inset:0 auto 0 0;width:${MARK.fill * 100}%;border-radius:999px;background:${color};${glow ? `box-shadow:0 0 ${4 * scale}px ${color}` : ''}"></i></span>`

/**
 * The screen's bar at `fill` with the light it throws, lit as the landing lights it (`app.css`
 * `.lo-light`): stacked glows along the lit length, a blurred bloom just behind the head, and a
 * wide blurred pool below.
 */
const screenBar = (fill, { color = 'oklch(0.985 0 0)', light = 1 } = {}) => {
  const c = (alpha) => `color-mix(in oklch, ${color} ${alpha * light}%, transparent)`
  const head = `left:calc(${fill * 100}% - 80px)`
  return `<div style="position:absolute;top:40px;left:calc(${fill * 100}% - 120px);width:1100px;height:520px;translate:-50% -50%;border-radius:50%;background:${c(7)};filter:blur(110px)"></div>
<div style="position:absolute;top:0;${head};width:280px;height:90px;translate:-50% -50%;border-radius:50%;background:${c(30)};filter:blur(36px)"></div>
<div style="position:absolute;inset:0 auto auto 0;width:${fill * 100}%;height:6px;background:${color};box-shadow:0 0 4px 0 ${c(55)},0 1px 14px 1px ${c(26)},0 6px 44px 6px ${c(10)},0 24px 120px 24px ${c(4)}"></div>`
}

/** A page's link card: the stage, the screen's bar, and a panel with the page on it. */
const card = (page, width = 1200, height = 630) =>
  doc(
    width,
    height,
    `${screenBar(page.fill)}
<div style="position:absolute;inset:44px 44px 0;border-radius:32px 32px 0 0;background:oklch(0.155 0 0 / 0.72);box-shadow:inset 0 0 0 1px oklch(1 0 0 / 0.06);padding:56px 72px;display:flex;flex-direction:column">
  <div style="display:flex;align-items:center;gap:16px;font-size:30px;font-weight:600;letter-spacing:-0.02em">${mark(1.7)}solid-route-progress
    <span class="mono" style="margin-left:auto;font-size:20px;font-weight:500;letter-spacing:0;color:oklch(1 0 0 / 0.55)">${esc(page.label)}</span></div>
  <h1 style="margin-top:auto;font-size:${page.title.length > 22 ? 72 : 84}px;line-height:1.02;font-weight:600;letter-spacing:-0.045em">${esc(page.title)}</h1>
  <p style="margin-top:24px;font-size:28px;line-height:1.4;color:oklch(1 0 0 / 0.7);max-width:920px">${copy(page.description)}</p>
  <div class="mono" style="margin:40px 0 48px;font-size:22px;font-weight:500;color:oklch(1 0 0 / 0.5)">${HOST}${page.path === '/' ? '' : page.path}</div>
</div>`,
  )

/**
 * The README's banner in the reader's scheme: the lockup and the line, under the screen's bar. On
 * paper the bar is ink, which throws no light, so it goes without one.
 */
const banner = (scheme) => {
  const dark = scheme === 'dark'
  const ink = dark ? 'oklch(0.985 0 0)' : 'oklch(0.145 0 0)'
  return doc(
    1280,
    320,
    `${screenBar(0.62, { color: ink, light: dark ? 1 : 0 })}
<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 88px;color:${ink}">
  <div style="display:flex;align-items:center;gap:18px;font-size:34px;font-weight:600;letter-spacing:-0.02em">${mark(1.9, ink, dark)}solid-route-progress</div>
  <div style="margin-top:22px;font-size:58px;line-height:1.05;font-weight:600;letter-spacing:-0.045em">Progress, drawn in CSS.</div>
</div>`,
    dark ? 'oklch(0.11 0 0)' : 'oklch(0.99 0 0)',
  )
}

/** An app icon: the mark lit on the stage, inside the middle 62% so a mask never cuts it. */
const appIcon = (size) =>
  doc(
    size,
    size,
    `<div style="position:absolute;left:50%;top:50%;width:${size * 1.2}px;height:${size}px;translate:-50% -50%;background:radial-gradient(closest-side,oklch(1 0 0 / 0.14),oklch(1 0 0 / 0.04) 55%,transparent)"></div>
<div style="position:absolute;left:50%;top:50%;translate:-50% -50%;display:flex">${mark((size * 0.62) / MARK.width)}</div>`,
    OFF_PAGE.stage,
  )

/** A favicon size: the mark alone on transparent, in the mid neutral that reads on any chrome. */
const tabIcon = (size) =>
  doc(
    size,
    size,
    `<div style="position:absolute;left:50%;top:50%;translate:-50% -50%;display:flex">${mark((size * 0.875) / MARK.width, OFF_PAGE.mid, false)}</div>`,
    'transparent',
  )

/** PNGs into one `.ico`: a 6-byte header, a 16-byte entry per image, then the images. */
const ico = (pngs) => {
  const header = Buffer.alloc(6 + 16 * pngs.length)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  let offset = header.length
  pngs.forEach(([size, png], i) => {
    const entry = 6 + 16 * i
    header.writeUInt8(size % 256, entry)
    header.writeUInt8(size % 256, entry + 1)
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })
  return Buffer.concat([header, ...pngs.map(([, png]) => png)])
}

const browser = await chromium.launch()
const page = await browser.newPage()
const shot = async (html, width, height, transparent = false) => {
  await page.setViewportSize({ width, height })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  return page.screenshot({ omitBackground: transparent })
}

for (const p of PAGES) writeFileSync(out(cardPath(p.path)), await shot(card(p), 1200, 630))
writeFileSync(out('/brand/social.png'), await shot(card(PAGES[0], 1280, 640), 1280, 640))
for (const scheme of ['dark', 'light'])
  writeFileSync(out(`/brand/banner-${scheme}.png`), await shot(banner(scheme), 1280, 320))

writeFileSync(out('/apple-touch-icon.png'), await shot(appIcon(180), 180, 180))
for (const size of [192, 512])
  writeFileSync(out(`/icon-${size}.png`), await shot(appIcon(size), size, size))
const tabs = []
for (const size of [16, 32, 48]) tabs.push([size, await shot(tabIcon(size), size, size, true)])
writeFileSync(out('/favicon.ico'), ico(tabs))
writeFileSync(out('/favicon.svg'), `${faviconSvg()}\n`)
writeFileSync(
  out('/site.webmanifest'),
  `${JSON.stringify(
    {
      name: pkg.name,
      short_name: pkg.name,
      description: pkg.description,
      start_url: '/',
      display: 'standalone',
      // hex, like the favicons: the manifest is read outside the page, without its tokens
      background_color: OFF_PAGE.stage,
      theme_color: OFF_PAGE.stage,
      icons: [192, 512].map((size) => ({
        src: `/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose: 'any maskable',
      })),
    },
    null,
    2,
  )}\n`,
)

await browser.close()
console.log(
  `${PAGES.length} link cards, 2 banners, the social preview, 3 app icons, 2 favicons, the manifest`,
)
