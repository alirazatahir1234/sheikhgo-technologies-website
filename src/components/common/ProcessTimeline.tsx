"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Workflow } from "lucide-react";
import { developmentProcess } from "@/lib/constants/companyData";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !progressLineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="development-process"
      className="relative overflow-hidden border-t border-white/10 bg-brand-deep py-20 sm:py-28"
    >
      <div className="container-wide">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">
              <Workflow className="h-3.5 w-3.5 text-brand-teal" />
              Software Development Process
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Disciplined 6-Stage{" "}
              <span className="text-gradient-teal">Engineering Delivery Workflow</span>
            </h2>
            <p className="mt-4 text-base text-brand-muted">
              From stakeholder discovery and BRD architecture blueprints to containerized cloud
              deployment and 24/7 operational support.
            </p>
          </div>
        </Reveal>

        <div ref={containerRef} className="relative mx-auto mt-16 max-w-5xl">
          {/* Background Track Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-6 top-4 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          {/* GSAP ScrollTrigger Animated Glowing Teal Line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-4 left-6 top-4 w-0.5 origin-top bg-gradient-to-b from-brand-accent via-brand-teal to-brand-accent shadow-glow md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {developmentProcess.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <Reveal key={stage.step} delay={0.04}>
                  <div className="relative grid grid-cols-1 items-center gap-6 pl-16 md:grid-cols-2 md:gap-12 md:pl-0">
                    {/* Center Glowing Step Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-6 top-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-brand-accent bg-[#071B22] font-display text-xs font-extrabold text-brand-accent shadow-glow md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                    >
                      {stage.step}
                    </span>

                    <div
                      className={`${
                        isEven
                          ? "md:col-start-1 md:pr-8 md:text-right"
                          : "md:col-start-2 md:pl-8"
                      }`}
                    >
                      <div className="glass-card p-6 text-left sm:p-7">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">
                            Phase {stage.step}
                          </span>
                          <span className="text-xs font-medium text-brand-muted">
                            {stage.subtitle}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold text-white">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                          {stage.description}
                        </p>
                        <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-white/90">
                          {stage.deliverables.map((del) => (
                            <li key={del} className="flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
