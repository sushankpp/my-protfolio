"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/data/blogs";
import { BlogCard } from "./blog-card";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const tags = useMemo(
    () => ["All", ...new Set(posts.flatMap((p) => p.tags))],
    [posts],
  );
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      (active === "All" || p.tags.includes(active)) &&
      (!q || `${p.title} ${p.excerpt ?? ""}`.toLowerCase().includes(q)),
  );

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter posts by topic"
        >
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActive(tag)}
              aria-pressed={active === tag}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active === tag
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <label className="relative block md:w-64">
          <span className="sr-only">Search posts</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts"
            className="h-10 w-full rounded-full border border-border bg-card pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </label>
      </div>

      {posts.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
          No posts yet.
        </p>
      ) : visible.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-12 rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
          No posts match that search.
        </p>
      )}
    </>
  );
}
