/** Two sheets: the copy action. Decorative: the button around it carries the name. */
export function CopyIcon(props: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      width={props.size}
      height={props.size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  )
}

/** A check mark: the copy went through. */
export function CheckIcon(props: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      width={props.size}
      height={props.size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

/**
 * A brand's mark (`brands.ts`), on Simple Icons' 24 grid in the text color. Decorative: the name
 * always stands beside it.
 */
export function BrandIcon(props: { path: string; size?: number; class?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={props.size ?? 14}
      height={props.size ?? 14}
      viewBox="0 0 24 24"
      fill="currentColor"
      class={['flex-none', props.class]}
    >
      <path d={props.path} />
    </svg>
  )
}
