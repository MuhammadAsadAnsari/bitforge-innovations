import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Building2,
  Code2,
  Cpu,
  FileText,
  Globe,
  LineChart,
  Mail,
  Megaphone,
  MonitorSmartphone,
  Palette,
  Search,
  ServerCog,
  Share2,
  Shield,
  Store,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHead, FinalCta } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { getAllCaseStudies } from "@/data/case-studies";
import { BOOKING_URL, canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BitForge Innovations — Custom Software & Digital Marketing" },
      {
        name: "description",
        content:
          "BitForge Innovations is a Karachi-based team offering custom software development, digital marketing, SEO, PPC, and CRM, POS & order systems.",
      },
      {
        property: "og:title",
        content: "BitForge Innovations — Custom Software & Digital Marketing",
      },
      { property: "og:url", content: canonicalUrl("/") },
      {
        property: "og:description",
        content:
          "Custom software, digital marketing, and smart business systems for growing companies.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
  }),
  component: Home,
});

const systems = [
  {
    hash: "crm",
    icon: Users,
    name: "CRM",
    line: "Leads, follow-ups and deal stages in one place, with the reporting your sales lead actually asks for.",
  },
  {
    hash: "orders",
    icon: Boxes,
    name: "Order Management",
    line: "From order intake to dispatch and returns, with stock counts that stay honest across channels.",
  },
  {
    hash: "pos",
    icon: Store,
    name: "POS",
    line: "Fast counter billing for retail and food, offline-tolerant, with day-close and shift reports.",
  },
  {
    hash: "apartments",
    icon: Building2,
    name: "Apartment Management",
    line: "Units, tenants, maintenance dues and complaints tracked without a WhatsApp group and a ledger book.",
  },
] as const;

const engineeringServices = [
  {
    hash: "web",
    icon: Code2,
    name: "Web Development",
    line: "Marketing sites, portals and internal dashboards.",
  },
  {
    hash: "app",
    icon: MonitorSmartphone,
    name: "App Development",
    line: "Android and iOS apps built from one codebase.",
  },
  {
    hash: "backend",
    icon: ServerCog,
    name: "Backend Development",
    line: "APIs, integrations and database design.",
  },
  {
    hash: "technical-support",
    icon: Cpu,
    name: "Technical Support",
    line: "Troubleshooting, maintenance and ongoing technical assistance.",
  },
] as const;

const marketingServices = [
  {
    hash: "seo",
    icon: Search,
    name: "SEO",
    line: "Technical fixes and content structure that ranks.",
  },
  {
    hash: "ppc",
    icon: Target,
    name: "PPC Advertising",
    line: "Google and Meta ads tied to real conversions and ROI.",
  },
  {
    hash: "social-media",
    icon: Share2,
    name: "Social Media Marketing",
    line: "Strategy, content and community management across platforms.",
  },
  {
    hash: "content-marketing",
    icon: FileText,
    name: "Content Marketing",
    line: "Blog posts, articles and content that attracts and converts.",
  },
  {
    hash: "email-marketing",
    icon: Mail,
    name: "Email Marketing",
    line: "Campaigns, sequences and newsletters that drive engagement.",
  },
  {
    hash: "branding",
    icon: Palette,
    name: "Branding & Identity",
    line: "Logo, visual identity and brand guidelines that stand out.",
  },
  {
    hash: "reputation",
    icon: Shield,
    name: "Online Reputation Management",
    line: "Monitor and protect your brand's online presence.",
  },
  {
    hash: "affiliate",
    icon: TrendingUp,
    name: "Affiliate Marketing",
    line: "Partner programs and referral systems that scale revenue.",
  },
  {
    hash: "cro",
    icon: Globe,
    name: "Conversion Rate Optimization",
    line: "Data-driven improvements to turn visitors into customers.",
  },
] as const;

function Home() {
  const featuredStudies = getAllCaseStudies();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-12 md:gap-10 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="fade-up">
            <p className="eyebrow text-primary">Software Engineering &amp; Digital Growth</p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.1] md:text-5xl">
              Custom software &amp; digital marketing for growing businesses
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              We build the systems companies run on—CRM, orders, point of sale and property
              management—and drive growth through SEO, PPC, social media, content and email
              marketing. Small team, direct communication, results you can measure.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="group">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book a call
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/services">Our services</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link to="/contact">Send a message</Link>
              </Button>
            </div>
          </div>

          <div className="fade-up grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {[
              { icon: Code2, label: "Custom Software", hash: "web" },
              { icon: Megaphone, label: "Digital Marketing", hash: "social-media" },
              { icon: Search, label: "SEO & PPC", hash: "seo" },
              { icon: Users, label: "Business Systems", hash: "crm" },
              { icon: MonitorSmartphone, label: "Web & App Dev", hash: "app" },
              { icon: Palette, label: "Brand Strategy", hash: "branding" },
            ].map((item) => (
              <Link
                key={item.label}
                to="/services"
                hash={item.hash}
                className="group flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-3 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
              >
                <item.icon
                  className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Systems */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Business systems"
            title="Systems we build"
            lead="Adapted to how your business actually operates—never forced into off-the-shelf templates."
          />
          <Button asChild variant="outline" size="sm" className="group">
            <Link to="/services" hash="crm">
              Explore systems
              <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {systems.map((s, idx) => (
            <Reveal key={s.name} delay={idx * 60}>
              <Link
                to="/services"
                hash={s.hash}
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface transition-colors group-hover:border-primary/30 group-hover:bg-accent">
                  <s.icon className="h-4.5 w-4.5 text-primary" strokeWidth={1.75} />
                </span>
                <h3 className="mt-3 font-display text-base font-semibold transition-colors group-hover:text-primary">
                  {s.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.line}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Learn more
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services (Grouped: 4 Engineering + 9 Marketing = balanced grids, zero orphans) */}
      <Section className="bg-surface">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Services"
            title="What we do day to day"
            lead="Software engineering and full-funnel digital marketing—most clients start with one piece and connect the rest as they grow."
          />
          <Button asChild variant="outline" className="group">
            <Link to="/services">
              All services
              <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 space-y-10">
          <div>
            <p className="eyebrow">Software &amp; Systems Engineering</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringServices.map((s, idx) => (
                <Reveal key={s.name} delay={idx * 50}>
                  <Link
                    to="/services"
                    hash={s.hash}
                    className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface transition-colors group-hover:border-primary/30 group-hover:bg-accent">
                      <s.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold transition-colors group-hover:text-primary">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.line}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Digital Marketing &amp; Growth</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {marketingServices.map((s, idx) => (
                <Reveal key={s.name} delay={(idx % 3) * 50}>
                  <Link
                    to="/services"
                    hash={s.hash}
                    className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface transition-colors group-hover:border-primary/30 group-hover:bg-accent">
                      <s.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold transition-colors group-hover:text-primary">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.line}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Featured Case Studies */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Proof"
            title="Selected case studies"
            lead="How we fix production bottlenecks, unify multi-branch operations, and connect ad spend to closed revenue."
          />
          <Button asChild variant="outline" size="sm" className="group">
            <Link to="/case-studies">
              All case studies
              <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredStudies.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 70}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Trust / how we work */}
      <Section className="bg-surface">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHead
              eyebrow="How we work"
              title="Predictable delivery, no surprises at invoice time"
              lead="We scope in writing before we start, ship in two-week blocks, and hand over the repository, the database and the documentation at the end."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                icon: BadgeCheck,
                t: "Fixed scope, fixed price",
                d: "You approve a written scope with a number attached. Changes are quoted separately, never absorbed silently.",
              },
              {
                icon: Users,
                t: "You talk to the builders",
                d: "No account manager relay. The developers on your project join the calls.",
              },
              {
                icon: LineChart,
                t: "Demo every two weeks",
                d: "A working build on a staging link, not a slide deck of progress percentages.",
              },
              {
                icon: Megaphone,
                t: "Transparent reporting",
                d: "Clear monthly reports on what was done, what's next, and how spend maps to results.",
              },
            ].map((i, idx) => (
              <Reveal key={i.t} delay={idx * 60}>
                <div>
                  <i.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                  <h3 className="mt-3 text-base font-semibold">{i.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
