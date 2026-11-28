import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ResearchList } from "@/components/research/research-list";
import { researchData } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Papers, preprints and theses by Sushank Pandey, with abstracts, tags and links.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        label={researchData.label}
        title="All"
        accent="research."
        description={`${researchData.title} Theses, preprints and papers, each with an abstract and a way to cite it.`}
        back={{ href: "/", label: "Back home" }}
      />
      <section className="pb-16 pt-6 md:pb-24">
        <Container>
          <ResearchList papers={researchData.papers} />
        </Container>
      </section>
    </>
  );
}
