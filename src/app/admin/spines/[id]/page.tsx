import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { SpineFields } from "@/components/forms";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deleteSpine, saveSpine } from "@/server/spine-actions";
import { requireAbility } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function SpineEditPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  await requireAbility("spines.write");
  const spine = await prisma.spine.findUnique({ where: { id } });
  if (!spine) notFound();
  return (
    <>
      <PageHead eyebrow="Spine" title={spine.title} lede={`${spine.author} · ${spine.tag}`} />
      <Flash query={query} />
      <form action={saveSpine} className="sheet narrow">
        <SpineFields spine={spine} />
        <button className="btn" type="submit">Save spine</button>
      </form>
      <form action={deleteSpine} className="sheet narrow">
        <input type="hidden" name="id" value={spine.id} />
        <label className="check">
          <input type="checkbox" name="confirm" value="yes" />
          <span>Remove this spine from the catalog</span>
        </label>
        <button className="btn-bad" type="submit">Remove spine</button>
      </form>
    </>
  );
}
