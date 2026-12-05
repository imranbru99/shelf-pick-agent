import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import { logoutAction } from "@/server/auth-actions";

function SignOut() {
  return (
    <form action={logoutAction}>
      <button className="btn-ghost" type="submit">Sign out</button>
    </form>
  );
}

export function SiteFrame({
  user,
  companyName,
  children,
}: {
  user: SessionUser | null;
  companyName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="site-wrap stack-lg">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="mark" aria-hidden="true"><span /><span /><span /></span>
          {companyName}
        </Link>
        <nav className="nav" aria-label="Public">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/the-spine">Spine</Link>
          <Link href="/the-shelf">Shelf</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Journal</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <>
              <Link className="btn-ghost" href={user.role === "USER" ? "/desk" : "/admin"}>
                {user.role === "USER" ? "Desk" : "Admin"}
              </Link>
              <SignOut />
            </>
          ) : (
            <Link className="btn" href="/login">Sign in</Link>
          )}
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h2>{companyName}</h2>
            <p className="small muted">A clerk stores a title, an author, and one tag word. A member picks a tag. SHELF files the exact matches in title order.</p>
          </div>
          <div className="stack">
            <Link href="/about">About</Link>
            <Link href="/the-pick">The pick</Link>
            <Link href="/features">Features</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div className="stack">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
          <div className="stack">
            <Link href="/login">Sign in</Link>
            <Link href="/register">Register</Link>
            <Link href="/forbidden">Forbidden</Link>
            <Link href="/server-error">Server error</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function DeskFrame({
  user,
  companyName,
  children,
}: {
  user: SessionUser;
  companyName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="desk stack-lg">
      <header className="desk-bar">
        <Link className="brand" href="/desk">
          <span className="mark" aria-hidden="true"><span /><span /><span /></span>
          {companyName} desk
        </Link>
        <div className="bar-actions">
          <span className="small muted">{user.name}</span>
          <ThemeToggle />
          {user.role !== "USER" ? <Link className="btn-ghost" href="/admin">Admin</Link> : null}
          <SignOut />
        </div>
      </header>
      <nav className="subnav" aria-label="Desk">
        <Link href="/desk">Overview</Link>
        <Link href="/spines">Catalog</Link>
        <Link href="/picks">Picks</Link>
        <Link href="/shelf">Shelf</Link>
        <Link href="/export">Export</Link>
        <Link href="/notices">Notices</Link>
        <Link href="/guide">Guide</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/account">Password</Link>
      </nav>
      <main id="main" className="stack-lg">{children}</main>
    </div>
  );
}

export function AdminFrame({
  user,
  companyName,
  children,
}: {
  user: SessionUser;
  companyName: string;
  children: React.ReactNode;
}) {
  const links = [
    { href: "/admin", label: "Overview", show: true },
    { href: "/admin/spines", label: "Spines", show: can(user, "spines.read") },
    { href: "/admin/picks", label: "Picks", show: can(user, "picks.read.all") },
    { href: "/admin/filings", label: "Filings", show: can(user, "shelves.read.all") },
    { href: "/admin/users", label: "Accounts", show: can(user, "users.read") },
    { href: "/admin/roles", label: "Roles", show: can(user, "users.read") },
    { href: "/admin/permissions", label: "Permissions", show: true },
    { href: "/admin/jobs", label: "Jobs", show: can(user, "jobs.read") },
    { href: "/admin/audit", label: "Audit", show: can(user, "audit.read") },
    { href: "/admin/settings", label: "Settings", show: can(user, "settings.write") },
    { href: "/admin/blog", label: "Journal", show: can(user, "blog.write") },
    { href: "/admin/messages", label: "Messages", show: can(user, "messages.read") },
    { href: "/admin/pricing", label: "Pricing", show: can(user, "content.write") },
    { href: "/admin/quotes", label: "Quotes", show: can(user, "content.write") },
    { href: "/admin/notices", label: "Notices", show: can(user, "notices.read") },
  ];
  return (
    <div className="admin stack-lg">
      <header className="admin-bar">
        <Link className="brand" href="/admin">
          <span className="mark" aria-hidden="true"><span /><span /><span /></span>
          {companyName} admin
        </Link>
        <div className="bar-actions">
          <span className="small muted">{user.role}</span>
          <ThemeToggle />
          <Link className="btn-ghost" href="/desk">Desk</Link>
          <SignOut />
        </div>
      </header>
      <nav className="subnav" aria-label="Admin">
        {links.filter((link) => link.show).map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
      <main id="main" className="stack-lg">{children}</main>
    </div>
  );
}
