import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CheckCircle2, Cpu, Globe2, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { careerOpenings } from "@/lib/constants/companyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Careers — Join SheikhGo Technologies Engineering",
  description:
    "Build international enterprise ERP platforms, real-time GT06 GPS telemetry systems, and applied AI solutions at SheikhGo Technologies in Lahore and remotely.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers at SheikhGo Technologies"
        title="Build Real Enterprise Systems & AI Telemetry at Scale"
        description="Join an engineering-driven culture solving hard problems in multi-tenant .NET ERPs, high-concurrency GPS socket pipelines, modern web/mobile interfaces, and applied AI."
        breadcrumbLabel="Careers"
        parentBreadcrumb={{ label: "About", href: "/about" }}
      >
        <a href="#open-positions" className="btn-primary">
          View Open Tracks
        </a>
        <a
          href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
            "Engineering Career Application — SheikhGo Technologies"
          )}`}
          className="btn-outline-light"
        >
          Send CV to {siteConfig.email}
        </a>
      </PageHeader>

      {/* Why Join SheikhGo */}
      <section className="py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              Engineering Culture
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Why Engineers Grow Faster Here
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Cpu,
                title: "Deep Systems Engineering",
                desc: "Work on binary TCP socket telemetry, multi-tenant SQL Server/PostgreSQL ledgers, and governed LLM pipelines—not repetitive boilerplate.",
              },
              {
                icon: Globe2,
                title: "International Product Exposure",
                desc: "Collaborate on commercial platforms serving operators across the UAE, Saudi Arabia, Europe, and Pakistan.",
              },
              {
                icon: Briefcase,
                title: "Principal Mentorship",
                desc: "Work directly alongside principal solution architects on C4 system design, clean code reviews, and modern DevOps.",
              },
            ].map((perk) => (
              <div key={perk.title} className="glass-card p-7">
                <perk.icon className="h-6 w-6 text-brand-teal" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Engineering Tracks */}
      <section id="open-positions" className="scroll-mt-24 border-t border-white/10 bg-[#05151B] py-20">
        <div className="container-wide">
          <span className="section-eyebrow">Open Engineering Tracks</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Current Opportunities
          </h2>

          <div className="mt-10 space-y-6">
            {careerOpenings.map((role) => (
              <article key={role.id} className="glass-card p-7 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-brand-teal/15 px-3 py-1 text-brand-accent">
                        {role.department}
                      </span>
                      <span className="text-brand-muted">{role.location}</span>
                      <span className="text-white/50">·</span>
                      <span className="text-brand-teal">{role.type}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                      {role.title}
                    </h3>
                  </div>

                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `Application: ${role.title} — SheikhGo Technologies`
                    )}`}
                    className="btn-primary shrink-0 !py-2.5 !text-xs"
                  >
                    Apply via Email
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-brand-muted">{role.summary}</p>

                <ul className="mt-5 space-y-2 text-xs text-white/90">
                  {role.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-brand-muted">
            Don&apos;t see your exact specialty listed? Send your GitHub/portfolio and CV to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-brand-accent hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            or reach out via our{" "}
            <Link href="/contact" className="font-semibold text-brand-accent hover:underline">
              Contact Desk
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
