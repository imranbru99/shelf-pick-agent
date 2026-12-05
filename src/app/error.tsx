"use client";

export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="site-wrap stack" style={{ paddingTop: "3rem" }}>
      <p className="eyebrow">Shelf paused</p>
      <h1>Shelf Pick could not finish this page.</h1>
      <p className="lede">Stored spines stay in the catalog. There is no /500 route. You can try again, or open the server-error note.</p>
      {error.digest ? <p className="small muted">Reference {error.digest}</p> : null}
      <div className="actions">
        <button className="btn" type="button" onClick={() => reset()}>Try again</button>
        <a className="btn-ghost" href="/server-error">Server-error note</a>
      </div>
    </main>
  );
}
