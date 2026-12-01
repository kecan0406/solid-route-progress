import { createSignal } from 'solid-js'
import { INSTALL } from '~/docs'

const KEY = 'sp-pm'

// One choice for the whole site: the landing and the Installation page show the same manager.
const [manager, setManager] = createSignal(INSTALL[0]!.manager)

/** The package manager the visitor picked. */
export { manager }

/** The install command for the picked manager. */
export const installCommand = () =>
  INSTALL.find((install) => install.manager === manager())!.command

/** Pick a manager and remember it for the next visit. */
export function pickManager(next: string) {
  setManager(next)
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* private mode */
  }
}

/** Bring back the last visit's pick. Call it from `onSettled`: storage only exists in the browser. */
export function restoreManager() {
  try {
    const saved = localStorage.getItem(KEY)
    if (INSTALL.some((install) => install.manager === saved)) setManager(saved!)
  } catch {
    /* private mode */
  }
}
