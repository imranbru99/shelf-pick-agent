import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PostFields } from "@/components/forms";
import type { Query } from "@/lib/types";
import { savePost } from "@/server/content-actions";
import { requireAbility } from "@/server/session";

export default async function NewPostPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("blog.write");
  return (
    <>
      <PageHead eyebrow="New post" title="Write a journal note." lede="Use a blank line between paragraphs. A line that starts with ## becomes a heading." />
      <Flash query={query} />
      <form action={savePost} className="sheet">
        <PostFields />
        <button className="btn" type="submit">Save post</button>
      </form>
    </>
  );
}
