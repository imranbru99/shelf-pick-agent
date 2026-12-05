import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import type { Query } from "@/lib/types";
import { registerAction } from "@/server/auth-actions";

export const metadata = pageMeta("Register", "Open a Shelf Pick member card. Registration creates a USER account.");

export default async function RegisterPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  return (
    <div className="stack">
      <PageHead eyebrow="Register" title="Take a member card." lede="The new account can read the catalog and pick a tag. It cannot store spines or close other accounts." />
      <Flash query={query} />
      <form action={registerAction} className="sheet narrow">
        <label className="field">Name<input name="name" required minLength={2} maxLength={80} /></label>
        <label className="field">Email<input name="email" type="email" autoComplete="username" required /></label>
        <label className="field">Password<input name="password" type="password" autoComplete="new-password" required minLength={8} /></label>
        <label className="field">Confirm password<input name="confirm" type="password" autoComplete="new-password" required minLength={8} /></label>
        <button className="btn" type="submit">Create the card</button>
      </form>
      <p className="small">Already registered? <Link href="/login">Sign in.</Link></p>
    </div>
  );
}
