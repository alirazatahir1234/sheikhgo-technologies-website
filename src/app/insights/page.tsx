import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { insightsData } from "@/data/content";

export const metadata: Metadata = {
  title: "Insights & Engineering Perspectives",
  description:
    "Technical perspectives on multi-tenant ERP architecture, GT06 GPS telemetry ingestion, and pragmatic enterprise AI by SheikhGo Technologies.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering Perspectives & Insights"
        title="Architectural Blueprints From the SheikhGo Engineering Practice"
        description="Practical engineering lessons from building multi-tenant ERPs, high-concurrency IoT telemetry pipelines, and enterprise cloud platforms."
        breadcrumbLabel="Insights"
      />

      <section className="py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {insightsData.map((article) => (
            <article
              key={article.slug}
              className="glass-card flex flex-col justify-between p-8"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full border border-brand-teal/35 bg-brand-teal/10 px-3 py-1 text-brand-accent">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand-muted">
                    <Clock className="h-3.5 w-3.5 text-brand-teal" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-white">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors hover:text-brand-accent"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-brand-muted">{article.excerpt}</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold text-white">{article.author}</p>
                <p className="text-[11px] text-brand-muted">{article.publishedAt}</p>
                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-white"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
