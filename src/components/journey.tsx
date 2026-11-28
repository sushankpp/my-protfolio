import { Container } from "@/components/ui/container";
import { journeyData } from "@/data/journey";
import { Timeline } from "./journey/timeline";

export function Journey({ data = journeyData }: { data?: typeof journeyData }) {
  if (data.steps.length === 0) return null;

  return (
    <section id="journey" className="scroll-mt-24 overflow-x-clip pb-16 md:pb-24">
      <Container>
        <div className="border-t border-muted pt-8 dark:border-muted-foreground md:pt-10">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-primary">
            {data.label}
          </p>
          <h2 className="mt-2 text-[32px] font-bold text-foreground md:text-[40px]">
            {data.title}
            <span className="text-primary"> {data.titleAccent}</span>
          </h2>
          {data.intro && (
            <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">
              {data.intro}
            </p>
          )}
        </div>

        <Timeline steps={data.steps} />
      </Container>
    </section>
  );
}
