/**
 * The brand's one source. The mark is a pill-shaped track with the bar two-thirds of the way
 * along it: the bar caught mid-drift. `LogoMark` draws it on the page, and `scripts/brand.mjs`
 * draws every file that carries it off the page (the favicons, the touch and app icons, the link
 * cards, the README's banners and the repository's social preview) from the same numbers, so
 * none of them is drawn by hand.
 */
export const MARK = {
  /** The mark's size in CSS pixels where it sits beside the name; everything else scales it. */
  width: 26,
  height: 5,
  /** How far along the track the bar has got. */
  fill: 0.68,
} as const

/**
 * Colors for files rasterized outside the page (favicons, the manifest), which cannot read the
 * stylesheet's tokens, so they stay hex. Each is the hex of an `app.css` token.
 */
export const OFF_PAGE = {
  /** `--primary` light, oklch(0.205 0 0). */
  ink: '#171717',
  /** `--primary` dark, oklch(0.985 0 0). */
  light: '#fafafa',
  /** `--muted-foreground` light, oklch(0.556 0 0): reads on light and dark browser chrome. */
  mid: '#737373',
  /** `--stage`, oklch(0.11 0 0): the landing's ground, and the app icons'. */
  stage: '#040404',
} as const

/**
 * The mark as SVG shapes at `x`, `y`, `scale` times its size: the track, then the bar on it.
 * `track` and `bar` are each rect's paint attributes, e.g. `fill="#fafafa" fill-opacity=".2"`.
 */
export function markShapes(options: {
  x: number
  y: number
  scale: number
  track: string
  bar: string
}): string {
  const w = MARK.width * options.scale
  const h = MARK.height * options.scale
  const at = `x="${options.x}" y="${options.y}" height="${h}" rx="${h / 2}"`
  return `<rect ${at} width="${w}" ${options.track}/><rect ${at} width="${w * MARK.fill}" ${options.bar}/>`
}

/**
 * `favicon.svg`: the mark across a 32 grid in the browser chrome's own scheme, ink on light and
 * light on dark, each over a faint track of itself.
 */
export function faviconSvg(): string {
  const scale = 28 / MARK.width
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
    `<style>rect{fill:${OFF_PAGE.ink}}@media (prefers-color-scheme:dark){rect{fill:${OFF_PAGE.light}}}</style>`,
    markShapes({
      x: 2,
      y: (32 - MARK.height * scale) / 2,
      scale,
      track: 'fill-opacity=".2"',
      bar: '',
    }),
    '</svg>',
  ].join('')
}

/** A page's link card, as `scripts/brand.mjs` writes it: `/og.png` for the landing, else under `/og/`. */
export const cardPath = (path: string) => (path === '/' ? '/og.png' : `/og${path}.png`)
