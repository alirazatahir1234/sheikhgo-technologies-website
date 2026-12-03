import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { productsCatalog } from "@/lib/constants/companyData";
import { getWhatsAppUrl } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Products — SheikhGo Nexus, Fleet ERP, Travel & Enterprise Suites",
  description:
    "Discover SheikhGo Nexus—our flagship enterprise Fleet Management and GPS Tracking ERP—alongside SheikhGo Fleet ERP, Travel Management Solutions, and Custom Enterprise Systems.",
};

const nexusLicensingTiers = [
  {
    tier: "Growth Fleet SaaS",
    target: "10 – 75 Vehicles",
    desc: "Cloud-hosted workspace with live GT06 GPS tracking, trip history playback, geofencing, and instant SMS/web alerts.",
  },
  {
    tier: "Enterprise Operations",
    target: "75 – 500+ Vehicles",
    desc: "Adds AI idle/fuel diagnostics, driver safety scoring, WhatsApp exception gateways, multi-branch RBAC, and ERP API webhooks.",
  },
  {
    tier: "Dedicated White-Label / Private Cloud",
    target: "Telematics Operators & Holding Groups",
    desc: "Private single-tenant deployment under your corporate domain with custom tracker protocol extensions and managed SLA.",
  },
];

export default function ProductsPage() {
  const flagship = productsCatalog[0];
  const otherProducts = productsCatalog.slice(1);

  return (
    <>
      <PageHeader
        eyebrow="Enterprise Products & Composable Suites"
        title="Intelligent Platforms Led by SheikhGo Nexus"
        description="Deploy production-proven enterprise software governing real-time GPS fleet telemetry, multi-branch transport ERPs, travel dispatch, and omnichannel commerce."
        breadcrumbLabel="Products"
      >
        <Link href="/contact" className="btn-primary">
          Schedule Live Platform Demo
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={getWhatsAppUrl(
            "Hello SheikhGo Technologies, I would like demo and licensing details for SheikhGo Nexus."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-light"
        >
          <MessageSquare className="h-4 w-4 text-brand-teal" />
          Inquire on WhatsApp
        </a>
      </PageHeader>

      {/* FLAGSHIP SHOWCASE: SHEIKHGO NEXUS */}
      <section id="sheikhgo-nexus" className="scroll-mt-28 py-20 sm:py-24">
        <div className="container-wide">
          <div className="overflow-hidden rounded-3xl border border-brand-teal/40 bg-gradient-to-b from-[#0C2F3A]/85 to-[#071B22] shadow-elevated">
            {/* Top Flagship Banner */}
            <div className="border-b border-white/10 p-7 sm:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-deep shadow-glow">
                  <Radar className="h-4 w-4" />
                  {flagship.badge}
                </span>
                <span className="rounded-xl border border-brand-teal/35 bg-brand-teal/10 px-4 py-1.5 font-mono text-xs font-semibold text-brand-accent">
                  GT06 · Jimi One · SinoTrack · Multi-Protocol Ready
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
                    {flagship.name}
                  </h2>
                  <p className="mt-3 font-display text-lg font-semibold text-brand-accent">
                    {flagship.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-brand-muted">
                    {flagship.description}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-white/90">
                    {flagship.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/contact" className="btn-primary">
                      Request SheikhGo Nexus Demo
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/services/fleet-management" className="btn-outline-light">
                      Telematics Architecture Details
                    </Link>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-brand-teal/35 bg-[#041217] shadow-card">
                    <Image
                      src={flagship.image}
                      alt="SheikhGo Nexus Command Center and Mobile Driver App"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#041217]">
                    <Image
                      src="/images/products/sheikhgo-transport-banner.webp"
                      alt="SheikhGo Nexus Fleet and Transport ERP Ecosystem"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 8 Nexus Core Modules */}
            <div className="p-7 sm:p-12">
              <div className="max-w-2xl">
                <span className="section-eyebrow">
                  <Sparkles className="h-3.5 w-3.5 text-brand-teal" />8 Integrated Modules
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Unified Fleet Telemetry & Operational ERP
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {flagship.modules.map((mod) => (
                  <div
                    key={mod.title}
                    className="rounded-2xl border border-white/10 bg-[#071B22]/85 p-5 transition-colors hover:border-brand-teal/40"
                  >
                    <h4 className="font-display text-base font-bold text-brand-accent">
                      {mod.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Licensing Tiers */}
              <div className="mt-12 border-t border-white/10 pt-10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-brand-teal" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Deployment & Licensing Options
                  </h3>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {nexusLicensingTiers.map((plan) => (
                    <div
                      key={plan.tier}
                      className="flex flex-col justify-between rounded-2xl border border-brand-teal/20 bg-[#08212A]/75 p-6"
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                          {plan.target}
                        </span>
                        <h4 className="mt-1.5 font-display text-lg font-bold text-white">
                          {plan.tier}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                          {plan.desc}
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal hover:text-white"
                      >
                        Request Tier Proposal
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REMAINING 3 ENTERPRISE PRODUCT SUITES */}
      <section className="border-t border-white/10 bg-[#05151B] py-20 sm:py-24">
        <div className="container-wide space-y-12">
          {otherProducts.map((product, index) => (
            <article
              key={product.id}
              id={product.id}
              className="glass-card scroll-mt-28 overflow-hidden p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-teal/25 bg-[#041217]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                    {product.badge}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-brand-teal">{product.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {product.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {product.modules.map((m) => (
                      <div
                        key={m.title}
                        className="rounded-xl border border-white/10 bg-[#071B22]/80 p-4"
                      >
                        <h3 className="font-display text-sm font-bold text-white">{m.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                          {m.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {product.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-brand-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link href="/contact" className="btn-primary !py-2.5 !text-xs">
                      Request Walkthrough
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
