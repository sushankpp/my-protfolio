"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { ResearchPaper } from "@/data/research";
import { ResearchCard } from "./research-card";

export function ResearchList({ papers }: { papers: ResearchPaper[] }) {
  const types = useMemo(
    () => ["All", ...new Set(papers.map((p) => p.type))],
    [papers],
  );
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? papers : papers.filter((p) => p.type === active);

  return (
    <>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter research by type"
      >
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(t)}
            aria-pressed={active === t}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active === t
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {visible.map((paper) => (
          <ResearchCard key={paper.slug} paper={paper} />
        ))}
      </div>
    </>
  );
}
