import { PageHead } from "@/components/article";
import { PERMISSIONS, STAFF_EXCLUDED } from "@/lib/permissions";
import { requireStaff } from "@/server/session";

export default async function PermissionsPage() {
  await requireStaff();
  return (
    <>
      <PageHead eyebrow="Permissions" title="What each key allows." lede="Staff never receive users.delete or roles.write, and the role editor will not attach those keys to a non-admin role." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Key</th><th>Name</th><th>Description</th></tr>
          </thead>
          <tbody>
            {PERMISSIONS.map((permission) => (
              <tr key={permission.key}>
                <td>{permission.key}{STAFF_EXCLUDED.includes(permission.key) ? " · admin only" : ""}</td>
                <td>{permission.name}</td>
                <td>{permission.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
