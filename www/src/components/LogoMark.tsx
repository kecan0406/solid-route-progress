import { MARK } from '~/brand'

/**
 * The site's mark (`brand.ts`): a track with the bar two-thirds of the way along it, in the
 * surrounding text color. Decorative, since the name always sits beside it. `glow` lights the
 * bar from within, as on the dark hero.
 */
export function LogoMark(props: { glow?: boolean }) {
  return (
    <span
      aria-hidden="true"
      class="relative flex-none overflow-hidden rounded-full bg-current/16"
      style={{ width: `${MARK.width}px`, height: `${MARK.height}px` }}
    >
      <span
        class={[
          'absolute inset-y-0 left-0 rounded-full bg-current',
          { 'shadow-[0_0_8px_currentColor]': props.glow },
        ]}
        style={{ width: `${MARK.fill * 100}%` }}
      />
    </span>
  )
}
