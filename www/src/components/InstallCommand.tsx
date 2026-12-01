import { For, onSettled, Show } from 'solid-js'
import { BRANDS } from '~/brands'
import { createCopy } from '~/clipboard'
import { CheckIcon, CopyIcon } from '~/components/Icons'
import { INSTALL } from '~/docs'
import { installCommand, manager, pickManager, restoreManager } from '~/install'

/** The install command for each package manager, one click from the clipboard. */
export function InstallCommand(props: { class?: string }) {
  const [copied, copy] = createCopy()
  onSettled(restoreManager)

  return (
    <div
      class={`inline-flex max-w-full flex-col rounded-[10px] border border-border bg-card text-left font-mono text-[13px] ${props.class ?? ''}`}
    >
      <div role="group" aria-label="Package manager" class="flex border-b border-border px-1.5">
        <For each={INSTALL}>
          {(install) => (
            <button
              type="button"
              aria-pressed={manager() === install.manager ? 'true' : 'false'}
              onClick={() => pickManager(install.manager)}
              class={[
                '-mb-px flex items-center gap-1 border-b-2 px-1.5 py-1.5 text-[11.5px] sm:px-2',
                {
                  'border-primary text-foreground': manager() === install.manager,
                  'border-transparent text-muted-foreground hover:text-foreground':
                    manager() !== install.manager,
                },
              ]}
            >
              <svg
                viewBox="0 0 24 24"
                width="11"
                height="11"
                aria-hidden="true"
                fill={
                  manager() === install.manager ? BRANDS[install.manager]!.color : 'currentColor'
                }
              >
                <path d={BRANDS[install.manager]!.path} />
              </svg>
              {install.manager}
            </button>
          )}
        </For>
      </div>
      <div class="flex items-center gap-2.5 px-3.5 py-2.5">
        <span class="text-muted-foreground select-none">$</span>
        {/* from sm up as wide as the longest command, so switching managers does not resize the
            box; narrower screens scroll the command instead of widening the page */}
        <span class="min-w-0 overflow-x-auto whitespace-nowrap sm:min-w-[34ch]">
          {installCommand()}
        </span>
        <button
          type="button"
          onClick={() => copy(installCommand())}
          aria-label={`Copy ${installCommand()}`}
          class={[
            'ml-auto',
            {
              'text-foreground': copied(),
              'text-muted-foreground hover:text-foreground': !copied(),
            },
          ]}
        >
          <Show when={copied()} fallback={<CopyIcon size={13} />}>
            <CheckIcon size={13} />
          </Show>
        </button>
      </div>
    </div>
  )
}
