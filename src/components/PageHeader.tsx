import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; href: string };
  children?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  parentBreadcrumb,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-brand-deep py-16 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-brand-teal/15 blur-3xl"
      />

      <div className="container-wide relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-brand-muted">
          <Link href="/" className="transition-colors hover:text-brand-teal">
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-white/30" />
              <Link href={parentBreadcrumb.href} className="transition-colors hover:text-brand-teal">
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-white/30" />
          <span className="font-semibold text-brand-accent">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <span className="section-eyebrow">{eyebrow}</span>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">{description}</p>
          {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
