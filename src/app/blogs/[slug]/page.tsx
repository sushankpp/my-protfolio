import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, PenLine } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BlogContent } from "@/components/blog/blog-content";
import { BlogToc } from "@/components/blog/blog-toc";
import { getHeadings, hasContent } from "@/lib/blog";
import { blogData } from "@/data/blogs";
import { formatDate } from "@/lib/format";

// Newest first, so "previous/next" follow the listing order.
const posts = [...blogData.posts].sort((a, b) => b.date.localeCompare(a.date));

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: ["Sushank Pandey"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const blocks = post.content?.filter(hasContent) ?? [];
  const headings = getHeadings(blocks);

  return (
    <article className="pb-16 md:pb-24">
      <header className="relative overflow-hidden border-b border-muted dark:border-muted-foreground">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
        />
        <Container className="py-12 md:py-16">
          <div className="max-w-3xl">
            <Link
              href="/blogs"
              className="group mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All posts
            </Link>

            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-primary/50 px-2.5 py-0.5 text-xs font-medium text-primary"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <h1 className="mt-4 text-balance text-[32px] font-bold leading-tight text-foreground md:text-[44px]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                {post.excerpt}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <PenLine className="size-3.5" /> Sushank Pandey
              </span>
              {post.date && (
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              )}
              {post.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {post.readTime}
                </span>
              )}
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-10 md:py-14">
        <div
          className={
            headings.length > 1
              ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]"
              : "max-w-3xl"
          }
        >
          <div className="min-w-0 max-w-3xl">
            {blocks.length > 0 ? (
              <BlogContent blocks={blocks} />
            ) : (
              <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
                <p className="text-lg font-semibold text-foreground">
                  This post is coming soon.
                </p>
                <p className="mt-2 text-muted-foreground">
                  I am still writing it. Check back shortly, or browse the other
                  posts.
                </p>
                <Link
                  href="/blogs"
                  className="mt-6 inline-flex h-10 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Browse all posts
                </Link>
              </div>
            )}

            {(newer || older) && (
              <nav
                aria-label="More posts"
                className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
              >
                {newer ? (
                  <Link
                    href={`/blogs/${newer.slug}`}
                    className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
                  >
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <ArrowLeft className="size-3.5" /> Newer
                    </span>
                    <span className="mt-2 block font-medium text-foreground transition-colors group-hover:text-primary">
                      {newer.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {older && (
                  <Link
                    href={`/blogs/${older.slug}`}
                    className="group rounded-2xl border border-border bg-card p-5 text-right transition-colors hover:border-primary/60 sm:col-start-2"
                  >
                    <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                      Older <ArrowRight className="size-3.5" />
                    </span>
                    <span className="mt-2 block font-medium text-foreground transition-colors group-hover:text-primary">
                      {older.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          {headings.length > 1 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <BlogToc items={headings} />
              </div>
            </aside>
          )}
        </div>
      </Container>
    </article>
  );
}
