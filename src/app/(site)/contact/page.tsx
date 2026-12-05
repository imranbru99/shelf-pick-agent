import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import type { Query } from "@/lib/types";
import { saveMessage } from "@/server/content-actions";
import { publicBrand } from "@/lib/settings";

export const metadata = pageMeta(
  "Contact",
  "Write the Shelf Pick desk. The message is stored on this install. It is not emailed.",
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  let email = "desk@shelfpick.test";
  try {
    email = (await publicBrand()).supportEmail;
  } catch {
    email = "desk@shelfpick.test";
  }
  return (
    <div className="stack">
      <PageHead
        eyebrow="Contact"
        title="Write the desk."
        lede="Messages stay in this database. Shelf Pick does not open a mail program and does not start a chat."
      />
      <Flash query={query} />
      <div className="grid-2">
        <form action={saveMessage} className="sheet">
          <label className="field">Name<input name="name" required minLength={2} maxLength={80} /></label>
          <label className="field">Email<input name="email" type="email" required /></label>
          <label className="field">Subject<input name="subject" required minLength={3} maxLength={120} /></label>
          <label className="field">Message<textarea name="message" required minLength={10} maxLength={4000} /></label>
          <button className="btn" type="submit">Save message</button>
        </form>
        <aside className="card stack">
          <h2>Desk</h2>
          <p>Support address on this install: {email}</p>
          <p>Maintainer: Imran Ahmed</p>
          <p>Email: me@imrandev.bd</p>
          <p>GitHub: https://github.com/imranbru99</p>
        </aside>
      </div>
    </div>
  );
}
