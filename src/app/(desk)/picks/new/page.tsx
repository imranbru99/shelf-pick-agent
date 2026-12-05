import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PickFields } from "@/components/forms";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { createPick } from "@/server/pick-actions";
import { can, requireUser } from "@/server/session";
import { redirect } from "next/navigation";

export default async function NewPickPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const user = await requireUser();
  if (!can(user, "picks.write.own")) redirect("/forbidden");
  const tags = await prisma.spine.findMany({ distinct: ["tag"], select: { tag: true }, orderBy: { tag: "asc" } });
  return (
    <>
      <PageHead
        eyebrow="New pick"
        title="Name one tag."
        lede="SHELF will file titles whose stored tag equals this word, in title order. A different word stays off the list."
      />
      <Flash query={query} />
      <form action={createPick} className="sheet narrow">
        <PickFields tags={tags.map((row) => row.tag)} />
        <button className="btn" type="submit">File this tag</button>
      </form>
    </>
  );
}
