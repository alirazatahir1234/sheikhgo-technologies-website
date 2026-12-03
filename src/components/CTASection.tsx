import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/siteConfig";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappMessage?: string;
}

export default function CTASection({
  title = "Let's Build Something Intelligent Together.",
  description = "Share your operational challenges, enterprise ERP goals, or AI roadmap. Our principal solution architects will craft a clear blueprint and transparent delivery plan.",
  primaryLabel = "Book a Free Consultation",
  primaryHref = "/contact",
  whatsappMessage,
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-3xl border border-brand-teal/30 bg-gradient-to-br from-[#0E3A45] via-[#092933] to-[#071B22] px-6 py-14 text-white shadow-elevated sm:px-14 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-brand-teal/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
                Architecture & AI Consultation
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">{description}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={primaryHref} className="btn-primary">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <MessageSquare className="h-4 w-4 text-brand-teal" />
                Direct WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
