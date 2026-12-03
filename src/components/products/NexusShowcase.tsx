"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Radar,
  MapPin,
  Truck,
  UserCheck,
  Fuel,
  Wrench,
  Route,
  BarChart3,
  ClipboardCheck,
  BellRing,
} from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { getWhatsAppUrl } from "@/lib/siteConfig";

const NexusFleetScene = dynamic(() => import("@/components/3d/NexusFleetScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[330px] w-full items-center justify-center rounded-2xl border border-brand-teal/25 bg-[#041217] text-xs text-brand-muted sm:h-[370px]">
      Initializing Nexus Telemetry Simulation...
    </div>
  ),
});

const nexusModules = [
  { icon: MapPin, title: "Real-Time GPS Tracking", desc: "Sub-2s GT06 socket position & live playback" },
  { icon: Truck, title: "Vehicle Management", desc: "Fleet profiles, permits & allocation status" },
  { icon: UserCheck, title: "Driver Management", desc: "Chauffeur rosters, attendance & safety scores" },
  { icon: Fuel, title: "Fuel Monitoring", desc: "Refill logs, mileage ratio & idle-burn alerts" },
  { icon: Wrench, title: "Maintenance Management", desc: "Preventive service alerts & workshop job cards" },
  { icon: Route, title: "Route Optimization", desc: "Geofence corridors & route deviation checks" },
  { icon: BarChart3, title: "Fleet Analytics", desc: "Utilization KPIs & AI anomaly summaries" },
  { icon: ClipboardCheck, title: "Trip Management", desc: "Dispatch manifests & contract-linked billing" },
];

export default function NexusShowcase() {
  const prefersReduced = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      setEnable3D(Boolean(gl) && window.innerWidth >= 640);
    } catch {
      setEnable3D(false);
    }
  }, [prefersReduced]);

  return (
    <section
      id="sheikhgo-nexus-showcase"
      className="relative overflow-hidden border-y border-brand-teal/20 bg-[#05141A] py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-brand-teal/10 blur-3xl"
      />

      <div className="container-wide relative z-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">
              <Radar className="h-3.5 w-3.5 text-brand-teal" />
              Flagship Enterprise Product · SheikhGo Nexus
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              Intelligent Fleet Management.{" "}
              <span className="text-gradient-teal">Complete Operational Control.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              SheikhGo Nexus unifies raw binary GT06 GPS hardware ingestion, live geospatial command
              dashboards, instant SMS/WhatsApp tamper & geofence alerts, and multi-branch Fleet ERP
              workflows inside one composable platform.
            </p>
          </div>
        </Reveal>

        {/* Split Showcase: Live 3D Route Simulation + Command Center & Floating HUD Panels */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive 3D Truck & Satellite Telemetry Stage */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel h-full p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-teal animate-pulse" />
                  <span className="font-display text-sm font-bold text-white">
                    Live Telemetry & Route Corridor Simulation
                  </span>
                </div>
                <span className="rounded-full border border-brand-teal/35 bg-brand-teal/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-brand-accent">
                  GT06 · Jimi One · SinoTrack
                </span>
              </div>

              {enable3D ? (
                <NexusFleetScene />
              ) : (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-brand-teal/25 bg-[#041217]">
                  <Image
                    src="/images/products/nexus-command-center.webp"
                    alt="SheikhGo Nexus Command Center"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Floating Analytics Strip Below 3D Stage */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#071B22]/85 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                    Socket Ingestion
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-brand-accent">
                    &lt; 2s Live Map Sync
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#071B22]/85 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                    Exception Gateway
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-display text-sm font-bold text-white">
                    <BellRing className="h-4 w-4 text-brand-teal" />
                    SMS & WhatsApp Alerts
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#071B22]/85 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                    Architecture
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    Multi-Tenant Branch ERP
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Command Center Visual + Live Alert Stream */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-teal/30 bg-[#041217]">
                  <Image
                    src="/images/products/nexus-command-center.webp"
                    alt="SheikhGo Nexus Enterprise Command Desk & Driver App"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B22]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-lg border border-brand-teal/40 bg-[#071B22]/90 px-3 py-1 text-[11px] font-semibold text-brand-accent backdrop-blur-md">
                    Web Command Center + SheikhGo Driver Mobile App
                  </span>
                </div>

                {/* Simulated Operational Telemetry Feed */}
                <div className="mt-5 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-accent">
                    Real-Time Event Pipeline
                  </p>
                  {[
                    {
                      tag: "IGNITION",
                      msg: "Ignition ON & route started — Geofence verified",
                      time: "0.8s latency",
                    },
                    {
                      tag: "AI FUEL",
                      msg: "Idle fuel threshold monitor active across branch fleet",
                      time: "Redis Stream",
                    },
                    {
                      tag: "BILLING",
                      msg: "Completed trip manifest linked to corporate tariff ledger",
                      time: "Auto-Synced",
                    },
                  ].map((ev) => (
                    <div
                      key={ev.tag}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#071B22]/85 px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="rounded bg-brand-teal/20 px-2 py-0.5 font-mono text-[10px] font-bold text-brand-accent">
                          {ev.tag}
                        </span>
                        <span className="text-white/90">{ev.msg}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-brand-muted">
                        {ev.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <Link href="/products#sheikhgo-nexus" className="btn-primary flex-1">
                  Explore SheikhGo Nexus
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    "Hello SheikhGo Technologies, I would like to schedule a live demo of SheikhGo Nexus."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light"
                >
                  Book Live Demo
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 8 Nexus Capability Modules Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nexusModules.map((mod, idx) => (
            <Reveal key={mod.title} delay={(idx % 4) * 0.05}>
              <div className="glass-card flex items-start gap-3.5 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-teal/30 bg-brand-teal/10 text-brand-teal">
                  <mod.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">{mod.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">{mod.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
