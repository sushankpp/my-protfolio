import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { BlogList } from "@/components/blog/blog-list";
import { blogData } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on web development, streaming, search and the projects Sushank Pandey is building.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  const posts = [...blogData.posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        label={blogData.label}
        title="All"
        accent="posts."
        description={`${blogData.title} Write-ups on the things I build and the problems I run into along the way.`}
        back={{ href: "/", label: "Back home" }}
      />
      <section className="py-10 md:py-14">
        <Container>
          <BlogList posts={posts} />
        </Container>
      </section>
    </>
  );
}
