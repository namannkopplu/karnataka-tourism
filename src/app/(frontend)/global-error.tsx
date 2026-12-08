'use client'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="container empty-state page-content">
          <p className="eyebrow">A SMALL DETOUR</p>
          <h1>Something interrupted the journey.</h1>
          <p>Please try this page again. Your browser-saved places remain available.</p>
          <button className="button button-green" onClick={reset}>Try again</button>
        </main>
      </body>
    </html>
  )
}
