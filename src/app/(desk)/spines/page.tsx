import { PageHead } from "@/components/article";
import { SpineTable } from "@/components/tables";
import { prisma } from "@/lib/db";
import { orderSpines } from "@/lib/lines";
import { can, requireUser } from "@/server/session";
import { redirect } from "next/navigation";

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const user = await requireUser();
  if (!can(user, "spines.read")) redirect("/forbidden");
  const { tag } = await searchParams;
  const filter = typeof tag === "string" ? tag.trim().toLowerCase() : "";
  const rows = await prisma.spine.findMany({
    where: filter ? { tag: filter } : undefined,
    orderBy: { title: "asc" },
  });
  const ordered = orderSpines(rows);
  const tags = await prisma.spine.findMany({ distinct: ["tag"], select: { tag: true }, orderBy: { tag: "asc" } });
  return (
    <>
      <PageHead
        eyebrow="Catalog"
        title="Every stored spine."
        lede="Each row is a title, an author, and one tag. Filter by an exact tag to see what a pick would collect."
      />
      <nav className="subnav" aria-label="Tags">
        <a href="/spines">All tags</a>
        {tags.map((row) => (
          <a key={row.tag} href={`/spines?tag=${encodeURIComponent(row.tag)}`}>{row.tag}</a>
        ))}
      </nav>
      <SpineTable rows={ordered} />
    </>
  );
}
