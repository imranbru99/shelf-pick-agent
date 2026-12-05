import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "FAQ",
  "Answers about exact tags, title order, the shelfEnabled flag, roles, and what Shelf Pick refuses to recommend.",
);

const faqs = [
  ["Does a rivers pick include the desert title?", "No. Salt Pan Almanac is tagged deserts. The rivers filing lists Millrace Letters and The Ferry Bell of Southbend only."],
  ["What order are the titles in?", "Dictionary order of the title. Millrace Letters comes before The Ferry Bell of Southbend. The author is shown beside the title and does not set the order unless the titles tie."],
  ["Can one spine have two tags?", "No. The form stores one word. A second label is a second spine, or a different word chosen on purpose."],
  ["What if the tag has no spines?", "SHELF files an empty list. It does not substitute a different tag."],
  ["What does shelfEnabled do?", "When it is off, due SHELF jobs skip and leave existing filings unchanged. Spines and picks remain readable."],
  ["Can staff delete a user?", "No. The delete action checks the role and refuses STAFF. The same is true for editing role permissions."],
  ["Is there a recommendation model?", "No. There is no score, no similar-title list, and no live model call."],
  ["Where do contact messages go?", "They are saved in the local database. Shelf Pick does not send email."],
];

export default function FaqPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="FAQ" title="Short answers from the desk." lede="These are the rules the screens follow." />
      <div className="stack">
        {faqs.map(([question, answer]) => (
          <article className="card" key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
