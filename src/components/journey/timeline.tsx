"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  GraduationCap,
  School,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { JourneyKind, JourneyStep } from "@/data/journey";

const kindMeta: Record<JourneyKind, { icon: LucideIcon; label: string }> = {
  school: { icon: School, label: "School" },
  college: { icon: GraduationCap, label: "College" },
  work: { icon: Briefcase, label: "Work" },
  now: { icon: Sparkles, label: "Today" },
};

// Fraction of the viewport height where the "reading line" sits.
const READ_LINE = 0.75;

function Step({
  step,
  index,
  shown,
}: {
  step: JourneyStep;
  index: number;
  shown: boolean;
}) {
  const { icon: Icon, label } = kindMeta[step.kind];
  const left = index % 2 === 0;
  const isNow = step.kind === "now";

  return (
    <li
      data-step
      className="relative grid grid-cols-[40px_1fr] gap-x-5 md:grid-cols-[1fr_56px_1fr] md:gap-x-0 md:pb-14 md:last:pb-0"
    >
      {/* Node on the pipeline */}
      <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
        <span
          className={cn(
            "relative z-10 flex size-10 items-center justify-center rounded-full border-2 bg-background transition-all duration-500 md:size-12",
            shown
              ? "scale-100 border-primary text-primary opacity-100"
              : "scale-50 border-border text-muted-foreground opacity-0",
            "motion-reduce:scale-100 motion-reduce:opacity-100",
            shown && isNow && "bg-primary text-primary-foreground",
          )}
        >
          {shown && isNow && (
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/40 motion-reduce:hidden" />
          )}
          <Icon className="relative size-4 md:size-5" />
        </span>
      </div>

      {/* Branch from the pipeline to the card (desktop) */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-5 hidden h-px w-[52px] origin-center bg-primary/40 transition-transform duration-500 delay-200 md:top-6 md:block",
          left
            ? "left-[calc(50%-76px)] origin-right"
            : "left-[calc(50%+24px)] origin-left",
          shown ? "scale-x-100" : "scale-x-0",
        )}
      />

      {/* Card */}
      <div
        className={cn(
          "col-start-2 row-start-1",
          left ? "md:col-start-1 md:pr-12" : "md:col-start-3 md:pl-12",
        )}
      >
        <article
          className={cn(
            "rounded-2xl border border-border bg-card p-5 transition-all duration-700 ease-out hover:border-primary/60 md:p-6",
            shown
              ? "translate-x-0 opacity-100"
              : cn(
                  "opacity-0",
                  left ? "md:-translate-x-10" : "md:translate-x-10",
                  "translate-y-6 md:translate-y-0",
                ),
            "motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
          )}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-primary/50 px-2.5 py-0.5 font-medium text-primary">
              {label}
            </span>
            {step.period && (
              <span className="font-mono text-muted-foreground">
                {step.period}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground md:text-xl">
            {step.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary">
            {step.place}
            {step.location && (
              <span className="font-normal text-muted-foreground">
                {" "}
                · {step.location}
              </span>
            )}
          </p>

          {step.description && (
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          )}

          {step.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {step.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border/60 bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </li>
  );
}

export function Timeline({ steps }: { steps: JourneyStep[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const list = listRef.current;
      const fill = fillRef.current;
      if (!list || !fill) return;
      const rect = list.getBoundingClientRect();
      const reached = window.innerHeight * READ_LINE - rect.top;
      const p = Math.min(1, Math.max(0, reached / rect.height));
      fill.style.height = `${p * 100}%`;

      // Reveal every step whose top has passed the reading line, even if it
      // was skipped by a fast scroll or anchor jump.
      const line = window.innerHeight * READ_LINE;
      let count = 0;
      list.querySelectorAll("[data-step]").forEach((el) => {
        if (el.getBoundingClientRect().top < line) count += 1;
      });
      setReached((prev) => Math.max(prev, count));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol
      ref={listRef}
      className="relative mt-12 space-y-10 md:mt-16 md:space-y-0"
    >
      {/* Track, then the fill that grows with scroll */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-border md:left-1/2"
      />
      <span
        ref={fillRef}
        aria-hidden="true"
        style={{ height: 0 }}
        className="absolute left-5 top-0 w-0.5 -translate-x-1/2 rounded-full bg-primary md:left-1/2"
      />

      {steps.map((step, i) => (
        <Step key={step.title} step={step} index={i} shown={i < reached} />
      ))}
    </ol>
  );
}
