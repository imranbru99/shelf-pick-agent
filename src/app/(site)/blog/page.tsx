import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Journal",
  "Notes from the Shelf Pick desk on exact tags, title order, the desert exclusion, and who may close an account.",
);

export default async function BlogPage() {
  let posts: { slug: string; title: string; excerpt: string; publishedAt: Date; authorName: string }[] = [];
  try {
    posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    posts = [];
  }
  return (
    <div className="stack">
      <PageHead eyebrow="Journal" title="How the shelf decides." lede="Four notes cover the tag, the sort, the rivers pick, and the admin boundary." />
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.slug}>
            <p className="small muted">{formatWhen(post.publishedAt)} · {post.authorName}</p>
            <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
        {posts.length === 0 ? <p>The journal is empty until the seed or an editor publishes a post.</p> : null}
      </div>
    </div>
  );
}
