import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const engineeringLinks = [
  { hash: "web", label: "Web Development" },
  { hash: "app", label: "App Development" },
  { hash: "backend", label: "Backend Development" },
  { hash: "technical-support", label: "Technical Support" },
  { hash: "crm", label: "CRM Systems" },
  { hash: "orders", label: "Order Management" },
  { hash: "pos", label: "POS Systems" },
  { hash: "apartments", label: "Apartment Management" },
] as const;

const marketingLinks = [
  { hash: "seo", label: "SEO" },
  { hash: "ppc", label: "PPC Advertising" },
  { hash: "social-media", label: "Social Media Marketing" },
  { hash: "content-marketing", label: "Content Marketing" },
  { hash: "email-marketing", label: "Email Marketing" },
  { hash: "branding", label: "Branding & Identity" },
  { hash: "reputation", label: "Online Reputation" },
  { hash: "affiliate", label: "Affiliate Marketing" },
  { hash: "cro", label: "Conversion Optimization" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setOpen(false);
      }
    }
    function onPointerDown(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.to}
                ref={dropdownRef}
                className="relative flex items-center gap-0.5"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setServicesOpen(false);
                  }
                }}
              >
                <Link
                  to={item.to}
                  activeOptions={{ exact: false }}
                  activeProps={{ className: "text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  onClick={() => setServicesOpen(false)}
                  className="text-sm font-medium transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Services menu"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls="desktop-services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      servicesOpen && "rotate-180",
                    )}
                  />
                </button>

                <div
                  id="desktop-services-menu"
                  className={cn(
                    "absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-2 transition-[opacity,transform] duration-200 ease-out",
                    servicesOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0",
                  )}
                >
                  <div className="rounded-lg border border-border bg-card p-5 shadow-lift">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="eyebrow px-2 pb-2">Software &amp; Systems</p>
                        <div className="grid gap-0.5">
                          {engineeringLinks.map((s) => (
                            <Link
                              key={s.hash}
                              to="/services"
                              hash={s.hash}
                              tabIndex={servicesOpen ? 0 : -1}
                              onClick={() => setServicesOpen(false)}
                              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                            >
                              {s.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="eyebrow px-2 pb-2">Digital Marketing &amp; Growth</p>
                        <div className="grid gap-0.5">
                          {marketingLinks.map((s) => (
                            <Link
                              key={s.hash}
                              to="/services"
                              hash={s.hash}
                              tabIndex={servicesOpen ? 0 : -1}
                              onClick={() => setServicesOpen(false)}
                              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                            >
                              {s.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <Link
                        to="/services"
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={() => setServicesOpen(false)}
                        className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        View all services &amp; systems
                        <span className="transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                      <Link
                        to="/solutions"
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        Industry scenarios
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="text-sm font-medium transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border transition-colors hover:bg-surface md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={cn(
          "grid border-t border-border bg-background transition-[grid-template-rows,opacity] duration-200 ease-out md:hidden",
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] border-t-0 opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                tabIndex={open ? 0 : -1}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary font-semibold" }}
                inactiveProps={{ className: "text-foreground font-medium" }}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-sm transition-colors last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <details className="border-b border-border py-3">
              <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
                Browse Services &amp; Systems
              </summary>
              <div className="mt-3 space-y-3 pb-2">
                <div>
                  <p className="eyebrow px-2 pb-1">Software &amp; Systems</p>
                  <div className="grid grid-cols-2 gap-1">
                    {engineeringLinks.map((s) => (
                      <Link
                        key={s.hash}
                        to="/services"
                        hash={s.hash}
                        tabIndex={open ? 0 : -1}
                        onClick={() => setOpen(false)}
                        className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow px-2 pb-1">Digital Marketing</p>
                  <div className="grid grid-cols-2 gap-1">
                    {marketingLinks.map((s) => (
                      <Link
                        key={s.hash}
                        to="/services"
                        hash={s.hash}
                        tabIndex={open ? 0 : -1}
                        onClick={() => setOpen(false)}
                        className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </details>
            <Button asChild className="my-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
              >
                Book a call
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
