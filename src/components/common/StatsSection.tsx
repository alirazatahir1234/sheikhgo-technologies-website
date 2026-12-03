"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { verifiedCompanyMetrics } from "@/lib/constants/companyData";
import { Reveal } from "@/components/animations/MotionPrimitives";

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let startTime: number | null = null;
    const duration = 1400;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section aria-label="Verified Engineering Metrics" className="relative border-b border-white/10 bg-[#05151B] py-14 sm:py-16">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedCompanyMetrics.map((metric, idx) => (
            <Reveal key={metric.id} delay={idx * 0.07}>
              <div className="glass-card group h-full p-6 sm:p-7">
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-teal/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <p className="font-display text-3xl font-extrabold tracking-tight text-gradient-teal sm:text-4xl">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </p>
                <h2 className="mt-2 font-display text-sm font-bold text-white">
                  {metric.label}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-brand-muted">{metric.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
