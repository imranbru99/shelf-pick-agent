import Link from "next/link";
import { PageHead } from "@/components/article";
import { WorkedExample } from "@/components/example";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { DESERT_SPINE, RIVER_ORDER } from "@/lib/sample";

export const metadata = pageMeta(
  "Exact tag, title order",
  "Shelf Pick stores a title, an author, and one tag word. Pick a tag and SHELF files the matching titles in title order. There is no recommendation model.",
);

export default async function HomePage() {
  let quotes: { id: string; name: string; role: string; quote: string }[] = [];
  let posts: { slug: string; title: string; excerpt: string }[] = [];
  try {
    quotes = await prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 });
    posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: { slug: true, title: true, excerpt: true },
    });
  } catch {
    quotes = [];
    posts = [];
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shelf Pick",
    url: process.env.APP_URL || "http://localhost:3000",
    description: "Shelf Pick files titles that share an exact tag word, in title order.",
  };

  return (
    <div className="stack-lg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <PageHead
          eyebrow="Rust, navy, and moss spines"
          title="Pick a tag. Read the titles in order."
          lede="An admin stores a title, an author, and one tag word. A member picks a tag. SHELF files every title with that exact tag, sorted by title. Nothing recommends a neighboring shelf."
        />
        <div className="card stack">
          <p className="eyebrow">Rivers pick</p>
          <p className="sum">{RIVER_ORDER[0]}</p>
          <p className="sum">{RIVER_ORDER[1]}</p>
          <p className="small muted">{DESERT_SPINE.title} stays on deserts.</p>
          <Link className="btn" href="/register">Open a member card</Link>
        </div>
      </section>
      <section className="stack">
        <h2>Three spines on the sample rail</h2>
        <p>These titles were written for this install. They are not copied from a published book list. Two carry the tag rivers. One carries deserts.</p>
        <WorkedExample />
      </section>
      <section className="grid-3">
        <article className="card">
          <p className="eyebrow">1</p>
          <h3>Store the spine</h3>
          <p>The clerk writes the title, the author, and a single tag word. A second tag needs a second spine.</p>
        </article>
        <article className="card">
          <p className="eyebrow">2</p>
          <h3>Pick the tag</h3>
          <p>The member types one word, such as rivers. The desk does not expand it into similar words.</p>
        </article>
        <article className="card">
          <p className="eyebrow">3</p>
          <h3>File in title order</h3>
          <p>SHELF keeps the exact matches and sorts them by title. The job and the admin button use the same processor.</p>
        </article>
      </section>
      {quotes.length > 0 ? (
        <section className="stack">
          <h2>From the member cards</h2>
          <div className="grid-3">
            {quotes.map((quote) => (
              <blockquote className="card" key={quote.id}>
                <p>{quote.quote}</p>
                <p className="small muted">{quote.name}, {quote.role}</p>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
      <section className="stack">
        <h2>Journal</h2>
        <div className="grid-3">
          {posts.map((post) => (
            <article className="card" key={post.slug}>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
        <Link className="btn-ghost" href="/blog">All journal posts</Link>
      </section>
    </div>
  );
}
