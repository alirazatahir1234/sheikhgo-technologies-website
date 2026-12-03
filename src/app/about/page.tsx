import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Eye, Globe2, Shield, Target } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import ProcessTimeline from "@/components/common/ProcessTimeline";
import { companyProfile } from "@/lib/constants/companyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us — Mission, Vision & Engineering Philosophy",
  description:
    "SheikhGo Technologies is an international IT consultancy, software engineering, and AI solutions company serving MEA, Europe, and South Asia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About SheikhGo Technologies"
        title="Engineering Intelligent Digital Futures Across Global Markets"
        description="We bridge the gap between high-overhead legacy consultancies and fragmented dev shops—delivering documented, scalable enterprise software, AI solutions, and SheikhGo Nexus telemetry."
        breadcrumbLabel="About"
      >
        <Link href="/team" className="btn-primary">
          Meet Leadership & Pods
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/careers" className="btn-outline-light">
          Careers at SheikhGo
        </Link>
      </PageHeader>

      {/* Identity, Mission & Vision */}
      <section className="py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="section-eyebrow">Our Identity</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
              Built on Enterprise Rigor & Measurable Outcomes
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted">
              Backed by over 8 years of hands-on leadership delivering enterprise .NET, cloud, IoT
              telemetry, and public-sector digital platforms across the United Arab Emirates and
              Pakistan, SheikhGo Technologies brings principal-level solution architecture to every
              engagement.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Every custom build starts with unambiguous Business Requirement Documents (BRDs),
              clean multi-tenant domain modeling, and full intellectual property ownership—ensuring
              your software scales reliably for years.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="glass-card p-6">
                <Target className="h-6 w-6 text-brand-teal" />
                <h3 className="mt-3 font-display text-lg font-bold text-white">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {companyProfile.mission}
                </p>
              </div>
              <div className="glass-card p-6">
                <Eye className="h-6 w-6 text-brand-teal" />
                <h3 className="mt-3 font-display text-lg font-bold text-white">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {companyProfile.vision}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-brand-teal/30 bg-[#041217] shadow-elevated">
              <Image
                src="/images/brand/architecture-consultancy.webp"
                alt="SheikhGo Technologies Solution Architecture Workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Shield,
                  title: "Production Reliability",
                  desc: "Automated CI/CD pipelines, Docker runtimes, and observable cloud telemetry.",
                },
                {
                  icon: Award,
                  title: "Full IP Ownership",
                  desc: "Clean, documented repositories transferred with complete IP rights on custom builds.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#08212A]/80 p-5"
                >
                  <item.icon className="h-5 w-5 text-brand-teal" />
                  <h3 className="mt-3 font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & Global Footprint */}
      <section className="border-y border-white/10 bg-[#05151B] py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Engineering Philosophy</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Four Principles Governing Every Sprint
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyProfile.philosophy.map((p, i) => (
              <div key={p.title} className="glass-card p-6">
                <span className="font-mono text-xs font-bold text-brand-accent">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{p.description}</p>
              </div>
            ))}
          </div>

          {/* Global Delivery Footprint */}
          <div className="mt-12 rounded-3xl border border-brand-teal/25 bg-[#08212A]/75 p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  International Delivery Regions
                </h3>
                <p className="mt-1 text-sm text-brand-muted">
                  Synchronized sprint rituals across GST (UAE/KSA), CET (Europe), and PKT.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {siteConfig.regions.map((r) => (
                  <span
                    key={r.code}
                    className="inline-flex items-center gap-2 rounded-xl border border-brand-teal/30 bg-brand-teal/10 px-4 py-2 text-xs font-semibold text-brand-accent"
                  >
                    <Globe2 className="h-4 w-4 text-brand-teal" />
                    {r.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <CTASection />
    </>
  );
}
