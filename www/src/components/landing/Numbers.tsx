import { For } from 'solid-js'

const NUMBERS: [value: string, label: string][] = [
  ['2.4 kB', 'min+gzip for <RouteProgress />'],
  ['0', 'dependencies'],
  ['0', 'JS timers in the drift'],
  ['200ms', 'before anything draws'],
]

const FACTS: [title: string, text: string][] = [
  [
    'Last hold wins',
    'Routes, track() and start() each hold the bar. It completes when the last one lets go, and shows from inside an action() too.',
  ],
  [
    'Leaves the page',
    'External links, form posts and reloads show the bar too, through the Navigation API.',
  ],
  [
    'Compositor-only',
    'Only opacity and translate animate, so the bar stays smooth while the next route keeps the main thread busy.',
  ],
  [
    '@layer components',
    'Tailwind v4 utilities win without !important, and data-state works as a variant.',
  ],
  ['Server-rendered', 'The bar renders on the server as a labeled role="progressbar".'],
  [
    'RTL and forced colors',
    'It follows dir="rtl" and paints with the system highlight when colors are forced.',
  ],
]

/** The light panel after the hero: what the bar costs, then what it handles without being asked. */
export function Numbers() {
  return (
    <section
      aria-labelledby="numbers-title"
      class="flex flex-col items-center rounded-3xl bg-paper lo-paper px-5 py-24 text-ink md:rounded-[32px] md:px-12"
    >
      <div class="w-full max-w-[986px]">
        <h2
          id="numbers-title"
          class="text-[40px] leading-[1.2] font-medium tracking-[-0.03em] text-ink/92"
        >
          The whole bar, in numbers.
        </h2>
        <dl class="mt-12 grid grid-cols-2 border-t border-ink/10 lg:grid-cols-4">
          <For each={NUMBERS}>
            {([value, label]) => (
              <div class="flex flex-col-reverse justify-end gap-2 pt-6 pr-6 even:border-l even:border-ink/10 even:pl-6 lg:last:pr-0 lg:not-first:border-l lg:not-first:border-ink/10 lg:not-first:pl-6">
                <dt class="text-[15px] leading-[1.45] text-ink/70">{label}</dt>
                <dd class="font-mono text-[34px] leading-[1.1] font-medium tracking-[-0.04em] md:text-[44px] lg:text-[52px]">
                  {value}
                </dd>
              </div>
            )}
          </For>
        </dl>
        <div class="mt-[88px] grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10">
          <For each={FACTS}>
            {([title, text]) => (
              <div class="border-t border-ink/10 pt-5">
                <h3 class="text-[20px] font-[550] tracking-[-0.02em]">{title}</h3>
                <p class="mt-2 text-[16px] leading-[1.6] text-ink/70">{text}</p>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
