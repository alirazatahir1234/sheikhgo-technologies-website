"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { companyProfile, leadershipAndPods } from "@/lib/constants/companyData";
import { caseStudiesData } from "@/data/content";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function AboutLeadershipSection() {
  const founder = leadershipAndPods.leadership[0];

  return (
    <section
      id="about-sheikhgo"
      className="relative border-t border-white/10 bg-[#05151B] py-20 sm:py-28"
    >
      <div className="container-wide space-y-20">
        {/* Part 1: About SheikhGo, Mission, Vision & Philosophy */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="section-eyebrow">
              <Award className="h-3.5 w-3.5 text-brand-teal" />
              About SheikhGo Technologies
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Principal-Level Architecture Meets{" "}
              <span className="text-gradient-teal">AI-Native Execution</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted">
              SheikhGo Technologies is an international IT consultancy and software engineering
              company delivering custom enterprise software, multi-tenant ERP platforms, applied AI,
              and SheikhGo Nexus fleet intelligence across the UAE, Saudi Arabia, Europe, and
              Pakistan.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-teal/25 bg-[#08242E]/75 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent">
                  <Target className="h-4 w-4 text-brand-teal" />
                  Our Mission
                </div>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                  {companyProfile.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-brand-teal/25 bg-[#08242E]/75 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent">
                  <Eye className="h-4 w-4 text-brand-teal" />
                  Our Vision
                </div>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                  {companyProfile.vision}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-secondary !py-2.5 !text-xs">
                Our Story & Methodology
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/team" className="btn-outline-light !py-2.5 !text-xs">
                Leadership & Engineering Pods
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="space-y-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-brand-teal/30 bg-[#041217] shadow-elevated">
                <Image
                  src="/images/brand/architecture-consultancy.webp"
                  alt="SheikhGo Technologies Solution Architecture Consultation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B22]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Executive Discovery & BRD Architecture Desk
                  </span>
                  <span className="rounded-full bg-brand-teal/20 px-3 py-0.5 text-[11px] font-bold text-brand-accent">
                    8+ Years Pedigree
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {companyProfile.philosophy.slice(0, 2).map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#071B22]/85 p-5"
                  >
                    <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Part 2: Leadership & Engineering Pods */}
        <div className="border-t border-white/10 pt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="section-eyebrow">
                  <Users className="h-3.5 w-3.5 text-brand-teal" />
                  Leadership & Engineering Practice
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Guided by Principal Solution Architects
                </h3>
              </div>
              <Link href="/careers" className="text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white">
                Explore Engineering Careers →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Principal Architect Card */}
            <Reveal className="lg:col-span-5">
              <div className="glass-card flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand-teal/40 bg-gradient-to-br from-brand-teal/25 to-[#071B22] font-display text-lg font-extrabold text-brand-accent shadow-glow">
                      AT
                    </div>
                    <div>
                      <h4 className="font-display text-xl font-bold text-white">{founder.name}</h4>
                      <p className="text-xs font-semibold text-brand-accent">{founder.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-medium text-white/85">{founder.focus}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">{founder.bio}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-brand-muted">
                  <ShieldCheck className="h-4 w-4 text-brand-teal" />
                  <span>Direct architect oversight on every client milestone</span>
                </div>
              </div>
            </Reveal>

            {/* 4 Engineering Pods */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {leadershipAndPods.engineeringPods.map((pod, idx) => (
                <Reveal key={pod.name} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#071B22]/85 p-5 transition-colors hover:border-brand-teal/40">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                      {pod.leadRole}
                    </span>
                    <h4 className="mt-1 font-display text-base font-bold text-white">{pod.name}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                      {pod.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Part 3: Verified Production Case Studies (In Place of Unverified Testimonials) */}
        <div className="border-t border-white/10 pt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="section-eyebrow">Production Track Record</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Verified Enterprise Architectures in Production
                </h3>
              </div>
              <Link href="/portfolio" className="btn-outline-light !py-2.5 !text-xs">
                Inspect Full Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {caseStudiesData.map((study, idx) => (
              <Reveal key={study.slug} delay={idx * 0.06}>
                <article className="glass-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-0.5 font-semibold text-brand-accent">
                        {study.industry}
                      </span>
                      <span className="font-mono font-bold text-white">{study.metricBadge}</span>
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-white">
                      {study.title}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-brand-muted">
                      {study.summary}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/90">
                    {study.outcomes.slice(0, 2).map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
