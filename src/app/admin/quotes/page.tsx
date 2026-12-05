import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { saveQuote } from "@/server/content-actions";
import { requireAbility } from "@/server/session";

export default async function QuotesPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("content.write");
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHead eyebrow="Quotes" title="Lines on the public home page." lede="These are shelf notes from the sample cards, not a rating of a book." />
      <Flash query={query} />
      <div className="stack">
        {quotes.map((quote) => (
          <form action={saveQuote} className="sheet" key={quote.id}>
            <input type="hidden" name="id" value={quote.id} />
            <label className="field">Name<input name="name" defaultValue={quote.name} required /></label>
            <label className="field">Role<input name="role" defaultValue={quote.role} required /></label>
            <label className="field">Quote<textarea name="quote" defaultValue={quote.quote} required minLength={20} maxLength={400} /></label>
            <label className="check">
              <input type="checkbox" name="published" value="yes" defaultChecked={quote.published} />
              <span>Published</span>
            </label>
            <button className="btn" type="submit">Save quote</button>
          </form>
        ))}
      </div>
    </>
  );
}
