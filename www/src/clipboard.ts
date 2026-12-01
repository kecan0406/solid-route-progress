import { createSignal, onCleanup, type Accessor } from 'solid-js'

/** Copy `text`. Resolves `true` once the browser accepted it, `false` when clipboard access is unavailable or refused. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * A copy action for a button, and whether it just went through: `copied()` is `true` for a
 * moment after the browser accepts the text, long enough to show a check mark.
 */
export function createCopy(): [copied: Accessor<boolean>, copy: (text: string) => Promise<void>] {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  onCleanup(() => clearTimeout(timer))
  const copy = async (text: string) => {
    if (!(await copyText(text))) return
    setCopied(true)
    clearTimeout(timer)
    timer = setTimeout(() => setCopied(false), 1200)
  }
  return [copied, copy]
}
