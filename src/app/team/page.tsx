import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { leadershipAndPods } from "@/lib/constants/companyData";

export const metadata: Metadata = {
  title: "Leadership & Engineering Team",
  description:
    "Meet the Principal Solution Architecture leadership and specialized .NET, AI/IoT, Web/Mobile, and Cloud DevOps engineering pods at SheikhGo Technologies.",
};

export default function TeamPage() {
  const founder = leadershipAndPods.leadership[0];

  return (
    <>
      <PageHeader
        eyebrow="Leadership & Engineering Pods"
        title="Senior Architects & Specialized Full-Stack Squads"
        description="Every SheikhGo engagement combines direct principal solution architect oversight with dedicated domain pods across .NET ERP, IoT telemetry, applied AI, and modern web/mobile UX."
        breadcrumbLabel="Team"
        parentBreadcrumb={{ label: "About", href: "/about" }}
      >
        <Link href="/contact" className="btn-primary">
          Work With Our Architects
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/careers" className="btn-outline-light">
          Join Our Engineering Team
        </Link>
      </PageHeader>

      {/* Principal Leadership */}
      <section className="py-20 sm:py-24">
        <div className="container-wide">
          <span className="section-eyebrow">
            <Users className="h-3.5 w-3.5 text-brand-teal" />
            Architectural Leadership
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Hands-On Principal Engineering Governance
          </h2>

          <div className="mt-10 overflow-hidden rounded-3xl border border-brand-teal/35 bg-gradient-to-br from-[#0E3A45]/75 to-[#071B22] p-8 shadow-elevated sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex flex-col items-start rounded-2xl border border-white/10 bg-[#071B22]/90 p-7">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-teal/40 bg-gradient-to-br from-brand-teal/30 to-[#0E3A45] font-display text-2xl font-extrabold text-brand-accent shadow-glow">
                    AT
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">{founder.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-accent">{founder.role}</p>
                  <p className="mt-3 text-xs leading-relaxed text-brand-muted">{founder.focus}</p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-8">
                <p className="text-base leading-relaxed text-white/90 sm:text-lg">{founder.bio}</p>
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                  {[
                    {
                      label: "BRD & C4 Blueprints",
                      detail: "Every database ERD, RBAC boundary, and API contract reviewed up front.",
                    },
                    {
                      label: "Enterprise & GCC Rigor",
                      detail: "8+ years delivering high-compliance systems across UAE & South Asia.",
                    },
                    {
                      label: "Code & Security Reviews",
                      detail: "Continuous architectural oversight from Sprint 1 through cloud launch.",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-[#071B22]/75 p-4"
                    >
                      <p className="font-display text-sm font-bold text-brand-accent">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-brand-muted">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Engineering Pods */}
      <section className="border-t border-white/10 bg-[#05151B] py-20 sm:py-24">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <Code2 className="h-3.5 w-3.5 text-brand-teal" />
              Engineering Structure
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Four Specialized Practice Pods
            </h2>
            <p className="mt-3 text-base text-brand-muted">
              Cross-functional squads structured around domain depth so your project is built by
              specialists at every layer of the stack.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {leadershipAndPods.engineeringPods.map((pod) => (
              <div key={pod.name} className="glass-card flex flex-col justify-between p-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                    {pod.leadRole}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{pod.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">{pod.description}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {pod.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-brand-teal/25 bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#08212A]/80 p-6 text-sm text-brand-muted">
            <ShieldCheck className="h-5 w-5 shrink-0 text-brand-teal" />
            <span>
              Looking to embed dedicated senior .NET, Python, Next.js, or Flutter engineers into
              your existing roadmap?{" "}
              <Link href="/contact" className="font-semibold text-brand-accent hover:underline">
                Inquire about Dedicated Engineering Pods →
              </Link>
            </span>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
