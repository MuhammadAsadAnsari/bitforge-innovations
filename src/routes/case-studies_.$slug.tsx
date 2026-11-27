import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CaseStudyContent } from "@/components/case-studies/CaseStudyContent";
import { FinalCta, Section } from "@/components/site/Section";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { OG_IMAGE_URL, SITE_NAME, SITE_URL, canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/case-studies_/$slug")({
  loader: ({ params }) => {
    const study = getCaseStudyBySlug(params.slug);
    if (!study) {
      throw notFound();
    }
    return { study };
  },
  head: ({ loaderData }) => {
    const study = loaderData?.study;
    if (!study) {
      return { meta: [{ title: "Case Study — BitForge Innovations" }] };
    }

    const pageUrl = canonicalUrl(`/case-studies/${study.slug}`);
    const imageUrl = study.image ? `${SITE_URL}${study.image}` : OG_IMAGE_URL;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: study.title,
      description: study.description,
      image: imageUrl,
      mainEntityOfPage: pageUrl,
      author: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
      },
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: canonicalUrl("/case-studies"),
        },
        { "@type": "ListItem", position: 3, name: study.title, item: pageUrl },
      ],
    };

    return {
      meta: [
        { title: `${study.title} — Case Study | BitForge Innovations` },
        { name: "description", content: study.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: pageUrl },
        { property: "og:title", content: `${study.title} — Case Study` },
        { property: "og:description", content: study.description },
        { property: "og:image", content: imageUrl },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleSchema) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      ],
    };
  },
  component: CaseStudyDetail,
});

function CaseStudyDetail() {
  const { study } = Route.useLoaderData();

  return (
    <>
      <Section>
        <div className="mx-auto max-w-3xl">
          <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/case-studies" className="transition-colors hover:text-foreground">
                  Case studies
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground" aria-current="page">
                {study.title}
              </li>
            </ol>
          </nav>
        </div>

        <CaseStudyContent study={study} />

        <div className="mx-auto mt-12 max-w-3xl border-t border-border pt-6">
          <Link
            to="/case-studies"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            All case studies
          </Link>
        </div>
      </Section>

      <FinalCta
        title="Need help fixing a similar production or growth issue?"
        lead="Book a 15-minute call or send us a short note on what your team is running into."
      />
    </>
  );
}
