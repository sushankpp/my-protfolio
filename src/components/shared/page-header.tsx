import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

interface PageHeaderProps {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  back?: { href: string; label: string };
}

/** Shared header for standalone pages: back link, label, big title, intro. */
export function PageHeader({
  label,
  title,
  accent,
  description,
  back,
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-muted dark:border-muted-foreground">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
      />
      <Container className="py-12 md:py-16">
        {back && (
          <Link
            href={back.href}
            className="group mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            {back.label}
          </Link>
        )}
        <p className="text-xs font-semibold uppercase tracking-[2px] text-primary">
          {label}
        </p>
        <h1 className="mt-2 text-balance text-[34px] font-bold leading-tight text-foreground md:text-[48px]">
          {title}
          {accent && <span className="text-primary"> {accent}</span>}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </Container>
    </header>
  );
}
