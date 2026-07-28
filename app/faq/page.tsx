"use client";
import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import { ChevronDown, MessageCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const chevronVariants: Variants = {
  open: { rotate: 180 },
  closed: { rotate: 0 },
};

const contentVariants: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  category: string;
  items: FaqItem[];
}

const FAQ_DATA: FaqCategory[] = [
  {
    category: "General",
    items: [
      {
        q: "What is Builder by HotCode?",
        a: "Builder by HotCode is an AI-powered website generator that turns plain-English descriptions into production-ready websites in under 60 seconds. You describe what you want, and our AI builds a complete, responsive site with clean TypeScript code, modern design, and full responsiveness.",
      },
      {
        q: "Do I need coding experience to use Builder?",
        a: "Not at all. Builder is designed for everyone — from non-technical founders and designers to experienced developers who want to move faster. Just describe your vision in plain English and the AI handles the rest.",
      },
      {
        q: "What kinds of websites can I build?",
        a: "You can build landing pages, portfolios, SaaS marketing sites, e-commerce storefronts, dashboards, blogs, and more. If you can describe it, Builder can generate it.",
      },
    ],
  },
  {
    category: "Pricing",
    items: [
      {
        q: "How does the credit system work?",
        a: "Each website generation costs credits. The Free plan gives you 50 credits per month at no cost. Paid plans are one-time credit bundles that never expire — buy once, use whenever you need them.",
      },
      {
        q: "Do unused credits roll over or expire?",
        a: "Credits from paid plans (Starter, Pro, Scale) never expire. Free plan credits reset every month and do not roll over.",
      },
      {
        q: "Can I upgrade or buy more credits at any time?",
        a: "Yes. You can purchase any credit bundle at any time from the Pricing page. There are no subscriptions — just top up when you need more.",
      },
      {
        q: "Is there a free trial?",
        a: "The Free plan is your trial — no credit card required. You get 50 credits every month to explore the platform at no cost.",
      },
    ],
  },
  {
    category: "Technical",
    items: [
      {
        q: "What technology stack does Builder use?",
        a: "Builder generates Next.js 14 App Router projects with TypeScript, Tailwind CSS, and framer-motion. The output is clean, typed, production-ready code you can deploy anywhere.",
      },
      {
        q: "Can I preview my site before downloading?",
        a: "Yes. Every generated site includes a live preview so you can see exactly how it looks and behaves before you export the code.",
      },
    ],
  },
  {
    category: "Export",
    items: [
      {
        q: "How do I export my generated website?",
        a: "On any paid plan (Starter, Pro, or Scale), you can download the full source code as a ZIP file. The exported project is a standard Next.js app ready to deploy to Vercel, Netlify, or any hosting provider.",
      },
      {
        q: "Can I edit the code after exporting?",
        a: "Absolutely. The exported code is yours to keep and modify. It follows standard Next.js conventions, so any developer can pick it up and continue building.",
      },
    ],
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/8 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-sm leading-relaxed text-white/90">{item.q}</span>
        <motion.span
          variants={chevronVariants}
          animate={isOpen ? "open" : "closed"}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex-shrink-0 text-white/40"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-sm leading-relaxed text-white/60">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  const t = useTranslations();

  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "General-0": true,
  });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero Section */}
      <Reveal>
        <section className="relative overflow-hidden px-4 pb-16 pt-24 text-center sm:pb-20 sm:pt-32">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t("faq.badge")}
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              {t("faq.hero.title")}
            </h1>
            <p className="mt-4 text-pretty text-base leading-relaxed text-white/60 sm:text-lg">
              {t("faq.hero.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* FAQ Categories */}
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <div className="space-y-10">
          {FAQ_DATA.map((cat, catIdx) => (
            <Reveal key={cat.category} delay={catIdx * 0.07}>
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-block rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {cat.category}
                  </span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03]">
                  {cat.items.map((item, itemIdx) => {
                    const key = `${cat.category}-${itemIdx}`;
                    return (
                      <AccordionItem
                        key={key}
                        item={item}
                        isOpen={!!openItems[key]}
                        onToggle={() => toggleItem(key)}
                      />
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-4 pb-24">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-8 py-10 text-center">
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(139,92,246,0.1) 0%, transparent 70%)",
              }}
            />
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t("faq.cta.badge")}
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("faq.cta.title")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              {t("faq.cta.subtitle")}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--accent)]/90 hover:shadow-[0_0_24px_rgba(139,92,246,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60"
            >
              {t("faq.cta.button")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}