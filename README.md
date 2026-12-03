# SheikhGo Technologies — Premium AI & Enterprise Engineering Website

**Tagline:** *"Engineering Intelligent Digital Futures"*

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **GSAP ScrollTrigger**.

---

## Brand & Design System

- **Deep Background:** `#071B22`
- **Dark Teal Surface:** `#0E3A45`
- **Primary Teal:** `#1DBF9F`
- **Secondary Accent:** `#35D6B2`
- **Typography:** `Plus Jakarta Sans` (Headings) · `Inter` (Body & SemiBold Actions)

---

## Route Architecture

- `/` — Interactive 3D Digital Globe Hero, Verified Metrics, 8 3D-Tilt Service Cards, Solutions Overview, 6 Industries, SheikhGo Nexus 3D Telemetry Showcase, Tech Stack Matrix, GSAP 6-Stage Process Timeline, About & Leadership, and Consultation Form
- `/services` — Complete Engineering Services Hub + Tech Matrix + Engagement Models
- `/services/ai-machine-learning` — AI & Machine Learning Solutions
- `/services/software-development` — Custom Software Development
- `/services/web-development` — Web Development
- `/services/mobile-development` — Mobile App Development
- `/services/erp-solutions` — Enterprise ERP Solutions
- `/services/fleet-management` — Fleet Management & GPS Tracking
- `/services/cloud-devops` — Cloud & DevOps Solutions
- `/services/it-consultancy` — IT Consultancy & Digital Transformation
- `/products` & `/solutions` — Flagship **SheikhGo Nexus**, SheikhGo Fleet ERP, Travel Management Solutions, and Custom Enterprise Systems
- `/industries` — Transportation & Logistics, Travel & Tourism, Healthcare, Construction, Retail & E-commerce, Agriculture, and Public Sector
- `/about`, `/team`, `/careers` — Company Story, Principal Solution Architecture Leadership, Engineering Pods, and Open Roles
- `/portfolio` & `/insights/[slug]` — Production Case Studies & Technical Articles
- `/contact` & `/api/contact` — Validated Rate-Limited Consultation Form (Resend or Webhook ready) + WhatsApp & Verified HQ
- `/sitemap.xml` & `/robots.txt` — Dynamic Production SEO

---

## Local Development & Verification

```bash
npm install
cp .env.example .env.local
npm run dev     # Start local dev server on http://localhost:3000
npm run lint    # ESLint & Next.js checks
npm run build   # Production build verification
```

---

## Vercel + Hostinger Domain Deployment Guide

1. **Import Repository into Vercel:**
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next` (default)
2. **Environment Variables (Vercel Project Settings → Environment Variables):**
   - `NEXT_PUBLIC_SITE_URL=https://sheikhgo.com`
   - `NEXT_PUBLIC_COMPANY_EMAIL=info@sheikhgo.com`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=923177368305`
   - `NEXT_PUBLIC_WHATSAPP_DISPLAY=+92 317 7368305`
   - **Contact Form Delivery (configure one, server-only — never prefix secrets with `NEXT_PUBLIC_`):**
     - **Option A (Resend):** `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL=info@sheikhgo.com`, `CONTACT_FROM_EMAIL=noreply@sheikhgo.com`
     - **Option B (CRM / Slack / n8n Webhook):** `CONTACT_WEBHOOK_URL=https://...`
3. **Hostinger DNS Configuration (`sheikhgo.com`):**
   - Add `A` record: Host `@` → Value `76.76.21.21`
   - Add `CNAME` record: Host `www` → Value `cname.vercel-dns.com`
   - Keep all existing `MX`, `SPF`, `DKIM`, and `DMARC` records intact so `@sheikhgo.com` email continues uninterrupted.
   - Vercel automatically provisions and renews **HTTPS / SSL** certificates once DNS propagates.
