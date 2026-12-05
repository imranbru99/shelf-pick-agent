import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import type { Query } from "@/lib/types";
import { one } from "@/lib/validators";
import { loginAction } from "@/server/auth-actions";

export const metadata = pageMeta("Sign in", "Sign in to Shelf Pick with your member, staff, or admin card.");

export default async function LoginPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const next = one(query.next);
  return (
    <div className="stack">
      <PageHead eyebrow="Sign in" title="Open your card." lede="Admin and staff land in admin. A member lands on the desk." />
      <Flash query={query} />
      <form action={loginAction} className="sheet narrow">
        <input type="hidden" name="next" value={next} />
        <label className="field">Email<input name="email" type="email" autoComplete="username" required /></label>
        <label className="field">Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="btn" type="submit">Sign in</button>
      </form>
      <p className="small">Need a card? <Link href="/register">Register as a member.</Link></p>
    </div>
  );
}
