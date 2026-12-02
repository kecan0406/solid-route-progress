import { createSignal, For, onCleanup, onSettled, untrack } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { Bar, Progress, type ProgressController, type Release } from 'solid-route-progress'
import { barStyle } from '~/playground'

type Route = '/' | '/new' | '/album/117' | '/checkout'

/** A thumbnail: every block in the demo is the same quiet surface. */
const Block = (props: { class: string }) => <div class={`rounded-lg bg-light/8 ${props.class}`} />

const Head = (props: { title: string; sub: string }) => (
  <>
    <h2 class="text-[26px] font-[550] tracking-[-0.03em]">{props.title}</h2>
    <p class="mt-1.5 text-[13.5px] text-light/70">{props.sub}</p>
  </>
)

const ListView = (props: { title: string; sub: string; rows: [string, string, string][] }) => (
  <div class="p-8">
    <Head title={props.title} sub={props.sub} />
    <div class="mt-4 flex flex-col">
      <For each={props.rows}>
        {([title, artist, price]) => (
          <div class="flex items-center gap-3 border-b border-light/7 py-2.5 text-[13px] last:border-b-0">
            <Block class="size-9 flex-none" />
            <div class="min-w-0 flex-1">
              <b class="font-medium">{title}</b>
              <span class="block text-[11.5px] text-light/70">{artist}</span>
            </div>
            <span class="font-mono text-xs">{price}</span>
          </div>
        )}
      </For>
    </div>
  </div>
)

/** The sleeve of a detail page: a record, its grooves and its label. */
const Record = () => (
  <div
    aria-hidden="true"
    class="grid size-44 flex-none place-items-center rounded-[14px] bg-[oklch(0.24_0_0)]"
  >
    <div class="grid size-[150px] place-items-center rounded-full bg-[repeating-radial-gradient(circle,oklch(0.13_0_0)_0_2px,oklch(0.18_0_0)_2px_4px)]">
      <div class="size-[52px] rounded-full bg-[radial-gradient(circle,oklch(0.13_0_0)_0_4px,oklch(0.92_0_0)_5px)]" />
    </div>
  </div>
)

const DetailView = (props: { title: string; sub: string; body: string; action: string }) => (
  <div class="flex flex-wrap gap-7 p-8">
    <Record />
    <div class="min-w-0 flex-[1_1_320px]">
      <Head title={props.title} sub={props.sub} />
      <p class="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-light/85">{props.body}</p>
      <button
        type="button"
        class="mt-5 inline-flex h-[42px] items-center rounded-full bg-light px-5 text-[14.5px] font-medium text-ink"
      >
        {props.action}
      </button>
    </div>
  </div>
)

/** Four routes, two views: the latency is what differs, so the chrome around it stays the same. */
const ROUTES: { path: Route; label: string; lat: number; view: () => JSX.Element }[] = [
  {
    path: '/',
    label: 'Home',
    lat: 300,
    view: () => (
      <ListView
        title="Fresh pressings, weekly."
        sub="Hand-picked vinyl from labels that still master for the groove."
        rows={[
          ['Longest Transition', 'The Easings · LP', '$28'],
          ['Zero Timers', 'Idle State · EP', '$18'],
          ['Trickle Down', '95 Percent · LP', '$24'],
        ]}
      />
    ),
  },
  {
    path: '/new',
    label: 'New arrivals',
    lat: 900,
    view: () => (
      <ListView
        title="New arrivals"
        sub="Four records landed this morning."
        rows={[
          ['Fade In / Fade Out', 'Visibility Hidden', '$24'],
          ['Cubic Bézier Blues', 'The Curves', '$21'],
          ['Repaint', 'Compositor Only', '$26'],
          ['Route Change', 'Soft Navigations', '$19'],
        ]}
      />
    ),
  },
  {
    path: '/album/117',
    label: 'LP·117',
    lat: 1500,
    view: () => (
      <DetailView
        title="LP·117: Cubic Bézier Blues"
        sub={'The Curves · 2026 · 12" 180g · gatefold sleeve'}
        body="Eight tracks that start fast out of the gate, then settle into a long, patient crawl. Never quite arrives, on purpose."
        action="Add to crate · $21"
      />
    ),
  },
  {
    path: '/checkout',
    label: 'Checkout',
    lat: 2600,
    view: () => (
      <DetailView
        title="Checkout"
        sub="This route's API is slow on purpose, so watch the crawl."
        body="Ada Groove · 95 Trickle Ave, Almost There. Ships Tuesday, arrives whenever the transition says so."
        action="Pay $21"
      />
    ),
  },
]
const byPath = (path: Route) => ROUTES.find((route) => route.path === path)!

/**
 * The routes the demo visits by itself, in turn, until the visitor picks one: the two slow ones,
 * so the bar is up long enough to see the crawl.
 */
const AUTOPLAY: Route[] = ['/album/117', '/checkout']
/** Milliseconds between one landing and the next. The first visit starts as soon as the stage shows. */
const BETWEEN_VISITS = 2000
/** How often a waiting visit checks again whether the stage is back on screen. */
const RECHECK = 250

/**
 * A small app in a browser window. Its routes resolve after a fake latency, and every load holds
 * the demo's controller, so the window's bar, the bar across the top of the screen and the hero's
 * light show it. It plays by itself while `stage` (else the window) is on screen; the first route
 * the visitor picks hands it over for good.
 */
export function Simulator(props: {
  demo: ProgressController
  /** What has to be on screen for the demo to play: the hero, whose bars it drives. */
  stage?: () => HTMLElement | undefined
  class?: string
}) {
  const [committed, setCommitted] = createSignal<Route>('/checkout')
  const [target, setTarget] = createSignal<Route>('/checkout')
  const stage = untrack(() => props.stage)
  let root: HTMLElement | undefined
  let navTimer: ReturnType<typeof setTimeout> | undefined
  /** Lets go of the load in flight. */
  let release: Release | undefined

  let playing = true
  let playTimer: ReturnType<typeof setTimeout> | undefined
  let played = 0
  let onScreen = false
  let observer: IntersectionObserver | undefined

  const navigate = (route: Route) => {
    clearTimeout(navTimer)
    setTarget(route)
    // hold the new load before letting go of the one it replaces, so the bar keeps going
    const previous = release
    release = props.demo.start()
    previous?.()
    navTimer = setTimeout(() => {
      setCommitted(route)
      release?.()
      release = undefined
      if (playing) play(BETWEEN_VISITS)
    }, byPath(route).lat)
  }

  /** Visit the next route after `ms`, or wait for the stage to be on screen again. */
  const play = (ms: number) => {
    clearTimeout(playTimer)
    playTimer = setTimeout(() => {
      if (!onScreen || document.hidden) return play(Math.max(ms, RECHECK))
      const route = AUTOPLAY[played++ % AUTOPLAY.length]!
      if (route === target()) return play(ms)
      navigate(route)
    }, ms)
  }

  const pick = (route: Route) => {
    playing = false
    clearTimeout(playTimer)
    if (target() !== route) navigate(route)
  }

  onSettled(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    observer = new IntersectionObserver((entries) => {
      onScreen = entries.at(-1)!.isIntersecting
      // the first visit starts the moment the stage shows: on arrival, for a hero in view
      if (onScreen && playing && played === 0) play(0)
    })
    observer.observe(stage?.() ?? root!)
  })
  onCleanup(() => {
    observer?.disconnect()
    clearTimeout(playTimer)
    clearTimeout(navTimer)
    release?.('cancel')
  })

  return (
    <section
      ref={(element) => (root = element)}
      aria-label="Navigation demo"
      class={`flex flex-col overflow-hidden rounded-t-[20px] bg-frame shadow-[0_0_0_1px_oklch(1_0_0/0.08),0_-20px_80px_-30px_oklch(1_0_0/0.12)] ${props.class ?? ''}`}
    >
      <div class="flex h-[47px] flex-none items-center gap-3.5 border-b border-light/7 px-[18px]">
        <span aria-hidden="true" class="flex gap-[7px]">
          <span class="size-2.5 rounded-full bg-light/14" />
          <span class="size-2.5 rounded-full bg-light/14" />
          <span class="size-2.5 rounded-full bg-light/14" />
        </span>
        <span class="mx-auto flex h-7 w-[360px] max-w-[50%] items-center justify-center rounded-lg bg-light/5 px-2.5 text-[13px] text-light/70">
          <span class="truncate">trickle.records{target()}</span>
        </span>
      </div>
      <div class="relative flex min-h-0 flex-1 flex-col">
        <Progress
          controller={props.demo}
          label="Simulated page loading"
          busyAttribute={false}
          class="absolute z-[3] h-0.5"
          style={barStyle()}
        >
          <Bar class="lo-glow" />
        </Progress>
        <nav
          aria-label="Demo routes"
          class="flex flex-none gap-0.5 overflow-x-auto border-b border-light/7 px-3 py-2.5 text-[13px] font-medium [scrollbar-width:none]"
        >
          <For each={ROUTES}>
            {(route) => (
              <button
                type="button"
                onClick={() => pick(route.path)}
                aria-current={committed() === route.path ? 'page' : undefined}
                class="flex-none cursor-pointer rounded-[10px] px-3 py-2 text-light/70 transition-colors hover:bg-light/5 hover:text-light aria-[current]:bg-light/8 aria-[current]:text-light"
              >
                {route.label} <span class="font-mono text-[10.5px]">{route.lat / 1000}s</span>
              </button>
            )}
          </For>
        </nav>
        <div class="min-h-0 flex-1 overflow-hidden">{byPath(committed()).view()}</div>
      </div>
    </section>
  )
}
