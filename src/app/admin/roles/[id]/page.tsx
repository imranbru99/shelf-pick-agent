import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { saveRole } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function RoleEditPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const actor = await requireStaff();
  const [role, permissions] = await Promise.all([
    prisma.role.findUnique({ where: { id }, include: { permissions: true } }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  if (!role) notFound();
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <>
      <PageHead eyebrow="Role" title={role.name} lede={role.description} />
      <Flash query={query} />
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="sheet">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} maxLength={400} />
          </label>
          <fieldset className="stack">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permission" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  <strong>{permission.key}</strong>
                  <span className="muted"> {permission.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="small muted">users.delete and roles.write can stay on ADMIN only. The action rejects them on every other role.</p>
          <button className="btn" type="submit">Save role</button>
        </form>
      ) : (
        <div className="stack">
          <p>Staff cannot edit roles. The save action refuses a staff session even if this form is posted by hand.</p>
          <ul>
            {permissions.filter((permission) => selected.has(permission.id)).map((permission) => (
              <li key={permission.id}>{permission.key}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
