export type JourneyKind = "school" | "college" | "work" | "now";

export interface JourneyStep {
  kind: JourneyKind;
  period: string;
  title: string;
  place: string;
  location?: string;
  description?: string;
  tags: string[];
}

export const journeyData = {
  label: "My journey",
  title: "The path",
  titleAccent: "so far.",
  intro:
    "From a school classroom in Kathmandu to shipping full-stack products. Every step added something I still use today.",
  steps: [
    {
      kind: "school",
      period: "Apr 2006 – Apr 2019",
      title: "SEE",
      place: "Gyanmandir Secondary English School",
      location: "Kathmandu",
      description:
        "Thirteen years of school, finishing with the Secondary Education Examination. This is where curiosity about computers started.",
      tags: ["Foundations"],
    },
    {
      kind: "school",
      period: "Sep 2019 – Aug 2021",
      title: "Science (Physical)",
      place: "Xavier International College",
      location: "Kathmandu",
      description:
        "Higher secondary in the Physical Science stream, building the maths and problem-solving habits that programming later made use of.",
      tags: ["Mathematics", "Physics"],
    },
    {
      kind: "college",
      period: "Feb 2022 – Sep 2026",
      title: "Bachelor in Computer Application",
      place: "St. Lawrence College",
      location: "Kathmandu",
      description:
        "Learned to build for the web, from HTML, CSS and JavaScript to PHP, Laravel, Go and MySQL. Shipped a Student Management System, Symphonia and Cinematra along the way.",
      tags: ["PHP", "Laravel", "Go", "MySQL"],
    },
    {
      kind: "work",
      period: "Oct 2024 – Apr 2026",
      title: "Junior Frontend Developer",
      place: "LastDoor Solutions Pvt. Ltd",
      location: "Kathmandu",
      description:
        "Built WordPress sites with ACF blocks and sharpened my HTML, CSS and JavaScript through hands-on client projects.",
      tags: ["WordPress", "ACF", "HTML", "CSS", "JavaScript"],
    },
    {
      kind: "now",
      period: "Now",
      title: "Full-stack developer",
      place: "Open to collaborate",
      location: "Kathmandu, Nepal",
      description:
        "Graduated and building with Next.js, TypeScript, Go and PostgreSQL. Looking for clients and teams to build something good with.",
      tags: ["Next.js", "TypeScript", "Go", "PostgreSQL"],
    },
  ] satisfies JourneyStep[],
};
