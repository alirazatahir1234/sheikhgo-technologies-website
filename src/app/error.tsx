"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw, ArrowLeft } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-brand-deep py-20">
      <div className="container-wide max-w-xl text-center">
        <span className="section-eyebrow">Unexpected Runtime State</span>
        <h1 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
          Something interrupted this view.
        </h1>
        <p className="mt-4 text-sm text-brand-muted">
          You can retry rendering this section or return to the SheikhGo Technologies homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => reset()} className="btn-primary">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link href="/" className="btn-outline-light">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
