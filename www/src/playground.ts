import { createSignal } from 'solid-js'
import type { JSX } from '@solidjs/web'

/**
 * The bar colors the landing page offers. Named so a swatch reads as "blue" to assistive tech,
 * not as a wall of `oklch()`.
 *
 * `neutral` is the theme's own color, so the bar flips with the color scheme it is drawn in. The
 * three hues are hackerspub's status colors, which it declares once for both schemes.
 */
export const SWATCHES = [
  { name: 'neutral', color: 'var(--primary)' },
  { name: 'blue', color: 'oklch(0.68 0.148143 238.1044)' },
  { name: 'green', color: 'oklch(0.69 0.1481 162.37)' },
  { name: 'amber', color: 'oklch(0.71 0.186 48.13)' },
]

export type Swatch = (typeof SWATCHES)[number]

/** The swatch the visitor picked. Every bar on the site paints with it, the site's own included. */
export const [swatch, setSwatch] = createSignal<Swatch>(SWATCHES[0]!)

/** `--sp-color` for a bar, from the picked swatch. */
export const barStyle = (): JSX.CSSProperties => ({ '--sp-color': swatch().color })

/** The picked swatch is the theme's own color, which flips with the scheme. */
export const neutral = () => swatch() === SWATCHES[0]
