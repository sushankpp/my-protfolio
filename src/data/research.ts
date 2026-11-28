export type PaperType = "Thesis" | "Preprint" | "Conference" | "Journal";

export interface ResearchPaper {
  slug: string;
  title: string;
  authors: string[];
  affiliation?: string;
  description?: string;
  /** Optional longer abstract, one string per paragraph. Falls back to `description`. */
  abstract?: string[];
  type: PaperType;
  date: string; // e.g. "Apr 2024"
  tags: string[];
  paperUrl?: string;
  pdfUrl?: string;
  latest?: boolean;
}

export interface ResearchSection {
  label: string;
  title: string;
  link: string;
  papers: ResearchPaper[];
}

export const researchData: ResearchSection = {
  label: "Research",
  title: "Questions worth following.",
  link: "/research",
  papers: [
    {
      slug: "thesis-paper",
      title: "Replace with your paper title",
      authors: ["Alex Morgan", "Priya Shah"],
      affiliation: "University research project",
      description:
        "A study of how interfaces can make uncertain information easier to understand and act on.",
      type: "Thesis",
      date: "Apr 2024",
      tags: ["HCI", "Climate", "Interfaces"],
      paperUrl: "#",
      pdfUrl: "#",
      latest: true,
    },
    {
      slug: "preprint-paper",
      title: "Replace with your paper title",
      authors: ["Alex Morgan", "Sam Lee"],
      affiliation: "Independent preprint",
      description:
        "A practical exploration of retrieval strategies for domain-specific question answering on modest hardware.",
      type: "Preprint",
      date: "Nov 2023",
      tags: ["ML Systems", "NLP"],
      paperUrl: "#",
    },
  ],
};

