import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Disclaimer",
  "Shelf Pick is a catalog desk for exact tags. It is not a public-library system, a bookseller, or a recommendation service.",
);

export default function DisclaimerPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Disclaimer" title="A filing list is not advice." lede="The titles SHELF returns are the ones whose tag matches. That match is not a judgment about quality, age, or what you should read next." />
      <div className="prose">
        <p>Shelf Pick is not an integrated library system. It does not place holds, track barcodes, or calculate fines. It is not a shop. The pricing page has no checkout.</p>
        <p>The sample volumes are original titles written for this install in a plain, older pamphlet voice. They are not a reproduction of a public-domain bibliography. If a name collides with a work the clerk did not mean, correct the spine in admin.</p>
        <p>Staff authority is limited on purpose. A staff session cannot delete users or edit roles, even by posting the form fields directly. That limit is a product rule, not a suggestion in the interface only.</p>
      </div>
    </div>
  );
}
