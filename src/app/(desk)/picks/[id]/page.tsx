import { notFound, redirect } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { FiledList } from "@/components/tables";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { deletePick } from "@/server/pick-actions";
import { can, requireUser } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function PickDetailPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const user = await requireUser();
  const pick = await prisma.pick.findUnique({ where: { id }, include: { filing: true, user: true } });
  if (!pick) notFound();
  const owns = pick.userId === user.id && can(user, "picks.read.own");
  const staff = can(user, "picks.read.all");
  if (!owns && !staff) redirect("/forbidden");
  return (
    <>
      <PageHead
        eyebrow="Pick"
        title={pick.tag}
        lede={`Asked ${formatWhen(pick.createdAt)}. The list below is title order for this exact tag.`}
      />
      <Flash query={query} />
      {pick.filing ? <FiledList json={pick.filing.titlesJson} /> : <p>This pick is waiting for SHELF. An admin can run due jobs.</p>}
      {owns || staff ? (
        <form action={deletePick} className="sheet narrow">
          <input type="hidden" name="id" value={pick.id} />
          <label className="check">
            <input type="checkbox" name="confirm" value="yes" />
            <span>Remove this pick and its filing</span>
          </label>
          <button className="btn-bad" type="submit">Remove pick</button>
        </form>
      ) : null}
    </>
  );
}
