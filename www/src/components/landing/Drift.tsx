import { barStyle } from '~/playground'

/**
 * The default `--sp-trickle-easing` from src/style.css, as its stops: the share of the duration
 * gone, and the share of the way covered by then. `linear()` joins them with straight lines, so
 * these points are the curve.
 */
const EASING: [time: number, way: number][] = [
  [0, 0],
  [0.05, 0.25],
  [0.1, 0.4],
  [0.18, 0.55],
  [0.3, 0.7],
  [0.45, 0.8],
  [0.6, 0.88],
  [0.75, 0.94],
  [0.9, 0.98],
  [1, 1],
]
/** The bar shows at `--sp-start` and drifts toward `trickleTo`: the defaults of both. */
const START = 0.08
const TRICKLE_TO = 0.95

/** The plot: `SECONDS` across `WIDTH`, the bar's value from 0 to 1 up `HEIGHT`. */
const WIDTH = 1040
const HEIGHT = 320
const SECONDS = 20

/** The easing as CSS writes it: `linear(0, 0.25 5%, …, 1)`. */
const LINEAR = `linear(${EASING.map(([time, way]) =>
  time === 0 || time === 1 ? way : `${way} ${Math.round(time * 100)}%`,
).join(', ')})`

const x = (seconds: number) => (seconds / SECONDS) * WIDTH
const y = (value: number) => HEIGHT * (1 - value)
const round = (n: number) => Math.round(n * 10) / 10

/** Where the bar is over a drift of `duration` seconds, as polyline points; it then waits at `trickleTo`. */
function drift(duration: number): string {
  const points = EASING.map(([time, way]) => [
    x(time * duration),
    y(START + (TRICKLE_TO - START) * way),
  ])
  if (duration < SECONDS) points.push([WIDTH, y(TRICKLE_TO)])
  return points.map(([px, py]) => `${round(px!)},${round(py!)}`).join(' ')
}

const LABEL = 'text-[13px] fill-light/70'

/** The default drift, drawn from the easing itself, next to a shorter and a longer one. */
export function Drift() {
  return (
    <section
      aria-labelledby="drift-title"
      class="flex flex-col items-center rounded-3xl bg-panel px-5 pt-[120px] pb-[72px] ring-1 ring-light/6 ring-inset md:rounded-[32px] md:px-12"
    >
      <div class="w-full max-w-[986px]">
        <h2
          id="drift-title"
          class="text-[40px] leading-[1.05] font-[550] tracking-[-0.05em] text-light/94 md:text-[72px]"
        >
          One transition,
          <br />
          the whole drift.
        </h2>
        <p class="mt-5 max-w-[600px] text-[20px] leading-[1.45] tracking-[-0.01em] text-light/70">
          Fast out of the gate, then a long crawl toward 0.95 that never quite arrives.
          --sp-trickle-duration retimes it.
        </p>
        <figure
          class="mt-14 rounded-3xl bg-light/3 px-7 pt-7 pb-5 ring-1 ring-light/7 ring-inset"
          style={barStyle()}
        >
          <svg
            width="100%"
            viewBox="0 0 1110 382"
            role="img"
            aria-label="The bar's value over twenty seconds for trickle durations of 4, 10 and 20 seconds. Each rises fast, then crawls toward 0.95."
          >
            <g transform="translate(56 24)">
              <line
                x1="0"
                y1="0"
                x2={WIDTH}
                y2="0"
                stroke-dasharray="4 6"
                class="stroke-light/10"
              />
              <line
                x1="0"
                y1={HEIGHT / 2}
                x2={WIDTH}
                y2={HEIGHT / 2}
                stroke-dasharray="4 6"
                class="stroke-light/10"
              />
              <line x1="0" y1={HEIGHT} x2={WIDTH} y2={HEIGHT} class="stroke-light/20" />
              <text x="-12" y="4" text-anchor="end" class={LABEL}>
                1
              </text>
              <text x="-12" y={HEIGHT / 2 + 4} text-anchor="end" class={LABEL}>
                .5
              </text>
              <text x="-12" y={HEIGHT + 4} text-anchor="end" class={LABEL}>
                0
              </text>
              <text x="0" y={HEIGHT + 30} text-anchor="middle" class={LABEL}>
                0s
              </text>
              <text x={x(10)} y={HEIGHT + 30} text-anchor="middle" class={LABEL}>
                10s
              </text>
              <text x={WIDTH} y={HEIGHT + 30} text-anchor="end" class={LABEL}>
                20s
              </text>
              <polyline
                points={drift(20)}
                stroke-width="2"
                stroke-dasharray="2 5"
                stroke-linecap="round"
                class="fill-none stroke-light/45"
              />
              <polyline points={drift(4)} stroke-width="2" class="fill-none stroke-light/45" />
              <polyline
                points={drift(10)}
                stroke-width="8"
                stroke-linejoin="round"
                style={{
                  fill: 'none',
                  stroke: 'color-mix(in oklch, var(--sp-color) 12%, transparent)',
                }}
              />
              <polyline
                points={drift(10)}
                stroke-width="3"
                stroke-linejoin="round"
                style={{ fill: 'none', stroke: 'var(--sp-color)' }}
              />
              <text x={x(4) + 8} y="40" class={LABEL}>
                4s
              </text>
              <text x={x(10) + 8} y="40" class="fill-light text-[13px] font-semibold">
                10s · default
              </text>
              <text x={WIDTH - 8} y="40" text-anchor="end" class={LABEL}>
                20s
              </text>
            </g>
          </svg>
          <figcaption class="mt-[18.5px] font-mono text-[12.5px] leading-[1.6] text-light/70">
            value = {START} + {Number((TRICKLE_TO - START).toFixed(2))} × {LINEAR}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
