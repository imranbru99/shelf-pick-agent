import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Terms",
  "Rules for using a Shelf Pick install: one tag per spine, exact filing, and admin-only account deletion.",
);

export default function TermsPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Terms" title="Use the shelf as a shelf." lede="This install files titles. It does not lend physical books, collect fines, or promise a next read." />
      <div className="prose">
        <p>You may register a member card and pick tags that exist in the catalog. You may read the journal and write to the contact form. You may not use another person account. Staff may correct spines they are trusted to correct. Only an admin may delete users or rewrite role permissions.</p>
        <p>Titles stored here are text the clerk entered. The sample titles Millrace Letters, The Ferry Bell of Southbend, and Salt Pan Almanac were written for this product. Do not treat the catalog as a claim about a publisher edition.</p>
        <p>The shelfEnabled flag may pause filings. A skipped job is a successful skip, not a broken promise to invent titles. Plans on the pricing page are descriptions. They are not an offer that this site can charge.</p>
        <p>The software is provided on this install as configured. If a page fails, use the error note. There is no /500 route.</p>
      </div>
    </div>
  );
}
