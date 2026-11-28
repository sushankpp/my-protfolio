import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { blogData } from "@/data/blogs";
import { BlogCard } from "./blog/blog-card";

export function Blogs({ data = blogData }: { data?: typeof blogData }) {
  const latest = [...data.posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  if (latest.length === 0) return null;

  return (
    <section className="pb-16 md:pb-24" id="blogs">
      <Container>
        <div className="mb-8 flex flex-col gap-4 border-t border-muted pt-8 dark:border-muted-foreground md:flex-row md:items-center md:justify-between md:pt-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[2px] text-primary">
              {data.label}
            </p>
            <h2 className="mt-2 text-[24px] font-normal text-foreground md:text-[32px]">
              {data.title}
            </h2>
          </div>
          <a
            href={data.link}
            className="relative flex items-end text-[14px] font-medium text-muted-foreground transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 md:text-base"
          >
            View all posts <ArrowUpRight className="ml-1 size-4" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
