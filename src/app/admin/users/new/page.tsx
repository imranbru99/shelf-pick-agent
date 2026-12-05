import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { UserFields } from "@/components/forms";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { saveUser } from "@/server/admin-actions";
import { requireAbility } from "@/server/session";

export default async function NewUserPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const actor = await requireAbility("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <PageHead eyebrow="New account" title="Open a card." lede="Staff may create a USER card. Choosing another role from a staff session is refused." />
      <Flash query={query} />
      <form action={saveUser} className="sheet narrow">
        <UserFields actorRole={actor.role} roles={roles} />
        <button className="btn" type="submit">Save account</button>
      </form>
    </>
  );
}
