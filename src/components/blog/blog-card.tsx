import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { BlogPost } from "@/data/blogs";

export function BlogCard({ post }: { post: BlogPost }) {
  const { title, excerpt, date, readTime, tags, slug, content } = post;
  const hasBody = !!content?.length;
  const extraTags = tags.slice(1);

  return (
    <Link
      href={`/blogs/${slug}`}
      className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/60">
        <div className="relative flex aspect-[16/8] items-end overflow-hidden border-b border-border bg-gradient-to-br from-primary/15 to-transparent p-5">
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-4 select-none font-mono text-[96px] font-bold leading-none text-primary/10 transition-transform duration-500 group-hover:scale-110"
          >
            {"</>"}
          </span>
          {tags[0] && (
            <span className="relative rounded-full border border-primary/50 bg-background/60 px-2.5 py-0.5 text-xs font-medium text-primary backdrop-blur">
              {tags[0]}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          {(date || readTime) && (
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              {date && <time dateTime={date}>{formatDate(date)}</time>}
              {date && readTime && <span aria-hidden="true">·</span>}
              {readTime && <span>{readTime}</span>}
            </div>
          )}

          <h3 className="mt-3 text-balance text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>
          {excerpt && (
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {excerpt}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            {extraTags.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {extraTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-border/60 bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : (
              <span />
            )}
            {hasBody ? (
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            ) : (
              <span className="shrink-0 text-xs font-medium text-muted-foreground">
                Coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
