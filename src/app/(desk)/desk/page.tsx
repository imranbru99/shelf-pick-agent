import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function DeskPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const user = await requireUser();
  const [spines, picks, filings, unread] = await Promise.all([
    prisma.spine.count(),
    prisma.pick.count({ where: { userId: user.id } }),
    prisma.shelfFiling.count({ where: { userId: user.id } }),
    prisma.notice.count({ where: { userId: user.id, read: false } }),
  ]);
  return (
    <>
      <PageHead
        eyebrow="Desk"
        title={`Welcome, ${user.name}.`}
        lede="Read the catalog, pick one tag word, and open the titles SHELF filed in title order."
      />
      <Flash query={query} />
      <section className="stats">
        <article className="card stat"><strong>{spines}</strong>Spines in the catalog</article>
        <article className="card stat"><strong>{picks}</strong>Your picks</article>
        <article className="card stat"><strong>{filings}</strong>Your filings</article>
        <article className="card stat"><strong>{unread}</strong>Unread notices</article>
      </section>
      <div className="actions">
        <Link className="btn" href="/picks/new">Pick a tag</Link>
        <Link className="btn-ghost" href="/shelf">Open the shelf</Link>
      </div>
      {user.shelfNote ? <p className="card">{user.shelfNote}</p> : null}
    </>
  );
}
