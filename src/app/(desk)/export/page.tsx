import { PageHead } from "@/components/article";
import { can, requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <>
      <PageHead
        eyebrow="Export"
        title="Download the shelf as CSV."
        lede="Catalog rows are title, author, and tag. Filings add the tag, the position in title order, and the member email."
      />
      <div className="actions">
        {can(user, "spines.read") ? <a className="btn" href="/api/spines/export">Catalog CSV</a> : null}
        {can(user, "shelves.read.own") ? <a className="btn-navy" href="/api/filings/export">My filings CSV</a> : null}
        {can(user, "export.shelves") ? <a className="btn-ghost" href="/api/filings/export?scope=all">Every filing CSV</a> : null}
      </div>
    </>
  );
}
