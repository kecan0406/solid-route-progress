import { For, onSettled, Show } from 'solid-js'
import { createCopy } from '~/clipboard'
import { BRANDS } from '~/brands'
import { BrandIcon, CheckIcon } from '~/components/Icons'
import { INSTALL } from '~/docs'
import { installCommand, manager, pickManager, restoreManager } from '~/install'
import { SHOWCASE } from '~/showcase'

/** The install command, large and one click from the clipboard, then the sites already running it. */
export function Install() {
  const [copied, copy] = createCopy()
  onSettled(restoreManager)

  return (
    <section
      aria-labelledby="install-title"
      class="flex flex-col items-center rounded-3xl bg-paper lo-paper px-5 py-24 text-center text-ink md:rounded-[32px] md:px-12"
    >
      <h2 id="install-title" class="text-[24px] font-[450] tracking-[-0.03em] text-ink/70">
        Add it in one line
      </h2>
      <button
        type="button"
        onClick={() => copy(installCommand())}
        aria-label={`Copy ${installCommand()}`}
        class="relative mt-[18px] max-w-full cursor-pointer font-mono text-[26px] leading-[1.2] font-medium tracking-[-0.04em] [overflow-wrap:anywhere] transition-opacity hover:opacity-75 md:text-[44px]"
      >
        {installCommand()}
        <Show when={copied()}>
          <span class="absolute top-1/2 left-full ml-3 -translate-y-1/2 text-ink/70">
            <CheckIcon size={22} />
          </span>
        </Show>
      </button>
      <div
        role="group"
        aria-label="Package manager"
        class="mt-6 flex flex-wrap justify-center gap-1 text-[14px]"
      >
        <For each={INSTALL}>
          {(install) => (
            <button
              type="button"
              aria-pressed={manager() === install.manager ? 'true' : 'false'}
              onClick={() => pickManager(install.manager)}
              class="flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-ink/70 transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:font-medium aria-pressed:text-paper"
            >
              <BrandIcon path={BRANDS[install.manager]!.path} size={13} />
              {install.manager}
            </button>
          )}
        </For>
      </div>
      <div class="mt-24 grid w-full max-w-page grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 text-left">
        <Show when={SHOWCASE[0]}>
          {(entry) => (
            <a
              href={entry().url}
              target="_blank"
              rel="noopener noreferrer"
              class="flex flex-col gap-6 rounded-3xl bg-[oklch(1_0_0)] p-7 ring-1 ring-ink/8 transition-shadow hover:ring-ink/20"
            >
              <span class="flex items-center justify-between gap-3">
                <span class="text-[13px] font-medium text-ink/70">In production</span>
                <span aria-hidden="true" class="text-[18px]">
                  ↗
                </span>
              </span>
              <span class="flex flex-col gap-1.5">
                <span class="text-[26px] font-[550] tracking-[-0.03em]">{entry().name}</span>
                <span class="text-[16px] leading-[1.5] text-ink/70">{entry().description}</span>
              </span>
            </a>
          )}
        </Show>
        <a
          href="/showcase#add"
          class="flex flex-col gap-6 rounded-3xl border-[1.5px] border-dashed border-ink/20 p-7 transition-colors hover:border-ink/40"
        >
          <span class="text-[13px] font-medium text-ink/70">Your site</span>
          <span class="flex flex-col gap-1.5">
            <span class="text-[26px] font-[550] tracking-[-0.03em]">Add it here →</span>
            <span class="text-[16px] leading-[1.5] text-ink/70">
              Add a file, and GitHub opens the pull request for you.
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
