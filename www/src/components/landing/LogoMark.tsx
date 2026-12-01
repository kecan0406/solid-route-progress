/**
 * The site's mark: a bar two-thirds of the way along its track. Decorative, since the name sits
 * beside it. `glow` lights the bar from within, as on the dark hero.
 */
export function LogoMark(props: { glow?: boolean }) {
  return (
    <span
      aria-hidden="true"
      class="relative h-[5px] w-[26px] flex-none overflow-hidden rounded-[3px] bg-light/16"
    >
      <span
        class={[
          'absolute inset-y-0 right-[32%] left-0 rounded-[3px] bg-light',
          { 'shadow-[0_0_8px_oklch(1_0_0/0.8)]': props.glow },
        ]}
      />
    </span>
  )
}
