import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requireAbility } from "@/server/session";

export default async function UsersPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("users.read");
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { email: "asc" } });
  return (
    <>
      <PageHead eyebrow="Accounts" title="People on this install." lede="Staff can update contact details. Only an admin can change a role or delete an account." />
      <Flash query={query} />
      <Link className="btn" href="/admin/users/new">New account</Link>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Active</th></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><Link href={`/admin/users/${user.id}`}>{user.name}</Link></td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
