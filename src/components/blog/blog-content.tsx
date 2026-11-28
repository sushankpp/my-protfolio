import type { BlogBlock } from "@/data/blogs";
import { getHeadings, hasContent } from "@/lib/blog";

/** Renders structured post content (see `BlogBlock`). Empty blocks are skipped. */
export function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  const headings = getHeadings(blocks);
  let headingIndex = 0;

  return (
    <div className="space-y-6 text-base leading-[1.8] text-foreground/90 md:text-lg">
      {blocks.filter(hasContent).map((block, i) => {
        switch (block.type) {
          case "h2": {
            const id = headings[headingIndex++]?.id;
            return (
              <h2
                key={i}
                id={id}
                className="!mt-12 scroll-mt-24 text-2xl font-semibold tracking-tight text-foreground md:text-[28px]"
              >
                {block.text}
              </h2>
            );
          }
          case "p":
            return <p key={i}>{block.text}</p>;
          case "list":
            return (
              <ul key={i} className="space-y-2 pl-1">
                {block.items
                  .filter((item) => item.trim())
                  .map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-primary pl-5 text-xl italic text-foreground"
              >
                {block.text}
              </blockquote>
            );
          case "code":
            return (
              <figure
                key={i}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                {block.lang && (
                  <figcaption className="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">
                    {block.lang}
                  </figcaption>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-sm leading-7 text-foreground">
                  <code>{block.code}</code>
                </pre>
              </figure>
            );
        }
      })}
    </div>
  );
}
