"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Cpu, Globe2 } from "lucide-react";
import { MagneticWrapper } from "@/components/animations/MotionPrimitives";

const HeroGlobeScene = dynamic(() => import("@/components/3d/HeroGlobeScene"), {
  ssr: false,
  loading: () => <HeroVisualFallback />,
});

function HeroVisualFallback() {
  return (
    <div className="relative mx-auto flex h-[380px] w-full max-w-xl items-center justify-center sm:h-[480px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-brand-teal/20 blur-3xl"
      />
      <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-brand-teal/30 bg-[#08212A] shadow-elevated">
        <Image
          src="/images/brand/hero-digital-globe.webp"
          alt="SheikhGo Technologies Global AI & Cloud Network"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent" />
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setCanRender3D(false);
      return;
    }
    // Render lightweight static visual on narrow mobile screens (< 640px) if WebGL unavailable
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      const isDesktopOrTablet = window.innerWidth >= 640;
      setCanRender3D(Boolean(gl) && isDesktopOrTablet);
    } catch {
      setCanRender3D(false);
    }
  }, [prefersReduced]);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-brand-deep pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
      {/* Cinematic Background Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-65" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-hero-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-20 h-[420px] w-[420px] rounded-full bg-brand-teal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-brand-accent/10 blur-3xl"
      />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
                International IT Consultancy · AI & Enterprise Engineering
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]"
            >
              Engineering{" "}
              <span className="text-gradient-teal">Intelligent Digital</span>{" "}
              Futures
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              We build intelligent software, AI-powered solutions, and enterprise technology that
              accelerate business growth—powering ambitious organizations across MEA, Europe, and
              South Asia.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <Link href="/products" className="btn-primary">
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticWrapper>

              <MagneticWrapper>
                <Link href="/contact" className="btn-outline-light">
                  Book a Free Consultation
                </Link>
              </MagneticWrapper>
            </motion.div>

            {/* Trust & Architecture Badges */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3"
            >
              <div className="flex items-center gap-2.5 text-xs text-brand-muted">
                <Cpu className="h-4 w-4 shrink-0 text-brand-teal" />
                <span>AI & Telemetry Native</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-teal" />
                <span>Multi-Tenant ERP Rigor</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-muted">
                <Globe2 className="h-4 w-4 shrink-0 text-brand-teal" />
                <span>UAE · KSA · EU · PK</span>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Globe Scene */}
          <div className="lg:col-span-6">
            {canRender3D ? (
              <WebGLErrorBoundary fallback={<HeroVisualFallback />}>
                <HeroGlobeScene />
              </WebGLErrorBoundary>
            ) : (
              <HeroVisualFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
