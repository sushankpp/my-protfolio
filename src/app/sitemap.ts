import type { MetadataRoute } from "next";
import { blogData } from "@/data/blogs";
import { researchData } from "@/data/research";

const base = "https://sushankpandey.com.np";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: base, lastModified: now },
    { url: `${base}/projects`, lastModified: now },
    { url: `${base}/research`, lastModified: now },
    { url: `${base}/blogs`, lastModified: now },
    ...researchData.papers.map((p) => ({
      url: `${base}/research/${p.slug}`,
      lastModified: now,
    })),
    ...blogData.posts.map((p) => ({
      url: `${base}/blogs/${p.slug}`,
      lastModified: new Date(p.date),
    })),
  ];
}
