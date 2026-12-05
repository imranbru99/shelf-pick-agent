import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PostFields } from "@/components/forms";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deletePost, savePost } from "@/server/content-actions";
import { requireAbility } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function EditPostPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  await requireAbility("blog.write");
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <PageHead eyebrow="Journal" title={post.title} lede={post.slug} />
      <Flash query={query} />
      <form action={savePost} className="sheet">
        <PostFields post={post} />
        <button className="btn" type="submit">Save post</button>
      </form>
      <form action={deletePost} className="sheet narrow">
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" value="yes" />
          <span>Remove this post</span>
        </label>
        <button className="btn-bad" type="submit">Delete post</button>
      </form>
    </>
  );
}
