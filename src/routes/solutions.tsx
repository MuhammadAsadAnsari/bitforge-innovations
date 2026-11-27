import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, Section, FinalCta } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { BOOKING_URL, canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Common Business Scenarios | BitForge Innovations" },
      {
        name: "description",
        content:
          "How our systems and growth campaigns solve bottlenecks for distributors, retail chains, building societies, service firms and online brands.",
      },
      { property: "og:title", content: "Solutions — BitForge Innovations" },
      { property: "og:url", content: canonicalUrl("/solutions") },
      {
        property: "og:description",
        content:
          "Five common business scenarios showing where custom software and integrated marketing pay for themselves.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/solutions") }],
  }),
  component: Solutions,
});

const scenarios = [
  {
    sector: "Distribution & wholesale",
    title: "Three sales channels, one stock figure",
    situation:
      "A distributor selling through a shop counter, a WhatsApp order line and an online store usually counts stock once a week in a spreadsheet, so online orders get taken for items already sold at the counter.",
    approach:
      "We put every channel through one order management system. Stock is reserved the moment an order is confirmed, and the counter, WhatsApp desk and website all read the same inventory figure.",
    outcome:
      "Cancellations from out-of-stock orders fall close to zero, and the weekly stock count becomes a quick verification instead of a surprise.",
  },
  {
    sector: "Retail & food outlets",
    title: "Four branches, one closing report",
    situation:
      "A café or retail group with four locations often sees sales only after each manager sends a photo of the day's register total. Comparing branches or spotting cash shortfalls waits until month-end.",
    approach:
      "We deploy our POS at every counter with offline support, shift open and close, and a single owner dashboard. Cash variance is calculated at close, per shift, per cashier.",
    outcome:
      "Daily numbers become available the same night without anyone sending a message, and unexplained cash differences are caught immediately.",
  },
  {
    sector: "Property & building societies",
    title: "Maintenance dues that don't start arguments",
    situation:
      "A residential building of around 120 units often tracks maintenance charges in a paper register. Reminders go out on WhatsApp, receipts are handwritten, and every quarter brings a dispute about who paid.",
    approach:
      "We set up an apartment management system with a per-unit ledger, automated monthly billing, digital receipts, and a complaint ticket flow with assignment and closure tracking.",
    outcome:
      "Arrears stay visible per unit at any time, receipts are searchable, and the committee spends meetings on decisions rather than reconciliation.",
  },
  {
    sector: "Service businesses",
    title: "Leads that stop falling through the cracks",
    situation:
      "A commercial firm typically receives enquiries through a website form, Meta ads and direct calls. Follow-up depends on whoever picks up, and there is no record of what was quoted.",
    approach:
      "We build a CRM around the actual sales stages, connect web forms and ad platforms directly into it, and add automated follow-up reminders with quotation history per contact.",
    outcome:
      "Every enquiry gets an owner and a next-action date, and leadership can see which marketing channel produces revenue rather than just clicks.",
  },
  {
    sector: "Multi-channel e-commerce & growth",
    title: "Ad spend tied to real orders, not vanity clicks",
    situation:
      "Growing brands often run Google and Meta ads while an external agency reports impressions and clicks—with no visibility into repeat orders, email retention, or which landing page actually converts.",
    approach:
      "We combine server-side conversion tracking, fast campaign landing pages, SEO structure, and segmented email retention flows connected straight to your order database.",
    outcome:
      "Marketing budget shifts toward campaigns with proven customer acquisition cost, while automated email sequences lift repeat purchases without extra ad spend.",
  },
];

function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Where custom software and marketing pay for themselves"
        lead="We look at where leads, inventory, or cash get lost between tools and people—then put connected systems and measurable campaigns in that gap."
      />

      <Section>
        <div className="space-y-14">
          {scenarios.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <article className="grid gap-8 border-b border-border pb-14 last:border-0 last:pb-0 md:grid-cols-[210px_1fr]">
                <div>
                  <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">{s.sector}</p>
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold md:text-2xl">{s.title}</h2>
                  <div className="mt-5 grid gap-6 sm:grid-cols-3">
                    {[
                      { k: "The situation", v: s.situation },
                      { k: "How we solve it", v: s.approach },
                      { k: "Expected result", v: s.outcome },
                    ].map((b) => (
                      <div key={b.k}>
                        <h3 className="eyebrow">{b.k}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold">
              Not sure which of these is closest to your situation?
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Describe your current process in a few lines, who does what, and where it slows down.
              We'll tell you honestly whether custom software is worth it, or whether an existing
              tool would do the job cheaper.
            </p>
          </div>
          <Button asChild size="lg" className="group">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Talk it through
              <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
