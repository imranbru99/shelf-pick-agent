import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { shelfEnabled } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export default async function AdminHomePage() {
  const user = await requireStaff();
  const [spines, picks, filings, people, pending, flag] = await Promise.all([
    prisma.spine.count(),
    prisma.pick.count(),
    prisma.shelfFiling.count(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    shelfEnabled(),
  ]);
  return (
    <>
      <PageHead
        eyebrow="Admin"
        title={`Install overview for ${user.name}.`}
        lede="Spines, picks, and SHELF filings live here. shelfEnabled decides whether a due job may rewrite a list."
      />
      <section className="stats">
        <article className="card stat"><strong>{spines}</strong>Spines</article>
        <article className="card stat"><strong>{picks}</strong>Picks</article>
        <article className="card stat"><strong>{filings}</strong>Filings</article>
        <article className="card stat"><strong>{people}</strong>Accounts</article>
      </section>
      <p className="card">shelfEnabled is {flag ? "on" : "off"}. Pending jobs: {pending}.</p>
      <div className="actions">
        <Link className="btn" href="/admin/spines/new">Store a spine</Link>
        <Link className="btn-navy" href="/admin/jobs">Run jobs</Link>
        <Link className="btn-ghost" href="/admin/settings">Settings</Link>
      </div>
    </>
  );
}
