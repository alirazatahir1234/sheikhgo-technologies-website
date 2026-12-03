import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import { insightsData } from "@/data/content";
import CTASection from "@/components/CTASection";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return insightsData.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = insightsData.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default function InsightDetailPage({ params }: Props) {
  const article = insightsData.find((a) => a.slug === params.slug);
  if (!article) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-brand-deep py-16 text-white sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="container-wide relative z-10 max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-brand-muted">
            <span className="rounded-full border border-brand-teal/35 bg-brand-teal/15 px-3 py-1 font-semibold text-brand-accent">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-teal" />
              {article.readTime}
            </span>
            <span>{article.publishedAt}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-teal/35 bg-brand-teal/15 text-brand-accent">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-white">{article.author}</p>
              <p className="text-xs text-brand-muted">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      <article className="py-16 sm:py-20">
        <div className="container-wide max-w-3xl space-y-8">
          <p className="rounded-2xl border-l-4 border-brand-teal bg-[#08212A]/85 p-6 text-base font-medium leading-relaxed text-white">
            {article.excerpt}
          </p>

          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-white">{section.heading}</h2>
              <p className="text-base leading-relaxed text-brand-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </article>

      <CTASection />
    </>
  );
}
