"use client";

import React from "react";
import { Mail, MapPin, MessageSquare, Sparkles } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function HomeContactSection() {
  return (
    <section
      id="contact-consultation"
      className="relative overflow-hidden border-t border-white/10 bg-brand-deep py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-brand-teal/15 blur-3xl"
      />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              Free Architecture Consultation
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Let&apos;s Build Something{" "}
              <span className="text-gradient-teal">Intelligent Together.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Share your software requirements, AI automation goals, or fleet ERP scope. A principal
              solution architect will respond within one business day with actionable next steps.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-brand-teal/35 bg-brand-teal/10 p-4 transition-colors hover:bg-brand-teal/15"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-brand-deep">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    Direct WhatsApp Consultation
                  </p>
                  <p className="text-xs font-semibold text-brand-accent">
                    {siteConfig.whatsappDisplay}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#08212A]/75 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-teal/30 bg-[#071B22] text-brand-teal">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">Enterprise Email Desk</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-xs text-brand-muted hover:text-brand-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#08212A]/75 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-teal/30 bg-[#071B22] text-brand-teal">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">Engineering HQ</p>
                  <p className="text-xs leading-relaxed text-brand-muted">
                    {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-10">
              <ContactForm submitLabel="Start Your Project" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
