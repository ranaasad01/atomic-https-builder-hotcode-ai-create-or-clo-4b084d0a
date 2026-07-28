export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export interface PricingPlan {
  key: string;
  tier: string;
  credits: string;
  price: string;
  priceNote: string;
  creditsNote: string;
  perCredit: string;
  features: string[];
  isPopular: boolean;
  cta: string;
  creditLabel?: string;
  ctaHref: string;
}

export interface FeatureItem {
  key: string;
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  iconBg: string;
}

export const APP_NAME = "Builder by HotCode";
export const APP_TAGLINE =
  "Turn any idea into a production-ready website in under 60 seconds.";
export const APP_TAGLINE_SHORT =
  "Generate production-ready Next.js websites with AI in under 60 seconds.";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Examples", href: "/examples", key: "examples" },
  { label: "FAQ", href: "/faq", key: "faq" },
  { label: "Contact Us", href: "/contact", key: "contact" },
];

export const footerProductLinks = [
  { label: "Generate", href: "/generate", key: "generate" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "Settings", href: "/settings", key: "settings" },
];

export const footerResourceLinks = [
  { label: "Documentation", href: "/docs", key: "docs" },
  { label: "API Reference", href: "/docs/api", key: "api" },
  { label: "Changelog", href: "/changelog", key: "changelog" },
  { label: "FAQ", href: "/faq", key: "faq-resource" },
];

export const footerCompanyLinks = [
  { label: "Contact", href: "/contact", key: "contact-footer" },
];

export const socialLinks = [
  { label: "Twitter / X", href: "https://twitter.com/hotcode", key: "twitter" },
  { label: "GitHub", href: "https://github.com/hotcode", key: "github" },
];

export const pricingPlans: PricingPlan[] = [
  {
    key: "free",
    tier: "Free",
    credits: "50",
    price: "Free",
    priceNote: "forever",
    creditsNote: "50 credits / month",
    perCredit: "",
    creditLabel: "50 credits / month",
    ctaHref: "/generate",
    features: [
      "No credit card required",
      "Live preview",
      "Renews every month",
    ],
    isPopular: false,
    cta: "Get started free",
  },
  {
    key: "starter",
    tier: "Starter",
    credits: "100",
    price: "$10",
    priceNote: "one-time",
    creditsNote: "100 credits",
    perCredit: "~$0.100 / credit",
    creditLabel: "100 credits",
    ctaHref: "/generate",
    features: [
      "Full code export",
      "Live preview",
      "Credits never expire",
    ],
    isPopular: false,
    cta: "Get 100 credits",
  },
  {
    key: "pro",
    tier: "Pro",
    credits: "250",
    price: "$23",
    priceNote: "one-time",
    creditsNote: "250 credits",
    perCredit: "~$0.092 / credit",
    creditLabel: "250 credits",
    ctaHref: "/generate",
    features: [
      "Full code export",
      "Live preview",
      "Credits never expire",
    ],
    isPopular: true,
    cta: "Get 250 credits",
  },
  {
    key: "scale",
    tier: "Scale",
    credits: "500",
    price: "$42",
    priceNote: "one-time",
    creditsNote: "500 credits",
    perCredit: "~$0.084 / credit",
    creditLabel: "500 credits",
    ctaHref: "/generate",
    features: [
      "Full code export",
      "Live preview",
      "Credits never expire",
    ],
    isPopular: false,
    cta: "Get 500 credits",
  },
];
