import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { can, requireUser } from "@/server/session";
import { redirect } from "next/navigation";

export default async function PicksPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const user = await requireUser();
  if (!can(user, "picks.read.own")) redirect("/forbidden");
  const picks = await prisma.pick.findMany({
    where: { userId: user.id },
    include: { filing: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <PageHead eyebrow="Picks" title="Tags you have asked for." lede="Each pick keeps its own filing. A new word does not rewrite an older one." />
      <Flash query={query} />
      <Link className="btn" href="/picks/new">New pick</Link>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Tag</th><th>When</th><th>Filed titles</th></tr>
          </thead>
          <tbody>
            {picks.map((pick) => (
              <tr key={pick.id}>
                <td><Link href={`/picks/${pick.id}`}>{pick.tag}</Link></td>
                <td>{formatWhen(pick.createdAt)}</td>
                <td>{pick.filing ? pick.filing.titleCount : "Waiting"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {picks.length === 0 ? <p>You have not picked a tag yet.</p> : null}
    </>
  );
}
