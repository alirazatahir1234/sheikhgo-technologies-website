import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[68vh] items-center justify-center overflow-hidden bg-brand-deep py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="container-wide relative z-10 max-w-xl text-center">
        <span className="section-eyebrow">404 · Route Not Found</span>
        <h1 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base text-brand-muted">
          Explore our flagship SheikhGo Nexus platform, AI & software engineering services, or
          return home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link href="/products" className="btn-outline-light">
            Explore SheikhGo Nexus
          </Link>
        </div>
      </div>
    </section>
  );
}
