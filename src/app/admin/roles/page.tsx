import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requireAbility } from "@/server/session";

export default async function RolesPage() {
  await requireAbility("users.read");
  const roles = await prisma.role.findMany({
    include: { permissions: true },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <PageHead eyebrow="Roles" title="ADMIN, STAFF, and USER." lede="Staff can read this list. Editing permissions is an admin action and the server refuses anyone else." />
      <div className="grid-3">
        {roles.map((role) => (
          <article className="card" key={role.id}>
            <h2><Link href={`/admin/roles/${role.id}`}>{role.name}</Link></h2>
            <p>{role.description}</p>
            <p className="small muted">{role.permissions.length} permissions</p>
          </article>
        ))}
      </div>
    </>
  );
}
