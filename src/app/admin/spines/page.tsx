import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { SpineTable } from "@/components/tables";
import { prisma } from "@/lib/db";
import { orderSpines } from "@/lib/lines";
import type { Query } from "@/lib/types";
import { requireAbility } from "@/server/session";

export default async function AdminSpinesPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("spines.read");
  const rows = orderSpines(await prisma.spine.findMany());
  return (
    <>
      <PageHead eyebrow="Spines" title="Catalog the clerk keeps." lede="A spine is one title, one author, and one tag word." />
      <Flash query={query} />
      <Link className="btn" href="/admin/spines/new">Store a spine</Link>
      <SpineTable rows={rows.map((row) => ({ ...row, href: `/admin/spines/${row.id}` }))} />
    </>
  );
}
