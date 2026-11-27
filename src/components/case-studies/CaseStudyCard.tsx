import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/data/case-studies";

type CaseStudyCardProps = {
  study: Pick<CaseStudy, "slug" | "title" | "description" | "tag" | "metric">;
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card">
      <Badge variant="secondary" className="w-fit font-normal">
        {study.tag}
      </Badge>
      <h2 className="mt-4 font-display text-lg font-semibold leading-snug">
        <Link
          to="/case-studies/$slug"
          params={{ slug: study.slug }}
          className="text-foreground transition-colors group-hover:text-primary"
        >
          {study.title}
        </Link>
      </h2>
      <p className="mt-2 font-mono text-xs text-primary">{study.metric}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {study.description}
      </p>
      <Link
        to="/case-studies/$slug"
        params={{ slug: study.slug }}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        Read case study
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
