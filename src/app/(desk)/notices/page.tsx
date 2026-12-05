import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { markNoticeRead } from "@/server/content-actions";
import { requireUser } from "@/server/session";

export default async function NoticesPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const user = await requireUser();
  const notices = await prisma.notice.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <PageHead eyebrow="Notices" title="What SHELF wrote back." lede="A notice appears when a filing changes and your card asks to be told." />
      <Flash query={query} />
      <div className="stack">
        {notices.map((notice) => (
          <article className="card stack" key={notice.id}>
            <p className="small muted">{formatWhen(notice.createdAt)} · {notice.read ? "Read" : "Unread"}</p>
            <h3>{notice.title}</h3>
            <p>{notice.body}</p>
            {notice.read ? null : (
              <form action={markNoticeRead}>
                <input type="hidden" name="id" value={notice.id} />
                <input type="hidden" name="back" value="/notices" />
                <button className="btn-ghost btn-small" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
        {notices.length === 0 ? <p>No notices yet.</p> : null}
      </div>
    </>
  );
}
