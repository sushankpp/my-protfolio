import { ArrowUpRight } from "lucide-react";
import { Container } from "./ui/container";
import { researchData } from "@/data/research";
import { ResearchCard } from "./research/research-card";

export default function Research({
  data = researchData,
}: {
  data?: typeof researchData;
}) {
  if (data.papers.length === 0) return null;

  return (
    <section className="pb-16 md:pb-24" id="research">
      <Container>
        <div className="border-t border-muted dark:border-muted-foreground pt-8 md:pt-10 flex flex-col gap-4 md:flex-row md:justify-between md:items-center mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[2px] text-primary">
              {data.label}
            </p>
            <h2 className="text-[24px] font-normal text-foreground md:text-[32px] mt-2">
              {data.title}
            </h2>
          </div>
          <a
            href={data.link}
            className="text-[14px] font-medium text-muted-foreground relative md:text-base flex items-end after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-primary transition-colors"
          >
            View all research <ArrowUpRight className="size-4 ml-1" />
          </a>
        </div>

        <div>
          {data.papers.map((paper) => (
            <ResearchCard key={paper.slug} paper={paper} />
          ))}
        </div>
      </Container>
    </section>
  );
}
