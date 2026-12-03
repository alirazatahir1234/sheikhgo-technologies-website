"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Radar,
  BrainCircuit,
  Code2,
  Globe,
  Smartphone,
  Boxes,
  CloudCog,
  Compass,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import { servicesCatalog, productsCatalog } from "@/lib/constants/companyData";
import BrandLogo from "@/components/common/BrandLogo";

const iconMap = {
  BrainCircuit,
  Code2,
  Globe,
  Smartphone,
  Boxes,
  Radar,
  CloudCog,
  Compass,
};

type DropdownKey = "services" | "products" | "about" | null;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-teal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-deep"
      >
        Skip to main content
      </a>

      {/* Top Global Utility Strip */}
      <div className="hidden border-b border-white/[0.07] bg-[#051318]/90 text-xs text-brand-muted backdrop-blur-md lg:block">
        <div className="container-wide flex h-9 items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe2 className="h-3.5 w-3.5 text-brand-teal" />
            <span className="font-medium text-white/90">International Engineering Delivery:</span>
            <span>UAE · Saudi Arabia · Europe · Pakistan</span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/products#sheikhgo-nexus"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-accent transition-colors hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-teal animate-pulse" />
              Flagship: SheikhGo Nexus Fleet ERP
            </Link>
            <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-white">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Glassmorphic Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-brand-teal/20 bg-[#071B22]/85 shadow-elevated backdrop-blur-2xl"
            : "border-b border-white/[0.08] bg-[#071B22]/65 backdrop-blur-xl"
        }`}
      >
        <div className="container-wide flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="group focus-visible:outline-none"
            aria-label="SheikhGo Technologies Home"
          >
            <BrandLogo priority />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-1">
            {siteConfig.navLinks.map((item) => {
              const isCompanyActive =
                item.href === "/about" &&
                ["/about", "/team", "/careers", "/portfolio", "/insights"].some(
                  (p) => pathname === p || pathname.startsWith(`${p}/`)
                );
              const isProductsActive =
                item.href === "/products" &&
                (pathname === "/products" ||
                  pathname.startsWith("/products/") ||
                  pathname === "/solutions");
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : isCompanyActive ||
                    isProductsActive ||
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              const dropdownKey: DropdownKey =
                item.href === "/services"
                  ? "services"
                  : item.href === "/products"
                  ? "products"
                  : item.href === "/about"
                  ? "about"
                  : null;

              if (dropdownKey) {
                const isOpen = activeDropdown === dropdownKey;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(dropdownKey)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-brand-teal/15 font-semibold text-brand-accent ring-1 ring-brand-teal/30"
                            : "text-brand-muted hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} menu`}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setActiveDropdown((prev) => (prev === dropdownKey ? null : dropdownKey))
                        }
                        className="ml-0.5 rounded-md p-1 text-brand-muted hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-brand-teal" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className={`absolute top-full pt-3 ${
                            dropdownKey === "services"
                              ? "-left-24 w-[680px]"
                              : "left-0 w-[420px]"
                          }`}
                        >
                          <div className="overflow-hidden rounded-2xl border border-brand-teal/25 bg-[#08212A]/95 p-4 shadow-elevated backdrop-blur-2xl">
                            {dropdownKey === "services" && (
                              <>
                                <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
                                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-accent">
                                    Core Engineering & AI Services
                                  </span>
                                  <Link
                                    href="/services"
                                    className="text-xs font-semibold text-brand-muted hover:text-brand-teal"
                                  >
                                    View All Services →
                                  </Link>
                                </div>
                                <div className="mt-3 grid grid-cols-2 gap-1.5">
                                  {servicesCatalog.map((srv) => {
                                    const Icon = iconMap[srv.iconName];
                                    return (
                                      <Link
                                        key={srv.slug}
                                        href={`/services/${srv.slug}`}
                                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                                      >
                                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-teal/25 bg-brand-teal/10 text-brand-teal transition-colors group-hover:bg-brand-teal group-hover:text-brand-deep">
                                          <Icon className="h-4 w-4" />
                                        </span>
                                        <div>
                                          <p className="text-sm font-semibold text-white group-hover:text-brand-accent">
                                            {srv.shortTitle}
                                          </p>
                                          <p className="mt-0.5 line-clamp-1 text-xs text-brand-muted">
                                            {srv.tagline}
                                          </p>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </>
                            )}

                            {dropdownKey === "products" && (
                              <>
                                <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
                                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-accent">
                                    Enterprise Products & Suites
                                  </span>
                                  <Link
                                    href="/products"
                                    className="text-xs font-semibold text-brand-muted hover:text-brand-teal"
                                  >
                                    All Products →
                                  </Link>
                                </div>
                                <div className="mt-3 space-y-1.5">
                                  {productsCatalog.map((prod) => (
                                    <Link
                                      key={prod.id}
                                      href={`/products#${prod.id}`}
                                      className={`group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                                        prod.isFlagship
                                          ? "border border-brand-teal/30 bg-brand-teal/10 hover:bg-brand-teal/15"
                                          : "hover:bg-white/[0.06]"
                                      }`}
                                    >
                                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0E3A45] text-brand-teal ring-1 ring-brand-teal/30">
                                        {prod.isFlagship ? (
                                          <Radar className="h-4 w-4" />
                                        ) : (
                                          <Sparkles className="h-4 w-4" />
                                        )}
                                      </span>
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                          <p className="text-sm font-semibold text-white group-hover:text-brand-accent">
                                            {prod.name}
                                          </p>
                                          {prod.isFlagship && (
                                            <span className="rounded-full bg-brand-teal px-2 py-0.5 text-[10px] font-bold uppercase text-brand-deep">
                                              Flagship
                                            </span>
                                          )}
                                        </div>
                                        <p className="mt-0.5 line-clamp-1 text-xs text-brand-muted">
                                          {prod.tagline}
                                        </p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </>
                            )}

                            {dropdownKey === "about" && (
                              <>
                                <p className="border-b border-white/10 px-3 pb-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-accent">
                                  Company & Engineering Practice
                                </p>
                                <div className="mt-2.5 space-y-1">
                                  {siteConfig.companyMenuLinks.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]"
                                    >
                                      <p className="text-sm font-semibold text-white hover:text-brand-accent">
                                        {sub.label}
                                      </p>
                                      <p className="mt-0.5 text-xs text-brand-muted">
                                        {sub.description}
                                      </p>
                                    </Link>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-brand-teal/15 font-semibold text-brand-accent ring-1 ring-brand-teal/30"
                      : "text-brand-muted hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:border-brand-teal/60 hover:bg-brand-teal/10"
            >
              <MessageSquare className="h-3.5 w-3.5 text-brand-teal" />
              WhatsApp
            </a>
            <Link href="/contact" className="btn-primary !px-5 !py-2.5 !text-xs">
              Get a Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] p-2.5 text-white hover:border-brand-teal/50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-brand-teal/25 bg-[#071B22]/98 px-4 pb-6 pt-3 shadow-elevated backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <Link
                href="/"
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  pathname === "/"
                    ? "bg-brand-teal/15 font-semibold text-brand-accent"
                    : "text-brand-muted hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                Home
              </Link>

              {/* Services Accordion */}
              <div>
                <div className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-brand-muted hover:bg-white/[0.05] hover:text-white">
                  <Link href="/services" className="flex-1">
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-label="Expand Services"
                    onClick={() =>
                      setMobileSection((prev) => (prev === "services" ? null : "services"))
                    }
                    className="rounded-lg p-1 text-brand-teal"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSection === "services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileSection === "services" && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-brand-teal/25 pl-3">
                    {servicesCatalog.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm text-brand-muted hover:text-brand-accent"
                      >
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Products Accordion */}
              <div>
                <div className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-brand-muted hover:bg-white/[0.05] hover:text-white">
                  <Link href="/products" className="flex-1">
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-label="Expand Products"
                    onClick={() =>
                      setMobileSection((prev) => (prev === "products" ? null : "products"))
                    }
                    className="rounded-lg p-1 text-brand-teal"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSection === "products" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileSection === "products" && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-brand-teal/25 pl-3">
                    {productsCatalog.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/products#${prod.id}`}
                        className="block rounded-lg px-3 py-2 text-sm text-brand-muted hover:text-brand-accent"
                      >
                        {prod.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  pathname === "/industries"
                    ? "bg-brand-teal/15 font-semibold text-brand-accent"
                    : "text-brand-muted hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                Industries
              </Link>

              {/* About Accordion */}
              <div>
                <div className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-brand-muted hover:bg-white/[0.05] hover:text-white">
                  <Link href="/about" className="flex-1">
                    About
                  </Link>
                  <button
                    type="button"
                    aria-label="Expand About"
                    onClick={() => setMobileSection((prev) => (prev === "about" ? null : "about"))}
                    className="rounded-lg p-1 text-brand-teal"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSection === "about" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileSection === "about" && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-brand-teal/25 pl-3">
                    {siteConfig.companyMenuLinks.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block rounded-lg px-3 py-2 text-sm text-brand-muted hover:text-brand-accent"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  pathname === "/contact"
                    ? "bg-brand-teal/15 font-semibold text-brand-accent"
                    : "text-brand-muted hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                Contact
              </Link>
            </nav>

            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light w-full justify-center"
              >
                <MessageSquare className="h-4 w-4 text-brand-teal" />
                WhatsApp Direct
              </a>
              <Link href="/contact" className="btn-primary w-full justify-center">
                Get a Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
