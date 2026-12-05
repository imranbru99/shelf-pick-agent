import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHead } from "@/components/article";
import { FiledList } from "@/components/tables";
import { prisma } from "@/lib/db";
import { can, requireUser } from "@/server/session";

export default async function MemberShelfPage() {
  const user = await requireUser();
  if (!can(user, "shelves.read.own")) redirect("/forbidden");
  const filings = await prisma.shelfFiling.findMany({
    where: { userId: user.id },
    orderBy: [{ tag: "asc" }, { createdAt: "asc" }],
  });
  return (
    <>
      <PageHead
        eyebrow="Shelf"
        title="Titles filed for your picks."
        lede="Each block is one tag. The numbered lines are the exact matches, already sorted by title."
      />
      {filings.length === 0 ? <p>No filing yet. <Link href="/picks/new">Pick a tag</Link> while shelfEnabled is on.</p> : null}
      <div className="stack">
        {filings.map((filing) => (
          <section className="card stack" key={filing.id}>
            <p className="tag">{filing.tag}</p>
            <h2>{filing.titleCount === 1 ? "1 title" : `${filing.titleCount} titles`}</h2>
            <FiledList json={filing.titlesJson} />
          </section>
        ))}
      </div>
    </>
  );
}
