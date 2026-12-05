import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import type { Query } from "@/lib/types";
import { changePassword } from "@/server/account-actions";

export default async function AccountPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  return (
    <>
      <PageHead eyebrow="Password" title="Change the password on this card." lede="Use 8 to 80 characters and include a letter and a number." />
      <Flash query={query} />
      <form action={changePassword} className="sheet narrow">
        <label className="field">Current password<input name="current" type="password" autoComplete="current-password" required /></label>
        <label className="field">New password<input name="password" type="password" autoComplete="new-password" required minLength={8} /></label>
        <label className="field">Confirm new password<input name="confirm" type="password" autoComplete="new-password" required minLength={8} /></label>
        <button className="btn" type="submit">Update password</button>
      </form>
    </>
  );
}
