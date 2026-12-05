import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "The spine",
  "Each Shelf Pick spine is a title, an author, and one tag word. The tag is a filing label, not a summary.",
);

export default function SpinePage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="The spine"
        title="Title, author, one word."
        lede="A spine is the catalog row. It is not a review, a blurb, or a stack of subjects."
      />
      <div className="prose">
        <p>The title may be a short pamphlet name such as Millrace Letters. The author is stored beside it, Hester Quill on that sample row. The tag on that row is rivers. The Ferry Bell of Southbend by Jonas Hale uses the same tag. Salt Pan Almanac by Mira Cobb uses deserts.</p>
        <h2>Why one word</h2>
        <p>A single word keeps the match test obvious. Either the stored tag equals the picked tag, or it does not. A phrase would need rules about word order, and Shelf Pick refuses those rules. If a volume needs two labels, store two spines or choose the label the room actually uses.</p>
        <h2>Who may write it</h2>
        <p>Admin and staff with the store-spines permission can add and correct rows. Members can read the catalog from the desk. Removing a spine does not remove a user. Staff still cannot delete accounts.</p>
        <p>After a correction, picks that used the touched tag are queued. SHELF rewrites their lists the next time due jobs run.</p>
      </div>
    </div>
  );
}
