import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, FinalCta } from "@/components/site/Section";
import { SITE_EMAIL, SITE_NAME, canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — BitForge Innovations" },
      {
        name: "description",
        content: `How ${SITE_NAME} handles contact form enquiries and website data.`,
      },
      { property: "og:title", content: "Privacy Policy — BitForge Innovations" },
      { property: "og:url", content: canonicalUrl("/privacy") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/privacy") }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lead="Plain-language summary of what information we collect when you contact us and how we handle it."
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              1. Information you send us
            </h2>
            <p className="mt-2">
              When you submit the contact form, we collect your name, email address, enquiry topic,
              and message solely so our team can respond to your request. We do not sell, rent, or
              share your contact details with third-party data brokers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              2. Call scheduling
            </h2>
            <p className="mt-2">
              If you choose to book an introductory call, you are directed to Cal.com, where your
              name, email, and chosen time slot are processed according to Cal.com's privacy terms
              for scheduling our meeting.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              3. Data retention &amp; contact
            </h2>
            <p className="mt-2">
              You can request deletion or an update to any enquiry correspondence at any time by
              emailing{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-primary hover:underline">
                {SITE_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
