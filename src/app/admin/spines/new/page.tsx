import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { SpineFields } from "@/components/forms";
import type { Query } from "@/lib/types";
import { saveSpine } from "@/server/spine-actions";
import { requireAbility } from "@/server/session";

export default async function NewSpinePage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("spines.write");
  return (
    <>
      <PageHead eyebrow="New spine" title="Store a title." lede="Write the title, the author, and one tag word. SHELF will use that word as an exact match." />
      <Flash query={query} />
      <form action={saveSpine} className="sheet narrow">
        <SpineFields />
        <button className="btn" type="submit">Save spine</button>
      </form>
    </>
  );
}
