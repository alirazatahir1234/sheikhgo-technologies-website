import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for SheikhGo Technologies.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Cookie Policy"
        description="Overview of strictly necessary technical storage used on sheikhgo.com."
        breadcrumbLabel="Cookie Policy"
      />
      <section className="py-16 sm:py-20">
        <div className="container-wide max-w-3xl space-y-6 text-sm leading-relaxed text-brand-muted">
          <p className="text-xs text-white/60">Effective Date: December 2026</p>
          <p>
            SheikhGo Technologies operates with a privacy-first architecture and does not deploy
            third-party advertising trackers. Only strictly necessary routing and anti-abuse
            mechanisms are used. Inquiries:{" "}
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
