"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu } from "lucide-react";
import { technologyGroups } from "@/lib/constants/companyData";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function TechStackSection() {
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const prefersReduced = useReducedMotion();

  const displayedGroups =
    activeGroup === "all"
      ? technologyGroups
      : technologyGroups.filter((g) => g.id === activeGroup);

  return (
    <section id="technology-stack" className="relative border-t border-white/10 bg-[#06181F] py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">
              <Cpu className="h-3.5 w-3.5 text-brand-teal" />
              Enterprise Technology Stack
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production-Hardened Frameworks Across{" "}
              <span className="text-gradient-teal">Backend, Web, Mobile, Cloud & AI</span>
            </h2>
            <p className="mt-4 text-base text-brand-muted">
              We pair battle-tested enterprise backends (.NET, C#, SQL Server, Oracle) with modern
              frontend ecosystems, cross-platform mobility, cloud DevOps, and governed AI models.
            </p>
          </div>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Filter Technology Stack"
            className="mt-10 flex flex-wrap justify-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === "all"}
              onClick={() => setActiveGroup("all")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeGroup === "all"
                  ? "bg-gradient-to-r from-brand-teal to-brand-accent text-brand-deep shadow-glow"
                  : "border border-white/10 bg-white/[0.04] text-brand-muted hover:border-brand-teal/40 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {technologyGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeGroup === group.id
                    ? "bg-gradient-to-r from-brand-teal to-brand-accent text-brand-deep shadow-glow"
                    : "border border-white/10 bg-white/[0.04] text-brand-muted hover:border-brand-teal/40 hover:text-white"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grouped Floating Cards */}
        <div className="mt-12 space-y-10">
          {displayedGroups.map((group) => (
            <div key={group.id} className="glass-panel p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                <h3 className="font-display text-lg font-bold text-white">{group.label}</h3>
                <p className="text-xs text-brand-muted">{group.subtitle}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.technologies.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            y: [0, -4, 0],
                          }
                    }
                    transition={{
                      duration: 4.5 + (idx % 3) * 0.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.25,
                    }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#071B22]/90 p-4 transition-all hover:border-brand-teal/55 hover:shadow-glow"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-teal/35 bg-gradient-to-br from-[#0E3A45] to-[#071B22] font-mono text-xs font-extrabold tracking-tight text-brand-accent shadow-glow transition-transform group-hover:scale-105">
                      {tech.badge}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white group-hover:text-brand-accent">
                        {tech.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-brand-muted">{tech.role}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
