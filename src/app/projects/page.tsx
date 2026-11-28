import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectFilters } from "@/components/projects/project-filters";
import { projectData } from "@/data/project";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Everything Sushank Pandey has built: streaming platforms, web apps and developer tools.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const { projects } = projectData;
  const shipped = projects.filter(
    (p) => p.status === "Live" || p.status === "Completed",
  ).length;

  const stats = [
    { value: projects.length, label: "Projects" },
    { value: new Set(projects.flatMap((p) => p.tags)).size, label: "Technologies" },
    { value: shipped, label: "Shipped" },
  ];

  return (
    <>
      <PageHeader
        label={projectData.label}
        title="All"
        accent="projects."
        description="Full-stack platforms, web apps and tools. Filter by category or open the source on GitHub."
        back={{ href: "/", label: "Back home" }}
      />
      <section className="py-10 md:py-14">
        <Container>
          <dl className="mb-10 grid max-w-md grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card px-4 py-3"
              >
                <dd className="text-2xl font-bold text-foreground">{s.value}</dd>
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
          <ProjectFilters projects={projects} />
        </Container>
      </section>
    </>
  );
}
