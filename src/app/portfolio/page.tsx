import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, Layers } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { caseStudiesData } from "@/data/content";

export const metadata: Metadata = {
  title: "Case Studies & Production Architectures",
  description:
    "Explore enterprise architectures delivered by SheikhGo Technologies, including SheikhGo Nexus GPS telemetry, multi-branch travel ERP, and omnichannel retail POS.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Success Stories & Case Studies"
        title="Enterprise Platforms Engineered for Measurable Operational Impact"
        description="Inspect the business challenges, solution architectures, and production outcomes behind our flagship deployments."
        breadcrumbLabel="Case Studies"
      />

      <section className="py-20 sm:py-24">
        <div className="container-wide space-y-12">
          {caseStudiesData.map((study) => (
            <article key={study.slug} className="glass-card p-8 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="rounded-full border border-brand-teal/35 bg-brand-teal/10 px-3.5 py-1 text-brand-accent">
                  {study.industry}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-brand-muted">
                  Region: {study.clientRegion}
                </span>
                <span className="rounded-full bg-brand-teal px-3.5 py-1 font-bold text-brand-deep">
                  {study.metricBadge}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                {study.title}
              </h2>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-brand-muted">
                {study.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#071B22]/85 p-6">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-amber-300">
                    Business Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {study.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#071B22]/85 p-6">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-teal">
                    Solution Architecture
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {study.architecture}
                  </p>
                </div>

                <div className="rounded-2xl border border-brand-teal/35 bg-brand-teal/10 p-6">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Delivered Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-white/90">
                    {study.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                <span className="mr-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted">
                  <Layers className="h-3.5 w-3.5 text-brand-teal" />
                  Technology Stack:
                </span>
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
