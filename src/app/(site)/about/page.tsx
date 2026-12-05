import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About",
  "Shelf Pick is a small catalog desk. Clerks store one tag per spine. Members pick that tag and receive the titles in order.",
);

export default function AboutPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="About"
        title="A shelf that files, and then stops."
        lede="Shelf Pick is for a room that already knows its labels. The software remembers the label and the title order. It does not invent a next book."
      />
      <div className="prose">
        <p>The palette is the rail itself: rust, navy, and moss spines against paper. A dark shelf and a light paper setting share the same labels. The toggle sits in the header on every public page, the desk, and the admin.</p>
        <p>An admin or a staff clerk stores each volume as three facts. The title is the name of the work. The author is the person named with it. The tag is one word. On the sample install, rivers holds Millrace Letters and The Ferry Bell of Southbend. Deserts holds Salt Pan Almanac.</p>
        <p>A member does not browse by mood and does not receive a ranked suggestion. The member picks a tag. SHELF reads the catalog for that exact word and writes the titles in dictionary order. If the word is absent, the filing is empty.</p>
        <h2>Who holds the keys</h2>
        <p>Registration opens a USER card. Staff can maintain the catalog, the journal, and the job queue. Only an admin can change roles or delete a user, and the server actions refuse a staff request even if the form is posted directly.</p>
        <p>There is no checkout, no file upload, no outbound email, and no live model. Messages from the contact form stay in the SQLite file on this install.</p>
      </div>
    </div>
  );
}
