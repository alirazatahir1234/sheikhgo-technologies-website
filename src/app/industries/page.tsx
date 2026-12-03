import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { industriesCatalog } from "@/lib/constants/companyData";

export const metadata: Metadata = {
  title: "Industries — Logistics, Travel, Healthcare, Construction, Retail & Agriculture",
  description:
    "Domain-aligned enterprise software, ERP systems, and AI/IoT telemetry solutions across Transportation & Logistics, Travel & Tourism, Healthcare, Construction, Retail & E-commerce, and Agriculture.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries We Serve"
        title="Sector-Aligned Enterprise Platforms & Telemetry Ecosystems"
        description="We combine cross-industry architectural rigor with deep operational familiarity in fleet logistics, travel mobility, healthcare networks, construction, retail POS, and agribusiness."
        breadcrumbLabel="Industries"
      >
        <Link href="/contact" className="btn-primary">
          Consult a Sector Architect
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <section className="py-20 sm:py-24">
        <div className="container-wide space-y-12">
          {industriesCatalog.map((industry, index) => (
            <article
              key={industry.id}
              id={industry.id}
              className="glass-card scroll-mt-28 overflow-hidden p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-teal/30 bg-[#041217]">
                    <Image
                      src={industry.image}
                      alt={industry.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                    {industry.tag}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {industry.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-brand-muted">
                    {industry.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-white/10 bg-[#071B22]/80 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        Business Challenge
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                        {industry.challenge}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#071B22]/80 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                        Technology Solution
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                        {industry.solution}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-brand-teal/30 bg-brand-teal/10 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                        Expected Value
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/90">
                        {industry.expectedValue}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <ul className="grid grid-cols-1 gap-2.5 text-xs text-white/90 sm:grid-cols-3">
                      {industry.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Additional Preserved Vertical: Public Sector & Smart Infrastructure */}
          <div className="rounded-3xl border border-brand-teal/25 bg-[#08212A]/85 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                  <Shield className="h-4 w-4 text-brand-teal" />
                  Enterprise Governance Practice
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Public Sector & Smart Infrastructure
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Standards-compliant digital service modules, inter-departmental API integration
                  layers, strict Role-Based Access Control (RBAC), and immutable audit logging built
                  on .NET Core and SQL Server to public-sector engineering standards.
                </p>
              </div>
              <Link href="/contact" className="btn-outline-light shrink-0">
                Discuss Governance Architecture
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
