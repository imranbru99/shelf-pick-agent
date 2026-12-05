import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="site-wrap stack" style={{ paddingTop: "3rem" }}>
      <p className="eyebrow">Missing shelf</p>
      <h1>That page is not on this install.</h1>
      <p className="lede">The catalog, the picks, and the journal are still here. This address does not match one of them.</p>
      <div className="actions">
        <Link className="btn" href="/">Back to Shelf Pick</Link>
        <Link className="btn-ghost" href="/blog">Read the journal</Link>
      </div>
    </main>
  );
}
