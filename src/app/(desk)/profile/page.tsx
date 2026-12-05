import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import type { Query } from "@/lib/types";
import { saveProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const user = await requireUser();
  return (
    <>
      <PageHead eyebrow="Profile" title="Your card details." lede="The role stays with the admin. This form updates the name the desk shows." />
      <Flash query={query} />
      <form action={saveProfile} className="sheet narrow">
        <label className="field">Name<input name="name" defaultValue={user.name} required minLength={2} maxLength={80} /></label>
        <label className="field">Email<input name="email" defaultValue={user.email} readOnly /></label>
        <p className="small muted">Role: {user.role}</p>
        <label className="field">Phone<input name="phone" defaultValue={user.phone} maxLength={40} /></label>
        <label className="field">Shelf note<input name="shelfNote" defaultValue={user.shelfNote} maxLength={240} /></label>
        <label className="check">
          <input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user.notifyOnFile} />
          <span>Notify when SHELF files a pick</span>
        </label>
        <button className="btn" type="submit">Save profile</button>
      </form>
    </>
  );
}
