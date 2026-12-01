import { For } from 'solid-js'
import { barStyle, neutral, setSwatch, swatch, SWATCHES, type Swatch } from '~/playground'

/**
 * How a swatch looks on this light panel. `var(--primary)` would resolve where it is declared, on
 * the dark page, and come out white, so the neutral one is the theme's light-scheme primary.
 */
const face = (option: Swatch) => (option === SWATCHES[0] ? 'oklch(0.205 0 0)' : option.color)

/**
 * Pick the bar's color. The choice reaches every bar on the site, this page's and the site's own,
 * and the stylesheet beside the swatches says how to set the same thing yourself.
 */
export function Playground() {
  return (
    <section
      aria-labelledby="play-title"
      class="flex flex-col items-center rounded-3xl bg-paper lo-paper px-5 py-24 text-ink md:rounded-[32px] md:px-12"
    >
      <div class="grid w-full max-w-[986px] items-center gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <h2
            id="play-title"
            class="text-[40px] leading-[1.05] font-[550] tracking-[-0.045em] text-ink/92 md:text-[56px]"
          >
            The only color is the one you give it.
          </h2>
          <p class="mt-5 text-[18px] leading-[1.55] text-ink/70">
            Set --sp-color on :root, on a class, or inline. Nothing else on this page carries a hue.
          </p>
          <div role="group" aria-label="Bar color" class="mt-8 flex gap-3">
            <For each={SWATCHES}>
              {(option) => (
                <button
                  type="button"
                  aria-label={`Bar color ${option.name}`}
                  aria-pressed={swatch() === option ? 'true' : 'false'}
                  onClick={() => setSwatch(option)}
                  style={{ background: face(option) }}
                  class="size-[34px] cursor-pointer rounded-full aria-pressed:shadow-[0_0_0_2px_var(--paper),0_0_0_4px_var(--ink)]"
                />
              )}
            </For>
          </div>
        </div>
        <div
          class="overflow-hidden rounded-3xl bg-panel text-light shadow-[0_30px_60px_-30px_oklch(0_0_0/0.45)] [color-scheme:dark]"
          style={barStyle()}
        >
          <div
            aria-hidden="true"
            class="relative h-[151px] overflow-hidden border-b border-light/7"
          >
            <div class="absolute inset-x-0 top-0 h-[3px]">
              <div class="absolute inset-y-0 right-[30%] left-0 bg-(--sp-color) shadow-[0_0_10px_var(--sp-color),0_0_5px_var(--sp-color)]" />
            </div>
            <div class="absolute top-0 left-[70%] h-[300px] w-[520px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--sp-color)_14%,transparent),transparent)]" />
            <span class="absolute bottom-5 left-6 font-mono text-[12.5px] text-light/70">
              .sprogress[data-state='trickle']
            </span>
          </div>
          <pre class="px-6 py-[22px] font-mono text-[13.5px] leading-[1.75] whitespace-pre-wrap text-light/92">
            <span class="text-light/70">/* src/app.css */</span>
            {`\n@import 'solid-route-progress/style.css';\n\n:root {\n  --sp-color: `}
            <span class={neutral() ? undefined : 'font-semibold text-(--sp-color)'}>
              {swatch().color}
            </span>
            {`;\n  --sp-height: 3px;\n}`}
          </pre>
        </div>
      </div>
    </section>
  )
}
