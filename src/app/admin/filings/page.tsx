import { PageHead } from "@/components/article";
import { FiledList } from "@/components/tables";
import { prisma } from "@/lib/db";
import { requireAbility } from "@/server/session";

export default async function FilingsPage() {
  await requireAbility("shelves.read.all");
  const filings = await prisma.shelfFiling.findMany({
    include: { user: true },
    orderBy: [{ tag: "asc" }, { createdAt: "asc" }],
  });
  return (
    <>
      <PageHead eyebrow="Filings" title="Lists SHELF has written." lede="Each list is one pick. Titles stay in the order the job saved." />
      <p><a className="btn" href="/api/filings/export?scope=all">Download every filing</a></p>
      <div className="stack">
        {filings.map((filing) => (
          <section className="card stack" key={filing.id}>
            <p className="small muted">{filing.user.email}</p>
            <h2><span className="tag">{filing.tag}</span></h2>
            <FiledList json={filing.titlesJson} />
          </section>
        ))}
      </div>
    </>
  );
}
