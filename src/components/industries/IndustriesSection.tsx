"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { industriesCatalog } from "@/lib/constants/companyData";
import { Reveal, TiltCard } from "@/components/animations/MotionPrimitives";

export default function IndustriesSection() {
  return (
    <section id="industries" className="relative py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">
                <Building2 className="h-3.5 w-3.5 text-brand-teal" />
                Industries Served
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Domain-Engineered Solutions Across{" "}
                <span className="text-gradient-teal">Vital Global Sectors</span>
              </h2>
              <p className="mt-4 text-base text-brand-muted">
                Every industry faces distinct operational constraints. We align data models, hardware
                telemetry, and ERP controls to the realities of your sector.
              </p>
            </div>
            <Link href="/industries" className="btn-secondary shrink-0">
              Explore All Industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {industriesCatalog.map((ind, idx) => (
            <Reveal key={ind.id} delay={(idx % 3) * 0.07} className="h-full">
              <TiltCard maxTilt={5} className="h-full">
                <article className="glass-card group flex h-full flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#041217]">
                      <Image
                        src={ind.image}
                        alt={ind.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B22] via-transparent to-transparent opacity-80" />
                      <span className="absolute left-3.5 top-3.5 rounded-full border border-brand-teal/40 bg-[#071B22]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-accent backdrop-blur-md">
                        {ind.tag}
                      </span>
                    </div>

                    <div className="space-y-4 p-6">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-brand-accent">
                        <Link href={`/industries#${ind.id}`}>{ind.name}</Link>
                      </h3>

                      <div className="space-y-3 text-xs leading-relaxed">
                        <div className="rounded-xl border border-white/[0.08] bg-[#071B22]/70 p-3.5">
                          <span className="font-bold uppercase tracking-wider text-amber-300">
                            Business Challenge:
                          </span>
                          <p className="mt-1 text-brand-muted">{ind.challenge}</p>
                        </div>

                        <div className="rounded-xl border border-white/[0.08] bg-[#071B22]/70 p-3.5">
                          <span className="font-bold uppercase tracking-wider text-brand-teal">
                            Technology Solution:
                          </span>
                          <p className="mt-1 text-brand-muted">{ind.solution}</p>
                        </div>

                        <div className="rounded-xl border border-brand-teal/25 bg-brand-teal/[0.07] p-3.5">
                          <span className="font-bold uppercase tracking-wider text-brand-accent">
                            Expected Business Value:
                          </span>
                          <p className="mt-1 text-white/90">{ind.expectedValue}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
