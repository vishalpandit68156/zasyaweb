'use client';

/**
 * The last boundary. Next renders this only when an error escapes every other
 * boundary — which, since the tree has no `error.tsx` anywhere, is every
 * uncaught client error on the site.
 *
 * WHY IT EXISTS. Without this file that case renders Next's own fallback: an
 * unstyled sans-serif "Application error: a client-side exception has occurred"
 * on white. That page is about to be served from the domain Google indexes, and
 * it is the one screen a visitor sees at the exact moment they have already lost
 * whatever they were doing. It should at least be ours, and it should offer a
 * way out.
 *
 * TWO CONSTRAINTS THIS FILE IS BUILT AROUND, both from Next's own docs
 * (`node_modules/next/dist/docs/01-app/.../error-handling.md`):
 *
 * 1. **It replaces the root layout**, so it must render its own `<html>` and
 *    `<body>`, and `layout.tsx`'s font variables and `.v3` body class are gone.
 *    Every style here is therefore inline and self-contained — a stylesheet
 *    import would be one more thing that can fail on the page whose whole job
 *    is to work when something already has.
 * 2. **It is a Client Component.** `reset()` re-renders the segment; it is
 *    worth offering because a transient render error often clears.
 *
 * The colors are `--ink` (#07221b) and `--acc` (#10d9a3) written literally,
 * for the same reason: the token layer lives in a stylesheet this page does not
 * load. If the palette changes, this file is a place to check — it is listed in
 * `doc/final-audit.md`.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#07221b',
          color: '#fff',
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          padding: '32px',
        }}
      >
        <main style={{ maxWidth: '520px' }}>
          <p
            style={{
              margin: '0 0 14px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '11.5px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#10d9a3',
            }}
          >
            Something broke
          </p>
          <h1
            style={{
              margin: '0 0 16px',
              fontSize: '34px',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              fontWeight: 700,
            }}
          >
            This page didn’t load.
          </h1>
          <p style={{ margin: '0 0 28px', fontSize: '16px', lineHeight: 1.6, color: 'rgba(255,255,255,0.72)' }}>
            The error is on our side, not yours. Try again — and if it keeps happening, tell us and
            we will fix it.
          </p>
          {/* The digest is the only handle on a production stack trace, which is
              stripped from the client bundle. Showing it means a person can
              quote it in an email and we can find the server log. */}
          {error.digest && (
            <p
              style={{
                margin: '0 0 28px',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: '11.5px',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              Reference: {error.digest}
            </p>
          )}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={reset}
              style={{
                font: 'inherit',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                border: 0,
                borderRadius: '2px',
                padding: '13px 22px',
                background: '#10d9a3',
                color: '#07221b',
              }}
            >
              Try again
            </button>
            {/* A plain <a>, deliberately. `next/link` navigates client-side,
                back into the React tree that has just crashed; a full document
                load is the only thing here guaranteed to work. The lint rule
                assumes a healthy app, which is the one state this file never
                runs in. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                borderRadius: '2px',
                padding: '13px 22px',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#fff',
              }}
            >
              Back to homepage
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
