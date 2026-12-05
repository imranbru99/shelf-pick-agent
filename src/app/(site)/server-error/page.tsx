import Link from "next/link";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Server error",
  "Shelf Pick explains a failed page without a /500 route. Stored spines remain in the catalog.",
);

export default function ServerErrorPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="Server error"
        title="The page stopped. The catalog did not."
        lede="If a screen cannot render, Shelf Pick shows an error note with a way to try again. There is no /500 route."
      />
      <div className="prose">
        <p>Spines, picks, and filings already written stay in SQLite. A failed render does not roll the catalog back. Sign in again if the session cookie was cleared, then open the desk or the admin jobs page.</p>
        <p>The global error and the route error both offer a retry. This page is the plain-language explanation you can open when the app is responding again.</p>
      </div>
      <Link className="btn" href="/">Return home</Link>
    </div>
  );
}
