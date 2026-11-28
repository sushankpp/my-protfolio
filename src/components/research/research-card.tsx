import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import type { ResearchPaper } from "@/data/research";

function PaperThumbnail({ paper }: { paper: ResearchPaper }) {
  return (
    <div className="relative h-[180px] w-[150px] shrink-0 md:h-[200px] md:w-[170px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-sm border border-border bg-card shadow-sm"
        style={{ transform: "rotate(-6deg)" }}
      />
      <div
        className="absolute inset-0 flex flex-col rounded-sm border border-border bg-card p-4 shadow-md"
        style={{ transform: "rotate(2deg)" }}
      >
        <p className="text-[10px] text-primary">
          {paper.type} · {paper.date.split(" ")[1] ?? paper.date}
        </p>
        <p className="mt-2 text-xs font-semibold leading-snug text-foreground">
          {paper.title}
        </p>
      </div>
    </div>
  );
}

const typeStyle: Record<string, string> = {
  Thesis: "border-border text-foreground",
  Preprint: "border-border text-foreground",
  Conference: "border-border text-foreground",
  Journal: "border-border text-foreground",
};

export function ResearchCard({ paper }: { paper: ResearchPaper }) {
  return (
    <article className="flex flex-col items-start gap-6 border-t border-border py-10 first:border-t-0 sm:flex-row sm:gap-10">
      {/* Thumbnail */}
      <PaperThumbnail paper={paper} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Meta line */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span
            className={`rounded-full border px-3 py-0.5 text-xs font-medium ${typeStyle[paper.type] ?? typeStyle.Thesis}`}
          >
            {paper.type}
          </span>
          <span className="text-muted-foreground">{paper.date}</span>
          {paper.latest && (
            <span className="text-xs font-medium text-muted-foreground">
              Latest
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          <Link
            href={`/research/${paper.slug}`}
            className="transition-colors hover:text-primary"
          >
            {paper.title}
          </Link>
        </h3>

        {/* Authors */}
        {(paper.authors.length > 0 || paper.affiliation) && (
          <p className="mt-1.5 text-sm text-muted-foreground">
            {[...paper.authors, paper.affiliation].filter(Boolean).join(" · ")}
          </p>
        )}

        {/* Description */}
        {paper.description && (
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {paper.description}
          </p>
        )}

        {/* Tags */}
        {paper.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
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

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href={`/research/${paper.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Details <ArrowUpRight className="size-3.5" />
          </Link>
          {paper.paperUrl && (
            <a
              href={paper.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Read paper <ArrowUpRight className="size-3.5" />
            </a>
          )}
          {paper.pdfUrl && (
            <a
              href={paper.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              PDF <Download className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
