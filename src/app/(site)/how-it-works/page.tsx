import Link from "next/link";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "How it works",
  "Store a spine, pick a tag, and let SHELF file the exact matches in title order. shelfEnabled can pause new filings.",
);

export default function HowPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="How it works"
        title="Three moves, then a numbered list."
        lede="The catalog is shared. The pick belongs to the member. The filing is the titles whose tag equals that pick, sorted by title."
      />
      <div className="grid-3">
        <article className="card">
          <h3>Store</h3>
          <p>From the admin spines desk, enter a title, an author, and one tag word. The tag is lowercased. Rivers and rivers are the same label. A space is not allowed.</p>
        </article>
        <article className="card">
          <h3>Pick</h3>
          <p>The member opens a new pick and types the word. Known tags are offered as a list so the spelling can match the catalog. The member can still type a word that has no spines.</p>
        </article>
        <article className="card">
          <h3>File</h3>
          <p>While shelfEnabled is on, SHELF writes the matching titles in title order and can leave a notice. While the flag is off, the pick is kept and the filed list is left unchanged.</p>
        </article>
      </div>
      <div className="prose">
        <p>npm run jobs and the admin button Run due jobs call the same processor. A pending SHELF job carries the pick id. The handler loads spines where the tag is equal, sorts them, and upserts the filing.</p>
        <p>Editing a spine queues SHELF again for picks that used the old tag or the new tag. Until that job runs, an older filing stays as it was written.</p>
        <p><Link href="/the-shelf">See the rivers pick beside the desert title.</Link></p>
      </div>
    </div>
  );
}
