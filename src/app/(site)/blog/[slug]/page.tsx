import { notFound } from "next/navigation";
import { ArticleBody, PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    if (!post || !post.published) return { title: "Journal" };
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: "Journal" };
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article className="stack">
      <PageHead eyebrow={formatWhen(post.publishedAt)} title={post.title} lede={post.excerpt} />
      <p className="small muted">{post.authorName}</p>
      <ArticleBody content={post.content} />
    </article>
  );
}
