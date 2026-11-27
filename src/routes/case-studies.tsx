import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { getAllCaseStudies } from "@/data/case-studies";
import { canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — BitForge Innovations" },
      {
        name: "description",
        content:
          "Engineering and digital growth case studies from BitForge Innovations: backend fixes, multi-branch POS & orders, and SEO/PPC attribution.",
      },
      { property: "og:title", content: "Case Studies — BitForge Innovations" },
      { property: "og:url", content: canonicalUrl("/case-studies") },
      {
        property: "og:description",
        content:
          "Practical write-ups of production systems and growth pipelines we delivered — clear problem, root cause, solution, and result.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/case-studies") }],
  }),
  component: CaseStudiesIndex,
});

function CaseStudiesIndex() {
  const studies = getAllCaseStudies();

  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title="Selected engineering & growth work"
        lead="Structured write-ups of production problems and growth bottlenecks we solved — focused on the problem, root cause, implementation, and measurable outcome."
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studies.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 70}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Section>

      <FinalCta
        title="Dealing with a similar bottleneck?"
        lead="Share what's breaking or slowing down your team and we'll map out a practical fix."
      />
    </>
  );
}
