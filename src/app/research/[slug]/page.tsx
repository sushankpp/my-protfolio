import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  Download,
  FileText,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { researchData, type ResearchPaper } from "@/data/research";

export function generateStaticParams() {
  return researchData.papers.map((p) => ({ slug: p.slug }));
}

function findPaper(slug: string) {
  return researchData.papers.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) return {};
  return {
    title: paper.title,
    description: paper.description,
    alternates: { canonical: `/research/${paper.slug}` },
  };
}

function bibtex(paper: ResearchPaper) {
  const year = paper.date.match(/\d{4}/)?.[0] ?? "";
  return `@misc{${paper.slug.replace(/-/g, "_")}_${year},
  title  = {${paper.title}},
  author = {${paper.authors.join(" and ")}},
  year   = {${year}},
  note   = {${[paper.type, paper.affiliation].filter(Boolean).join(", ")}}
}`;
}

export default async function ResearchDetailPage({
  params,
}: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) notFound();

  const abstract = (paper.abstract ?? [paper.description ?? ""]).filter((p) =>
    p.trim(),
  );
  const hasLinks = !!(paper.paperUrl || paper.pdfUrl);
  const related = researchData.papers.filter((p) => p.slug !== paper.slug);

  return (
    <>
      <PageHeader
        label={`${paper.type} · ${paper.date}`}
        title={paper.title}
        description={paper.affiliation || undefined}
        back={{ href: "/research", label: "All research" }}
      />

      <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {abstract.length > 0 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-[2px] text-primary">
                Abstract
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/90 md:text-lg">
                {abstract.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </>
          )}

          {paper.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {paper.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border/60 bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {paper.authors.length > 0 && (
            <>
              <h2 className="mt-12 text-sm font-semibold uppercase tracking-[2px] text-primary">
                Cite this work
              </h2>
              <pre className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card p-5 font-mono text-[13px] leading-6 text-muted-foreground">
                <code>{bibtex(paper)}</code>
              </pre>
            </>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-5">
            <dl className="space-y-4 text-sm">
              {paper.authors.length > 0 && (
                <div className="flex gap-3">
                  <Users className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <dt className="text-muted-foreground">Authors</dt>
                    <dd className="font-medium text-foreground">
                      {paper.authors.join(", ")}
                    </dd>
                  </div>
                </div>
              )}
              {paper.date && (
                <div className="flex gap-3">
                  <Calendar className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <dt className="text-muted-foreground">Published</dt>
                    <dd className="font-medium text-foreground">
                      {paper.date}
                    </dd>
                  </div>
                </div>
              )}
              {paper.type && (
                <div className="flex gap-3">
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <dt className="text-muted-foreground">Type</dt>
                    <dd className="font-medium text-foreground">
                      {paper.type}
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            {hasLinks && (
              <div className="mt-5 flex flex-col gap-2">
                {paper.paperUrl && (
                  <a
                    href={paper.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Read paper <ArrowUpRight className="size-4" />
                  </a>
                )}
                {paper.pdfUrl && (
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Download PDF <Download className="size-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[2px] text-muted-foreground">
                More research
              </h2>
              <ul className="mt-3 space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/research/${r.slug}`}
                      className="block rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                    >
                      <span className="font-mono text-xs text-primary">
                        {r.type} · {r.date}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-foreground">
                        {r.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>
    </>
  );
}
