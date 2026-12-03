import React from "react";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Globe2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us — Book a Free Consultation",
  description:
    "Contact SheikhGo Technologies for AI & Machine Learning solutions, custom enterprise software, ERP systems, or a live SheikhGo Nexus demo.",
};

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.country}`
  );

  return (
    <>
      <PageHeader
        eyebrow="Contact & Consultation Desk"
        title="Let's Build Something Intelligent Together."
        description="Whether scoping a multi-tenant ERP, deploying AI workflows, or scheduling a SheikhGo Nexus demo, our principal solution architects respond within one business day."
        breadcrumbLabel="Contact"
      />

      <section className="py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Contact Channels & Verified HQ */}
          <div className="space-y-7 lg:col-span-5">
            <div>
              <span className="section-eyebrow">Direct Channels</span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                International Consulting Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                Serving enterprise clients across the UAE, Saudi Arabia, Germany & Europe, and
                Pakistan.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-brand-teal/40 bg-brand-teal/10 p-5 transition-all hover:border-brand-teal hover:bg-brand-teal/15"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-brand-deep shadow-glow">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    WhatsApp Business Consultation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-accent">
                    {siteConfig.whatsappDisplay}
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Direct line for architecture discovery & SheikhGo Nexus demos
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#08212A]/80 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-teal/30 bg-[#071B22] text-brand-teal">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">Email Desk</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-0.5 block text-sm font-medium text-brand-accent hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                  <p className="mt-1 text-xs text-brand-muted">
                    For RFPs, Business Requirement Documents (BRDs), and enterprise partnerships
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#08212A]/80 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-teal/30 bg-[#071B22] text-brand-teal">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      Engineering Headquarters (Verified)
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                      {siteConfig.address.street}, {siteConfig.address.city}{" "}
                      {siteConfig.address.postalCode}, {siteConfig.address.country}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours & Regional Overlap */}
            <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#071B22]/90 p-5 text-xs text-brand-muted">
              <p className="flex items-center gap-2 font-semibold text-white">
                <Clock className="h-4 w-4 text-brand-teal" />
                Hours: Monday – Saturday, 09:00 – 19:00 (PKT / GST overlap)
              </p>
              <p className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-brand-teal" />
                Consultations scheduled across GST (UAE/KSA), CET (Europe), and PKT.
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-teal" />
                Direct Line: {siteConfig.whatsappDisplay}
              </p>
            </div>
          </div>

          {/* Enquiry & Consultation Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-white">
                Project & Consultation Brief
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                Complete the enquiry form below and a principal solution architect will review your
                brief prior to our consultation call.
              </p>
              <div className="mt-6">
                <ContactForm submitLabel="Start Your Project" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
