import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requireAbility } from "@/server/session";

export default async function AuditPage() {
  await requireAbility("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { actor: true },
  });
  return (
    <>
      <PageHead eyebrow="Audit" title="What changed." lede="Sign-ins, spine edits, filings, role saves, and deletions are listed here." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>When</th><th>Actor</th><th>Action</th><th>Detail</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatWhen(row.createdAt)}</td>
                <td>{row.actor?.email || "System"}</td>
                <td>{row.action}</td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
