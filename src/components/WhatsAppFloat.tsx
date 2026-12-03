"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/siteConfig";

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with SheikhGo Technologies on WhatsApp at ${siteConfig.whatsappDisplay}`}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-brand-teal/40 bg-[#08242E]/90 px-4 py-2.5 text-sm font-semibold text-white shadow-elevated backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-accent to-brand-teal text-brand-deep transition-transform group-hover:scale-105">
        <MessageCircle className="h-4 w-4 fill-current" />
      </span>
      <span className="hidden pr-1 text-xs font-semibold tracking-wide sm:inline">
        Talk to an Architect
      </span>
    </a>
  );
}
