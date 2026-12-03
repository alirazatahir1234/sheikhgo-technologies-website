"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { productsCatalog } from "@/lib/constants/companyData";
import { Reveal, TiltCard } from "@/components/animations/MotionPrimitives";

export default function SolutionsOverview() {
  return (
    <section className="relative border-t border-white/10 bg-[#06181F] py-20 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">
                <Layers className="h-3.5 w-3.5 text-brand-teal" />
                Enterprise Products & Suites
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Composable Platforms Ready for{" "}
                <span className="text-gradient-teal">Rapid Enterprise Rollout</span>
              </h2>
              <p className="mt-4 text-base text-brand-muted">
                Alongside bespoke engineering, SheikhGo Technologies delivers production-proven
                product suites adaptable to your corporate branding and multi-branch hierarchy.
              </p>
            </div>
            <Link href="/products" className="btn-secondary shrink-0">
              Explore All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {productsCatalog.map((product, idx) => (
            <Reveal key={product.id} delay={(idx % 2) * 0.08}>
              <TiltCard maxTilt={5} className="h-full">
                <div
                  className={`glass-card flex h-full flex-col justify-between overflow-hidden ${
                    product.isFlagship ? "ring-1 ring-brand-teal/45" : ""
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#041217]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B22] via-transparent to-transparent opacity-85" />
                      <span
                        className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                          product.isFlagship
                            ? "bg-brand-teal text-brand-deep shadow-glow"
                            : "border border-brand-teal/40 bg-[#071B22]/85 text-brand-accent backdrop-blur-md"
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>

                    <div className="p-7">
                      <h3 className="font-display text-2xl font-bold text-white">{product.name}</h3>
                      <p className="mt-1.5 text-sm font-medium text-brand-accent">
                        {product.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                        {product.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-xs text-white/90">
                        {product.highlights.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 px-7 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-brand-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/products#${product.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white"
                    >
                      Inspect Platform
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
