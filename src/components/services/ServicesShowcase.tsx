"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Globe,
  Smartphone,
  Boxes,
  Radar,
  CloudCog,
  Compass,
  Sparkles,
} from "lucide-react";
import { servicesCatalog } from "@/lib/constants/companyData";
import { Reveal, TiltCard } from "@/components/animations/MotionPrimitives";

const iconMap = {
  BrainCircuit,
  Code2,
  Globe,
  Smartphone,
  Boxes,
  Radar,
  CloudCog,
  Compass,
};

export default function ServicesShowcase() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-brand-teal/5 blur-3xl"
      />

      <div className="container-wide relative z-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
                Core Engineering Capabilities
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Intelligent Software, AI &{" "}
                <span className="text-gradient-teal">Enterprise Engineering</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                Eight specialized engineering practices designed to architect, build, modernize, and
                scale mission-critical enterprise ecosystems.
              </p>
            </div>
            <Link href="/services" className="btn-secondary shrink-0">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* 8 Interactive 3D-Tilt Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesCatalog.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            return (
              <Reveal key={service.slug} delay={(idx % 4) * 0.06} className="h-full">
                <TiltCard className="h-full">
                  <article className="glass-card group flex h-full flex-col justify-between">
                    <div>
                      {/* 3D Illustration Header */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#05141A]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071B22] via-transparent to-transparent opacity-80" />
                        <span className="absolute left-3.5 top-3.5 rounded-full border border-brand-teal/40 bg-[#071B22]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-accent backdrop-blur-md">
                          {service.number} · {service.category}
                        </span>
                        <span className="absolute bottom-3 right-3.5 flex h-9 w-9 items-center justify-center rounded-xl border border-brand-teal/40 bg-[#08242E]/90 text-brand-teal shadow-glow backdrop-blur-md transition-colors group-hover:bg-brand-teal group-hover:text-brand-deep">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>

                      {/* Card Copy */}
                      <div className="p-6">
                        <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-brand-accent">
                          <Link href={`/services/${service.slug}`} className="focus:outline-none">
                            {service.title}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-white/10 px-6 pb-6 pt-4">
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {service.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-brand-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent transition-colors hover:text-white"
                      >
                        Learn More
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* 9th Capability Banner: Enterprise Digital Transformation */}
        <Reveal delay={0.12}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-brand-teal/25 bg-gradient-to-r from-[#0B2B35]/90 via-[#08212A]/95 to-[#071B22] shadow-elevated">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                  09 · Enterprise Transformation Practice
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  End-to-End Digital Transformation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Modernizing legacy spreadsheets and disconnected departmental tools into unified
                  cloud ERPs, live IoT command centers, and AI-assisted executive decision systems—phased
                  safely without disrupting live operations.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/services/it-consultancy" className="btn-primary !py-2.5 !text-xs">
                    Explore Transformation Roadmap
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/contact" className="btn-outline-light !py-2.5 !text-xs">
                    Request Architecture Audit
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[240px] w-full self-stretch lg:col-span-5">
                <Image
                  src="/images/brand/digital-transformation-city.webp"
                  alt="Enterprise Digital Transformation Hologram"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#08212A] via-[#08212A]/30 to-transparent max-lg:bg-gradient-to-t" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
