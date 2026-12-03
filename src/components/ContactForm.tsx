"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/siteConfig";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  engagementModel: string;
  message: string;
  website: string; // Honeypot
}

const initialForm: FormState = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  interest: "AI & Machine Learning Solutions",
  engagementModel: "Fixed-Scope Turnkey Product Delivery",
  message: "",
  website: "",
};

interface ContactFormProps {
  submitLabel?: string;
}

export default function ContactForm({ submitLabel = "Start Your Project" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      errors.email = "Please enter a valid work or personal email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      errors.message = "Please include at least 15 characters describing your project scope.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedbackMessage(
          data.error || "Unable to submit inquiry right now. Please try again or reach us via WhatsApp."
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message || "Thank you. Your inquiry has been received by our solution architecture desk."
      );
      setForm(initialForm);
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while submitting your inquiry. Please check your connection or use WhatsApp."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-brand-teal/40 bg-brand-teal/10 p-8 text-white"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal text-brand-deep shadow-glow">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold">Inquiry Recorded</h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-muted">{feedbackMessage}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn-outline-light !py-2.5 !text-xs"
          >
            Submit Another Brief
          </button>
          <a
            href={getWhatsAppUrl(
              "Hello SheikhGo Technologies, I just submitted an architecture inquiry on your website."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-2.5 !text-xs"
          >
            <MessageSquare className="h-4 w-4" />
            Fast-Track via WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const inputClasses =
    "mt-1.5 w-full rounded-xl border border-white/15 bg-[#05141A]/90 px-4 py-3 text-sm text-white placeholder:text-brand-muted/60 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30 transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-950/60 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          <div>
            <p className="font-semibold text-white">Submission Error</p>
            <p className="mt-0.5">{feedbackMessage}</p>
          </div>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Full Name <span className="text-brand-accent">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your Name"
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={inputClasses}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Work Email <span className="text-brand-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputClasses}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Organization Name"
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+971 / +966 / +49 / +92 ..."
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="interest"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Service or Product Required
          </label>
          <select
            id="interest"
            name="interest"
            value={form.interest}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="SheikhGo Nexus — Fleet & GPS Tracking ERP">
              SheikhGo Nexus — Fleet & GPS Tracking ERP
            </option>
            <option value="AI & Machine Learning Solutions">AI & Machine Learning Solutions</option>
            <option value="Custom Software Development">Custom Software Development</option>
            <option value="Enterprise ERP Solutions">Enterprise ERP Solutions</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="Cloud & DevOps Solutions">Cloud & DevOps Solutions</option>
            <option value="IT Consultancy & Digital Transformation">
              IT Consultancy & Digital Transformation
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="engagementModel"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Engagement Preference
          </label>
          <select
            id="engagementModel"
            name="engagementModel"
            value={form.engagementModel}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="Fixed-Scope Turnkey Product Delivery">
              Fixed-Scope Turnkey Product Delivery
            </option>
            <option value="Dedicated Engineering Pod / Augmentation">
              Dedicated Engineering Pod / Augmentation
            </option>
            <option value="Managed Cloud SLA / SheikhGo Nexus SaaS">
              Managed Cloud SLA / SheikhGo Nexus SaaS
            </option>
            <option value="Discovery & BRD Sprint First">Discovery & BRD Sprint First</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-brand-muted"
        >
          Project Description <span className="text-brand-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Describe your business objectives, current workflows, fleet/branch scale, or desired timeline..."
          aria-invalid={Boolean(fieldErrors.message)}
          className={inputClasses}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>
        )}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <p className="text-xs text-brand-muted">
          Mutual NDA available prior to discovery. Response within 1 business day.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
