import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { submitContactForm, type ContactFieldErrors } from "@/lib/contact-fn";
import {
  BOOKING_URL,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_HOURS,
  SITE_PHONE,
  SITE_PHONE_HREF,
  canonicalUrl,
} from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — BitForge Innovations" },
      {
        name: "description",
        content: `Get in touch with BitForge Innovations. Email ${SITE_EMAIL} or call ${SITE_PHONE}.`,
      },
      { property: "og:title", content: "Contact — BitForge Innovations" },
      { property: "og:url", content: canonicalUrl("/contact") },
      {
        property: "og:description",
        content: "Tell us about your project. We reply to every enquiry within one working day.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/contact") }],
  }),
  component: Contact,
});

function Contact() {
  const [sending, setSending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const localErrors: ContactFieldErrors = {};
    if (name.length < 2) localErrors.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      localErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      localErrors.message = "Please share a brief description (at least 10 characters).";
    }
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatus({ type: "error", text: "Please check the highlighted fields and try again." });
      return;
    }

    setSending(true);
    setFieldErrors({});
    setStatus(null);

    try {
      const result = await submitContactForm({
        data: { name, email, ...(topic ? { topic } : {}), message },
      });

      if (result.ok) {
        form.reset();
        setStatus({ type: "success", text: result.message });
        toast.success("Message received", { description: result.message });
      } else {
        setFieldErrors(result.fieldErrors ?? {});
        setStatus({ type: "error", text: result.formError });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Something went wrong sending your enquiry. Please email ${SITE_EMAIL} directly.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you're trying to fix"
        lead="A short description of your current process or growth goal is more useful than a formal brief. We read every message and reply within one working day."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <h2 className="font-display text-lg font-semibold">Send an enquiry</h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  />
                  {fieldErrors.name ? (
                    <p id="name-error" className="text-xs text-destructive">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  />
                  {fieldErrors.email ? (
                    <p id="email-error" className="text-xs text-destructive">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="topic">What do you need help with?</Label>
                <select
                  id="topic"
                  name="topic"
                  defaultValue="Custom Software / Business System"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="Custom Software / Business System">
                    Custom Software / Business System (CRM, POS, Orders, Apartments)
                  </option>
                  <option value="Web or Mobile App Development">
                    Web or Mobile App Development
                  </option>
                  <option value="Digital Marketing & SEO / PPC">
                    Digital Marketing, SEO &amp; PPC Growth
                  </option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="What does your team do today, and where does it slow down?"
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "message-error" : undefined}
                />
                {fieldErrors.message ? (
                  <p id="message-error" className="text-xs text-destructive">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              <div aria-live="polite" className="mt-5">
                {status ? (
                  <div
                    className={`flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-600/30 bg-emerald-50 text-emerald-950"
                        : "border-destructive/40 bg-destructive/5 text-destructive"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p>{status.text}</p>
                      {status.type === "error" ? (
                        <p className="mt-1 text-xs">
                          Direct backup:{" "}
                          <a href={`mailto:${SITE_EMAIL}`} className="font-medium underline">
                            {SITE_EMAIL}
                          </a>
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>

              <Button type="submit" size="lg" className="group mt-6" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
                {!sending ? (
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                ) : null}
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                We use your details only to reply to this enquiry.
              </p>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-card">
                <h2 className="font-display text-lg font-semibold">Prefer a live conversation?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Book a 15-minute introductory call. No preparation needed — just tell us what your
                  business does and where things slow down.
                </p>
                <Button asChild size="lg" className="group mt-4 w-full">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Book a call
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>

              <ul className="mt-6 space-y-5">
                {[
                  {
                    icon: MapPin,
                    k: "Office",
                    v: SITE_ADDRESS,
                  },
                  {
                    icon: Mail,
                    k: "Email",
                    v: SITE_EMAIL,
                    href: `mailto:${SITE_EMAIL}`,
                  },
                  {
                    icon: Phone,
                    k: "Phone",
                    v: SITE_PHONE,
                    href: SITE_PHONE_HREF,
                  },
                  {
                    icon: Clock,
                    k: "Hours",
                    v: SITE_HOURS,
                  },
                ].map((c) => (
                  <li key={c.k} className="flex gap-4">
                    <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                    <div>
                      <p className="text-sm font-semibold">{c.k}</p>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {c.v}
                        </a>
                      ) : (
                        <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                          {c.v}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-muted-foreground">
                Karachi, Pakistan · Working with teams across PK, UAE and UK
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
