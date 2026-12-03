import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight, Globe2, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import { servicesCatalog, productsCatalog } from "@/lib/constants/companyData";
import BrandLogo from "@/components/common/BrandLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-brand-teal/20 bg-[#041116] text-brand-muted">
      {/* Subtle top glow line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-teal/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-teal/5 blur-3xl"
      />

      <div className="container-wide relative z-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-block">
              <BrandLogo size="lg" />
            </Link>

            <p className="mt-4 font-display text-sm font-semibold text-brand-accent">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-muted">
              {siteConfig.description} Delivering architected enterprise software, applied AI, and{" "}
              <Link
                href="/products#sheikhgo-nexus"
                className="font-semibold text-white hover:text-brand-teal"
              >
                SheikhGo Nexus
              </Link>{" "}
              fleet intelligence globally.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.regions.map((r) => (
                <span
                  key={r.code}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/85"
                >
                  <Globe2 className="h-3 w-3 text-brand-teal" />
                  {r.label}
                </span>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesCatalog.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-brand-accent"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Company Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productsCatalog.map((prod) => (
                <li key={prod.id}>
                  <Link
                    href={`/products#${prod.id}`}
                    className={
                      prod.isFlagship
                        ? "inline-flex items-center gap-1 font-semibold text-brand-teal hover:text-brand-accent"
                        : "transition-colors hover:text-brand-accent"
                    }
                  >
                    {prod.name}
                    {prod.isFlagship && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-brand-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition-colors hover:text-brand-accent">
                  Leadership & Team
                </Link>
              </li>
              <li>
                <Link href="/careers" className="transition-colors hover:text-brand-accent">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/industries" className="transition-colors hover:text-brand-accent">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition-colors hover:text-brand-accent">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-brand-accent">
                  Engineering Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Desk & HQ */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Global Desk & HQ
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span className="leading-relaxed">
                  {siteConfig.address.street}, {siteConfig.address.city}{" "}
                  {siteConfig.address.postalCode}, {siteConfig.address.country}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-teal" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-brand-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-teal" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-accent"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link href="/contact" className="btn-primary !py-2.5 !text-xs">
                Book a Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light !py-2.5 !text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5 text-brand-teal" />
                WhatsApp Architecture Desk
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-muted sm:flex-row">
          <p>© {currentYear} SheikhGo Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-brand-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
