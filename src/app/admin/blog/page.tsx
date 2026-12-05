import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requireAbility } from "@/server/session";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <>
      <PageHead eyebrow="Journal" title="Posts on the public shelf." lede="Published posts appear on the journal. Drafts stay in this list." />
      <Flash query={query} />
      <Link className="btn" href="/admin/blog/new">New post</Link>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Slug</th><th>State</th></tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></td>
                <td>{post.slug}</td>
                <td>{post.published ? "Published" : "Draft"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
