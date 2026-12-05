import { PageHead } from "@/components/article";
import { WorkedExample } from "@/components/example";
import { pageMeta } from "@/lib/seo";
import { DESERT_SPINE, RIVER_ORDER } from "@/lib/sample";

export const metadata = pageMeta(
  "The shelf",
  "SHELF files titles with the exact tag, in title order. A rivers pick returns Millrace Letters and The Ferry Bell of Southbend, not Salt Pan Almanac.",
);

export default function ShelfPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="The shelf"
        title="Exact tag. Then title order."
        lede="The rivers pick returns both river titles. It does not return the desert title. The order is the dictionary order of the titles."
      />
      <WorkedExample />
      <div className="prose">
        <p>Filed order for rivers:</p>
        <ol>
          <li>{RIVER_ORDER[0]}</li>
          <li>{RIVER_ORDER[1]}</li>
        </ol>
        <p>{DESERT_SPINE.title} by {DESERT_SPINE.author} is tagged {DESERT_SPINE.tag}. It is a real spine. It is absent from the rivers list because the tags differ. A deserts pick files that one title and leaves the river titles off.</p>
        <h2>The flag</h2>
        <p>shelfEnabled is a setting, not a score. On means SHELF may write filings. Off means a due job completes with a skip sentence and the previous titles stay as they were. The admin settings page and the job result both say which state ran.</p>
        <h2>No second list</h2>
        <p>There is no block under the filing that offers another tag. If you want deserts, pick deserts. The software will not infer it.</p>
      </div>
    </div>
  );
}
