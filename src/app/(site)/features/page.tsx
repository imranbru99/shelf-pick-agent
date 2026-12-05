import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Features",
  "Catalog spines, member picks, SHELF filings, CSV export, a journal, roles, and a dark or light shelf.",
);

const features = [
  ["Catalog", "Store a title, an author, and one tag word. Members can read the rows. Staff can correct them."],
  ["Picks", "A member saves a tag. Each pick is its own request and keeps its own filing."],
  ["SHELF", "The job files exact tag matches in title order. npm run jobs and Run due jobs share one processor."],
  ["shelfEnabled", "Turn filing off without deleting spines or picks. Existing lists stay until a later run."],
  ["CSV", "Download the catalog, your filings, or, with permission, every filing. Columns include tag, position, title, and author."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete users. Server actions enforce that."],
  ["Journal", "Public posts explain the tag rule, title order, the desert exclusion, and account closure."],
  ["Theme", "Light paper and a dark shelf. The choice is stored in this browser."],
];

export default function FeaturesPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="Features"
        title="What this install actually does."
        lede="Every item below is a screen or a job in Shelf Pick. None of them is a recommendation model."
      />
      <div className="grid-2">
        {features.map(([title, body]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
