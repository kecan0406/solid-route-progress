import { For } from 'solid-js'

const WAYS = [
  {
    eyebrow: 'With @solidjs/router',
    title: 'Follows useIsRouting()',
    text: 'Links, navigate(), back and forward, form-action redirects, and every <Loading> the next route waits on.',
    code: `import { RouteProgress } from
  'solid-route-progress/router'

<RouteProgress />`,
  },
  {
    eyebrow: 'Without a router',
    title: 'Follows the Navigation API',
    text: 'No router needed. Navigations that leave the page show it too.',
    code: `import { NavigationProgress } from
  'solid-route-progress/navigation'

<NavigationProgress />`,
  },
  {
    eyebrow: 'Your own holds',
    title: 'Hold it for any work',
    text: 'Wrap the app in <ProgressProvider> and reach the same bar from anywhere.',
    code: `const progress = useProgress()

progress.track(
  fetch('/api/items'),
)`,
  },
]

/** The three entry points, each with the few lines it takes. */
export function WaysIn() {
  return (
    <section
      aria-labelledby="ways-title"
      class="flex flex-col items-center rounded-3xl bg-panel px-5 pt-[120px] pb-[72px] ring-1 ring-light/6 ring-inset md:rounded-[32px] md:px-12"
    >
      <div class="w-full max-w-[986px]">
        <h2
          id="ways-title"
          class="text-[40px] leading-[1.05] font-[550] tracking-[-0.05em] text-light/94 md:text-[72px]"
        >
          One bar,
          <br />
          three ways in.
        </h2>
        <p class="mt-5 max-w-[560px] text-[20px] leading-[1.45] tracking-[-0.01em] text-light/70">
          Every entry renders the same element and reads the same stylesheet.
        </p>
        <div class="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
          <For each={WAYS}>
            {(way) => (
              <article class="flex flex-col overflow-hidden rounded-3xl bg-light/4 ring-1 ring-light/7 ring-inset">
                <div class="flex flex-col gap-2 px-6 pt-7 pb-5">
                  <span class="text-[14px] font-[450] text-light/70">{way.eyebrow}</span>
                  <h3 class="text-[20px] font-[450] tracking-[-0.02em]">{way.title}</h3>
                  <p class="text-[15px] leading-[1.6] text-light/70">{way.text}</p>
                </div>
                <pre class="mt-auto border-t border-light/7 bg-[oklch(0_0_0/0.25)] px-6 py-[18px] font-mono text-[12.5px] leading-[1.7] whitespace-pre-wrap text-light/85">
                  {way.code}
                </pre>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
