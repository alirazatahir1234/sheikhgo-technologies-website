export const siteConfig = {
  name: "SheikhGo Technologies",
  shortName: "SheikhGo",
  tagline: "Engineering Intelligent Digital Futures",
  description:
    "We build intelligent software, AI-powered solutions, and enterprise technology that accelerate business growth.",
  extendedDescription:
    "SheikhGo Technologies is an international IT consultancy, software engineering, and AI solutions company delivering enterprise ERP platforms, custom software, cloud modernization, and SheikhGo Nexus fleet intelligence globally.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sheikhgo.com",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@sheikhgo.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923177368305",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+92 317 7368305",
  regions: [
    { code: "MEA", label: "Middle East & UAE" },
    { code: "KSA", label: "Saudi Arabia" },
    { code: "EU", label: "Germany & Europe" },
    { code: "PK", label: "Pakistan HQ" },
  ],
  address: {
    street: "1st Floor, 08 Rose Commercial, Opposite Soneri Bank, Main Boulevard, Multan Road",
    city: "Lahore",
    postalCode: "54000",
    country: "Pakistan",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  companyMenuLinks: [
    {
      label: "About SheikhGo",
      href: "/about",
      description: "Mission, vision, engineering philosophy & global footprint",
    },
    {
      label: "Leadership & Team",
      href: "/team",
      description: "Principal solution architects & specialized engineering pods",
    },
    {
      label: "Careers",
      href: "/careers",
      description: "Join our AI, .NET, React & IoT engineering practice",
    },
    {
      label: "Case Studies",
      href: "/portfolio",
      description: "Production architectures & verified enterprise outcomes",
    },
    {
      label: "Engineering Insights",
      href: "/insights",
      description: "Technical blueprints on ERP, GT06 telemetry & applied AI",
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    "Hello SheikhGo Technologies, I would like to book a consultation regarding AI solutions, custom enterprise software, or SheikhGo Nexus.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
