/** The repository, from `package.json`'s `repository.url` (see `vite.config.ts`). */
export const REPO = __SP_REPO__

/** The path the site is served under, `/v1`: `base` in `vite.config.ts`, without its slash. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** A site path as the browser asks for it, `/docs` → `/v1/docs`, for URLs the router does not resolve. */
export const served = (path: string) => `${BASE}${path}`

/** A requested path as a site path, `/v1/docs` → `/docs`. */
export const sitePath = (pathname: string) =>
  pathname.startsWith(`${BASE}/`) || pathname === BASE
    ? pathname.slice(BASE.length) || '/'
    : pathname
