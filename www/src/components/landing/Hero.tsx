import { Show } from 'solid-js'
import { Bar, Progress, type ProgressController } from 'solid-route-progress'
import { createCopy } from '~/clipboard'
import { CheckIcon, CopyIcon } from '~/components/Icons'
import { LogoMark } from '~/components/LogoMark'
import { Simulator } from '~/components/landing/Simulator'
import { installCommand, manager } from '~/install'
import { BRANDS, MARKS } from '~/brands'
import { BrandIcon } from '~/components/Icons'
import { REPO } from '~/links'
import { barStyle } from '~/playground'

const NAV = 'hidden transition-colors hover:text-light md:inline'

/** The release line, e.g. `2.0` for 2.0.3. */
const LINE = __SP_VERSION__.split('.').slice(0, 2).join('.')

/** `--sp-value` as the inspector prints it: at most two decimals, no trailing zeros. */
const decimal = (value: number) => String(Number(value.toFixed(2)))

/**
 * The dark stage. The bar across the top of the screen, the light it throws on the stage and the
 * underline all follow the demo's controller, which the window below drives; the inspector prints
 * what that controller writes.
 */
export function Hero(props: { demo: ProgressController }) {
  const [copied, copy] = createCopy()
  let stage: HTMLElement | undefined

  return (
    <section
      ref={(element) => (stage = element)}
      aria-labelledby="hero-title"
      class="relative flex flex-col items-center overflow-hidden rounded-3xl bg-panel px-5 ring-1 ring-light/6 ring-inset md:rounded-[32px] md:px-12"
    >
      {/* the light the screen's bar throws, fixed with it but under the copy so the text stays crisp */}
      <Progress
        controller={props.demo}
        aria-hidden="true"
        busyAttribute={false}
        class="lo-lamp z-0"
        style={barStyle()}
      >
        <Bar class="lo-light" />
      </Progress>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-light/12 to-transparent"
      />
      {/* the bar itself sits where a route progress bar does: fixed to the top of the screen */}
      <Progress controller={props.demo} aria-hidden="true" busyAttribute={false} style={barStyle()}>
        <Bar class="lo-glow" />
      </Progress>

      <header class="relative z-[4] flex h-[82px] w-full max-w-page items-center gap-3">
        <a href="/" class="flex items-center gap-2.5 whitespace-nowrap">
          <LogoMark glow />
          <span class="text-[18px] font-semibold tracking-[-0.02em]">solid-route-progress</span>
        </a>
        <nav
          aria-label="Main"
          class="ml-auto flex items-center gap-[22px] text-[14px] font-[450] tracking-[0.01em] text-light/70"
        >
          <a class={NAV} href="/docs">
            Docs
          </a>
          <a class={NAV} href="/docs/examples">
            Examples
          </a>
          <a class={NAV} href="/showcase">
            Showcase
          </a>
          <a class={`${NAV} items-center gap-1.5 md:inline-flex`} href={REPO}>
            <BrandIcon path={MARKS.github} />
            GitHub
          </a>
          {/* the hero repeats it right below, so the narrowest screens keep just the name */}
          <a
            href="/docs/quick-start"
            class="hidden h-8 items-center rounded-full bg-light px-4 whitespace-nowrap text-ink min-[360px]:inline-flex"
          >
            Get started
          </a>
        </nav>
      </header>

      <div class="relative mt-24 grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-end gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <p class="lo-in inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[13px] tracking-[0.02em] whitespace-nowrap text-light/70">
            <span>solid-route-progress {LINE}</span>
            <span aria-hidden="true" class="size-1 rounded-full bg-light/40" />
            <span>Solid 2 + Start mode</span>
          </p>
          <h1
            id="hero-title"
            class="lo-in mt-5 text-[50px] leading-[1.02] font-[550] tracking-[-0.05em] text-light/94 [animation-delay:150ms] md:text-[84px]"
          >
            Progress,
            <br />
            drawn in{' '}
            <span class="relative inline-block">
              CSS.
              <span
                aria-hidden="true"
                class="absolute inset-x-0 -bottom-0.5 h-1 rounded-xs bg-light/10"
              />
              <Progress
                controller={props.demo}
                aria-hidden="true"
                busyAttribute={false}
                class="absolute inset-x-0 top-auto -bottom-0.5 z-0 h-1 overflow-hidden rounded-xs"
                style={barStyle()}
              >
                <Bar class="rounded-xs" />
              </Progress>
            </span>
          </h1>
          <p class="lo-in mt-7 max-w-[560px] text-[20px] leading-[1.45] tracking-[-0.01em] text-light/70 [animation-delay:300ms]">
            A route progress bar for SolidJS. Its drift is one long CSS transition: no JavaScript
            steps it, and any stylesheet themes it.
          </p>
          <div class="lo-in mt-8 flex flex-wrap gap-3 [animation-delay:450ms]">
            <a
              href="/docs/quick-start"
              class="inline-flex h-12 items-center rounded-full bg-light px-6 text-[17px] font-medium tracking-[-0.01em] text-ink"
            >
              Get started
            </a>
            <button
              type="button"
              onClick={() => copy(installCommand())}
              aria-label={`Copy ${installCommand()}`}
              class="inline-flex h-12 max-w-full cursor-pointer items-center gap-3 rounded-full bg-light/9 pr-5 pl-[22px] font-mono text-[15px] text-light transition-colors hover:bg-light/16"
            >
              <BrandIcon path={BRANDS[manager()]!.path} class="text-light/70" />
              <span class="truncate">{installCommand()}</span>
              <Show when={copied()} fallback={<CopyIcon size={15} />}>
                <CheckIcon size={15} />
              </Show>
            </button>
          </div>
        </div>
        <aside
          aria-label="What JavaScript writes"
          class="lo-in hidden rounded-[20px] bg-light/4 p-5 font-mono text-[13px] ring-1 ring-light/8 ring-inset [animation-delay:550ms] lg:block"
        >
          <p class="mb-3.5 flex items-center justify-between font-sans text-[13px] font-medium text-light/70">
            What JS writes
            <span class="inline-flex items-center gap-[7px] text-light">
              <span
                aria-hidden="true"
                class="lo-pulse size-[7px] rounded-full bg-light shadow-[0_0_8px_oklch(1_0_0/0.8)]"
              />
              live
            </span>
          </p>
          <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2.5">
            <dt class="text-light/70">data-state</dt>
            <dd class="text-right">"{props.demo.state()}"</dd>
            <dt class="text-light/70">--sp-value</dt>
            <dd class="text-right">{decimal(props.demo.value())}</dd>
            <dt class="text-light/70">--sp-speed</dt>
            {/* 200 is the controller's default `speed` */}
            <dd class="text-right">{props.demo.options.speed ?? 200}ms</dd>
          </dl>
          <p class="mt-3.5 border-t border-light/8 pt-3.5 font-sans text-[13px] leading-normal text-light/70">
            Three values. The 10-second crawl toward 0.95 is CSS.
          </p>
        </aside>
      </div>

      <Simulator
        demo={props.demo}
        stage={() => stage}
        class="lo-in relative mt-[72px] -mb-[170px] h-[580px] w-full max-w-page [animation-delay:600ms]"
      />
    </section>
  )
}
