import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { UserFields } from "@/components/forms";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requireAbility } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function UserEditPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const actor = await requireAbility("users.read");
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <>
      <PageHead eyebrow={user.role.name} title={user.name} lede={user.email} />
      <Flash query={query} />
      <form action={saveUser} className="sheet narrow">
        <UserFields
          actorRole={actor.role}
          roles={roles}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            shelfNote: user.shelfNote,
            notifyOnFile: user.notifyOnFile,
            active: user.active,
            roleId: user.roleId,
          }}
        />
        <button className="btn" type="submit">Save account</button>
      </form>
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="sheet narrow">
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" value="yes" />
            <span>Delete this account and its picks</span>
          </label>
          <button className="btn-bad" type="submit">Delete account</button>
        </form>
      ) : (
        <p className="small muted">Staff cannot delete users. That action stays on the admin role.</p>
      )}
    </>
  );
}
