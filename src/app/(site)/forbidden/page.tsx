import Link from "next/link";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Forbidden", "This Shelf Pick action is outside the signed-in role.");

export default function ForbiddenPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="Forbidden"
        title="That action stays with another role."
        lede="Staff cannot edit roles or delete users. Members cannot open the admin desk. The server refused the request."
      />
      <div className="actions">
        <Link className="btn" href="/desk">Back to the desk</Link>
        <Link className="btn-ghost" href="/">Public shelf</Link>
      </div>
    </div>
  );
}
