import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for SheikhGo Technologies.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        description="How SheikhGo Technologies collects, processes, and safeguards business inquiry data."
        breadcrumbLabel="Privacy Policy"
      />
      <section className="py-16 sm:py-20">
        <div className="container-wide max-w-3xl space-y-6 text-sm leading-relaxed text-brand-muted">
          <p className="text-xs text-white/60">Effective Date: December 2026</p>
          <h2 className="font-display text-xl font-bold text-white">1. Scope & Commitment</h2>
          <p>
            SheikhGo Technologies safeguards personal and corporate information submitted via{" "}
            {siteConfig.url}. We process contact submissions solely to respond to consultancy, ERP,
            AI, or SheikhGo Nexus inquiries and never sell or rent data to third parties.
          </p>
          <h2 className="font-display text-xl font-bold text-white">2. Contact & Data Rights</h2>
          <p>
            To access, update, or delete inquiry records, email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-brand-accent hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
