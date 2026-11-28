import type { BlogBlock } from "@/data/blogs";

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** A block only renders when it actually has something to show. */
export function hasContent(block: BlogBlock) {
  switch (block.type) {
    case "list":
      return block.items.some((i) => i.trim());
    case "code":
      return block.code.trim().length > 0;
    default:
      return block.text.trim().length > 0;
  }
}

export interface TocItem {
  id: string;
  text: string;
}

/** Unique heading ids, in document order, for blocks that will render. */
export function getHeadings(blocks: BlogBlock[]): TocItem[] {
  const seen = new Map<string, number>();
  const items: TocItem[] = [];
  for (const block of blocks) {
    if (block.type !== "h2" || !hasContent(block)) continue;
    const base = slugify(block.text) || "section";
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    items.push({ id: n ? `${base}-${n}` : base, text: block.text });
  }
  return items;
}
