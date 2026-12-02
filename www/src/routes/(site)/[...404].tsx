import { Meta, Title } from '@solidjs/meta'
import { httpStatus } from '@solidjs/web'

export default function NotFound() {
  httpStatus(404)

  return (
    <>
      <Title>Not found · solid-route-progress</Title>
      <Meta name="robots" content="noindex" />
      <main class="py-16 text-center">
        <p class="mb-3 font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          404
        </p>
        <h1 class="mb-6 text-title">This page does not exist.</h1>
        <p class="flex justify-center gap-4 text-[14px]">
          <a href="/" class="underline underline-offset-4">
            Home
          </a>
          <a href="/docs" class="underline underline-offset-4">
            Docs
          </a>
        </p>
      </main>
    </>
  )
}
