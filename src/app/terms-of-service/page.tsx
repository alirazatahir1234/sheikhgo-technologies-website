import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for SheikhGo Technologies.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Terms of Service"
        description="Terms governing the use of the SheikhGo Technologies corporate website."
        breadcrumbLabel="Terms of Service"
      />
      <section className="py-16 sm:py-20">
        <div className="container-wide max-w-3xl space-y-6 text-sm leading-relaxed text-brand-muted">
          <p className="text-xs text-white/60">Effective Date: December 2026</p>
          <h2 className="font-display text-xl font-bold text-white">1. Intellectual Property</h2>
          <p>
            All trademarks, visual identity assets, and platform materials—including SheikhGo and
            SheikhGo Nexus—belong to SheikhGo Technologies.
          </p>
          <h2 className="font-display text-xl font-bold text-white">2. Commercial Engagements</h2>
          <p>
            Software engineering services and SheikhGo Nexus licenses are governed by executed
            Master Services Agreements (MSAs) or Statements of Work (SOWs). Contact{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-brand-accent hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            for formal contracting.
          </p>
        </div>
      </section>
    </>
  );
}
