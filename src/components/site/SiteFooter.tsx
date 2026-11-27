import { Link } from "@tanstack/react-router";
import {
  BOOKING_URL,
  SITE_EMAIL,
  SITE_HOURS,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_HREF,
} from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A software engineering and digital marketing team in Karachi helping businesses grow
              with custom systems and measurable campaigns.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-foreground">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="transition-colors hover:text-foreground">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="transition-colors hover:text-foreground">
                  Case studies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-foreground">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-foreground">
                  Privacy policy
                </Link>
              </li>
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  Book a call
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Systems &amp; Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/services" hash="crm" className="transition-colors hover:text-foreground">
                  CRM Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  hash="orders"
                  className="transition-colors hover:text-foreground"
                >
                  Order Management
                </Link>
              </li>
              <li>
                <Link to="/services" hash="pos" className="transition-colors hover:text-foreground">
                  POS Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  hash="apartments"
                  className="transition-colors hover:text-foreground"
                >
                  Apartment Management
                </Link>
              </li>
              <li>
                <Link to="/services" hash="web" className="transition-colors hover:text-foreground">
                  Web &amp; App Development
                </Link>
              </li>
              <li>
                <Link to="/services" hash="seo" className="transition-colors hover:text-foreground">
                  SEO &amp; PPC Advertising
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  View all
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                Alfiza Glass Tower, Near Nipa Chowrangi,
                <br />
                Gulshan Block 10-A, Karachi
              </li>
              <li>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE_EMAIL}
                </a>
              </li>
              <li>
                <a href={SITE_PHONE_HREF} className="transition-colors hover:text-foreground">
                  {SITE_PHONE}
                </a>
              </li>
              <li>{SITE_HOURS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>Karachi, Pakistan · Working with teams across PK, UAE and UK</p>
        </div>
      </div>
    </footer>
  );
}
