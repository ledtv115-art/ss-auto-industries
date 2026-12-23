import { MapPin, MessageSquareText, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, PRODUCT_CATEGORIES, getWhatsAppUrl } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-steel-300 border-t border-steel-400/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-5 text-sm leading-relaxed text-steel-400 max-w-sm">
              SS Auto Industries – Precision Tractor Parts Manufacturing.
              Serving tractor manufacturers, agricultural machinery businesses,
              distributors, and dealers from Ludhiana, Punjab.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                aria-label="Call SS Auto Industries"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 border border-steel-400/20 text-steel-200 hover:bg-accent-500 hover:border-accent-500 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp SS Auto Industries"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 border border-steel-400/20 text-steel-200 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-colors"
              >
                <MessageSquareText className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 border border-steel-400/20 text-steel-200 hover:bg-accent-500 hover:border-accent-500 hover:text-white transition-colors"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-steel-400 hover:text-accent-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product categories */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-4">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((item) => (
                <li key={item.id}>
                  <a
                    href="#products"
                    className="text-steel-400 hover:text-accent-400 transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact block */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-4">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-steel-400">
              <p className="leading-relaxed">
                {COMPANY.addressLine1}
                <br />
                {COMPANY.addressLine2}
              </p>
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="block font-mono text-white hover:text-accent-400 transition-colors"
              >
                {COMPANY.phoneDisplay}
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center text-xs font-mono uppercase tracking-[0.18em] text-accent-400 hover:text-accent-200 transition-colors pt-1"
              >
                Request Quotation →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-steel-400/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-500">
          <p>
            © {year} {COMPANY.name} – {COMPANY.tagline}.
          </p>
          <p className="font-mono uppercase tracking-[0.16em] text-[10px] text-steel-500">
            Ludhiana · Punjab · India
          </p>
        </div>
      </div>
    </footer>
  );
}
