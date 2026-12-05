import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requireAbility } from "@/server/session";

export default async function AdminPicksPage() {
  await requireAbility("picks.read.all");
  const picks = await prisma.pick.findMany({
    include: { user: true, filing: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <PageHead eyebrow="Picks" title="Every tag a member asked for." lede="Open a pick to see the filed titles. Queue SHELF from the jobs desk when the catalog changes." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Tag</th><th>Member</th><th>When</th><th>Titles</th></tr>
          </thead>
          <tbody>
            {picks.map((pick) => (
              <tr key={pick.id}>
                <td><Link href={`/picks/${pick.id}`}>{pick.tag}</Link></td>
                <td>{pick.user.email}</td>
                <td>{formatWhen(pick.createdAt)}</td>
                <td>{pick.filing ? pick.filing.titleCount : "Waiting"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
