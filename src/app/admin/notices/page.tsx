import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { markNoticeRead } from "@/server/content-actions";
import { requireAbility } from "@/server/session";

export default async function AdminNoticesPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("notices.read");
  const notices = await prisma.notice.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <>
      <PageHead eyebrow="Notices" title="Filing notes across cards." lede="A notice is written when SHELF changes a list and the member asked to be told." />
      <Flash query={query} />
      <div className="stack">
        {notices.map((notice) => (
          <article className="card stack" key={notice.id}>
            <p className="small muted">{formatWhen(notice.createdAt)} · {notice.user.email} · {notice.read ? "Read" : "Unread"}</p>
            <h3>{notice.title}</h3>
            <p>{notice.body}</p>
            {notice.read ? null : (
              <form action={markNoticeRead}>
                <input type="hidden" name="id" value={notice.id} />
                <input type="hidden" name="back" value="/admin/notices" />
                <button className="btn-ghost btn-small" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
