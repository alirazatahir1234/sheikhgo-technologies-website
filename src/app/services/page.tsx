import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import TechStackExplorer from "@/components/TechStackExplorer";
import { servicesCatalog } from "@/lib/constants/companyData";
import { engagementModelsData } from "@/data/content";

export const metadata: Metadata = {
  title: "Services — AI, Custom Software, Enterprise ERP & Cloud",
  description:
    "Explore SheikhGo Technologies' 8 specialized engineering practices: AI & Machine Learning, Custom Software, Web & Mobile Apps, Enterprise ERP, Fleet GPS Tracking, Cloud DevOps, and IT Consultancy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering & Advisory Services"
        title="Full-Lifecycle Software Engineering, AI & Solution Architecture"
        description="From Business Requirement Documents and multi-tenant ERP modeling to GT06 IoT telemetry and zero-downtime cloud DevOps, we deliver resilient enterprise platforms."
        breadcrumbLabel="Services"
      >
        <Link href="/contact" className="btn-primary">
          Request Technical Proposal
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/products" className="btn-outline-light">
          Explore Our Products
        </Link>
      </PageHeader>

      {/* Detailed 8 Services Directory */}
      <section className="py-20 sm:py-24">
        <div className="container-wide space-y-12">
          {servicesCatalog.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="glass-card scroll-mt-28 overflow-hidden p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-teal/25 bg-[#05141A]"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B22]/75 via-transparent to-transparent" />
                  </Link>
                </div>

                <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                    {service.number} · {service.category}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-brand-accent"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm font-medium text-brand-teal">{service.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {service.overview}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {service.features.slice(0, 4).map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-white/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {service.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-brand-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-accent hover:text-white"
                    >
                      Service Deep Dive
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Tech Stack Matrix */}
      <section className="border-y border-white/10 bg-[#05151B] py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Technology Matrix</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Full-Stack, Cloud & Telemetry Engineering Capabilities
            </h2>
          </div>
          <TechStackExplorer />
        </div>
      </section>

      {/* Flexible Engagement Models */}
      <section className="py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Collaboration Models</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Engagement Structures Built Around Your Roadmap
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {engagementModelsData.map((model) => (
              <div key={model.id} className="glass-card flex flex-col justify-between p-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    {model.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{model.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {model.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-white/90">
                    {model.idealFor.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 rounded-2xl border border-brand-teal/20 bg-brand-teal/10 p-4">
                  <p className="text-xs font-semibold text-brand-accent">{model.slaHighlight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
