import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { servicesCatalog } from "@/lib/constants/companyData";
import { getWhatsAppUrl } from "@/lib/siteConfig";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return servicesCatalog.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = servicesCatalog.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | SheikhGo Technologies`,
      description: service.overview,
      images: [{ url: service.image, width: 1024, height: 576, alt: service.title }],
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const serviceIndex = servicesCatalog.findIndex((s) => s.slug === params.slug);
  if (serviceIndex === -1) notFound();

  const service = servicesCatalog[serviceIndex];
  const nextService = servicesCatalog[(serviceIndex + 1) % servicesCatalog.length];
  const prevService =
    servicesCatalog[(serviceIndex - 1 + servicesCatalog.length) % servicesCatalog.length];

  return (
    <>
      {/* 1. Premium Service Hero */}
      <PageHeader
        eyebrow={`${service.number} · ${service.category}`}
        title={service.title}
        description={service.tagline}
        breadcrumbLabel={service.shortTitle}
        parentBreadcrumb={{ label: "Services", href: "/services" }}
      >
        <Link href="/contact" className="btn-primary">
          Consult Our Architects
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={getWhatsAppUrl(
            `Hello SheikhGo Technologies, I would like to discuss ${service.title} for our organization.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-light"
        >
          Discuss on WhatsApp
        </a>
      </PageHeader>

      {/* 2. 3D Illustration + Executive Overview */}
      <section className="py-16 sm:py-24">
        <div className="container-wide grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-brand-teal/35 bg-[#05141A] shadow-elevated">
              <Image
                src={service.image}
                alt={`${service.title} 3D Illustration`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B22]/60 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              Service Overview
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Architected for Scale, Governance & Commercial Impact
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted">{service.overview}</p>

            {/* Technology Stack Pills */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
                <Cpu className="h-4 w-4 text-brand-teal" />
                Core Technology Stack
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-brand-teal/25 bg-brand-teal/10 px-3.5 py-1.5 text-xs font-semibold text-brand-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Challenges vs. Our Solutions */}
      <section className="border-y border-white/10 bg-[#05151B] py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Challenges */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              Business Challenges
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              Operational Bottlenecks We Solve
            </h2>
            <div className="mt-8 space-y-4">
              {service.challenges.map((ch) => (
                <div
                  key={ch.title}
                  className="rounded-2xl border border-white/10 bg-[#071B22]/85 p-6"
                >
                  <h3 className="font-display text-lg font-bold text-white">{ch.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{ch.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Solutions */}
          <div>
            <span className="section-eyebrow">
              <Layers className="h-3.5 w-3.5 text-brand-teal" />
              Our Solutions
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              How SheikhGo Engineers the Answer
            </h2>
            <div className="mt-8 space-y-4">
              {service.solutions.map((sol) => (
                <div key={sol.title} className="glass-card p-6">
                  <h3 className="font-display text-lg font-bold text-brand-accent">{sol.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {sol.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Key Features & Business Benefits */}
      <section className="py-20 sm:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Key Features */}
            <div className="lg:col-span-7">
              <span className="section-eyebrow">Key Features & Deliverables</span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                What Is Included in Every Engagement
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0A2630]/60 p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                    <span className="text-sm font-medium leading-relaxed text-white/90">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Benefits */}
            <div className="lg:col-span-5">
              <span className="section-eyebrow">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                Strategic Benefits
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Enterprise Value Delivered
              </h2>
              <div className="mt-8 space-y-4">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-brand-teal/25 bg-gradient-to-br from-[#0E3A45]/70 to-[#071B22] p-6"
                  >
                    <h3 className="font-display text-base font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Adjacent Services Navigation */}
          <div className="mt-16 flex flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <Link
              href={`/services/${prevService.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-brand-muted transition-colors hover:border-brand-teal/40 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 text-brand-teal" />
              Previous: {prevService.shortTitle}
            </Link>
            <Link
              href={`/services/${nextService.slug}`}
              className="inline-flex items-center justify-end gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-brand-muted transition-colors hover:border-brand-teal/40 hover:text-white"
            >
              Next: {nextService.shortTitle}
              <ArrowRight className="h-4 w-4 text-brand-teal" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to Architect Your ${service.shortTitle} Initiative?`}
        description="Book a technical discovery call with our principal solution architects to review your requirements, timeline, and roadmap."
        primaryLabel="Start Your Project"
        whatsappMessage={`Hello SheikhGo Technologies, I would like a consultation on ${service.title}.`}
      />
    </>
  );
}
