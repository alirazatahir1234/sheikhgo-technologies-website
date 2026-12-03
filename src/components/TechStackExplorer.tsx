"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { techStackCategories } from "@/data/content";

export default function TechStackExplorer() {
  const [activeTab, setActiveTab] = useState(techStackCategories[0].id);
  const currentCategory =
    techStackCategories.find((cat) => cat.id === activeTab) || techStackCategories[0];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Technology Stack Categories"
        className="flex flex-wrap gap-2.5 border-b border-white/10 pb-5"
      >
        {techStackCategories.map((cat) => {
          const isSelected = cat.id === activeTab;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-brand-teal to-brand-accent text-brand-deep shadow-glow"
                  : "border border-white/10 bg-white/[0.03] text-brand-muted hover:border-brand-teal/40 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="glass-panel mt-6 p-6 sm:p-8">
        <p className="text-sm font-medium text-brand-muted">{currentCategory.description}</p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {currentCategory.items.map((tech) => (
            <div
              key={tech.name}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#071B22]/80 p-4 transition-colors hover:border-brand-teal/40"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
              <div>
                <p className="font-display text-sm font-bold text-white">{tech.name}</p>
                <p className="mt-0.5 text-xs text-brand-muted">{tech.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
