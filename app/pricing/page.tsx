"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Sparkles, ArrowRight, Zap } from 'lucide-react';
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { pricingPlans } from "@/lib/data";
import { cn } from "@/lib/utils";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const COMPARISON_FEATURES = [
  { feature: "Monthly free credits", free: "50 credits", starter: false, pro: false, scale: false, freeVal: true },
  { feature: "Live preview", free: true, starter: true, pro: true, scale: true },
  { feature: "Full code export", free: false, starter: true, pro: true, scale: true },
  { feature: "Credits never expire", free: false, starter: true, pro: true, scale: true },
  { feature: "No credit card required", free: true, starter: false, pro: false, scale: false },
  { feature: "Next.js + TypeScript output", free: true, starter: true, pro: true, scale: true },
  { feature: "Tailwind CSS styling", free: true, starter: true, pro: true, scale: true },
  { feature: "Framer Motion animations", free: true, starter: true, pro: true, scale: true },
  { feature: "Responsive design", free: true, starter: true, pro: true, scale: true },
  { feature: "Priority support", free: false, starter: false, pro: true, scale: true },
];

const FAQS = [
  {
    q: "What is a credit?",
    a: "One credit equals one website generation. Each time you describe a site and our AI builds it, one credit is consumed. Credits are never wasted on failed builds.",
  },
  {
    q: "Do credits expire?",
    a: "Paid credits never expire. Free plan credits refresh every month. Once you purchase a credit pack, those credits stay in your account until you use them.",
  },
  {
    q: "Can I try before I buy?",
    a: "Yes. The Free plan gives you 50 credits every month with no credit card required. You can generate up to 50 sites per month completely free.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards via Stripe. Payments are processed securely and your card details are never stored on our servers.",
  },
  {
    q: "Can I get a refund?",
    a: "If you have unused credits and are unsatisfied, contact us within 14 days of purchase and we will issue a full refund. No questions asked.",
  },
];

const TIER_ICONS: Record<string, React.ReactNode> = {
  free: <Sparkles className="h-5 w-5 text-white" />,
  starter: <Zap className="h-5 w-5 text-white" />,
  pro: <Sparkles className="h-5 w-5 text-white" />,
  scale: <Zap className="h-5 w-5 text-white" />,
};

const TIER_ICON_BG: Record<string, string> = {
  free: "bg-[var(--accent)]",
  starter: "bg-blue-500",
  pro: "bg-[var(--accent)]",
  scale: "bg-amber-500",
};

function PricingCard({ plan, index }: { plan: (typeof pricingPlans)[0]; index: number }) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 transition-all duration-300",
        plan.isPopular
          ? "border-[var(--accent)] bg-[var(--accent)]/5 shadow-[0_0_0_1px_var(--accent),0_8px_32px_-8px_rgba(139,92,246,0.3)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
      )}
    >
      {plan.isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
            Most Popular
          </span>
        </div>
      )}

      <div className={cn("mb-4 flex h-10 w-10 items-center justify-center rounded-xl", TIER_ICON_BG[plan.key])}>
        {TIER_ICONS[plan.key]}
      </div>

      <p className="text-sm font-medium text-white/60">{plan.creditLabel}</p>

      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-4xl font-bold tracking-tight text-white">{plan.price}</span>
        <span className="text-sm text-white/50">{plan.priceNote}</span>
      </div>

      {plan.perCredit && (
        <p className="mt-1 text-xs text-[var(--accent)]">{plan.perCredit}</p>
      )}

      <ul className="mt-5 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
            <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={plan.ctaHref}
        className={cn(
          "mt-6 flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200",
          plan.isPopular
            ? "bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 hover:shadow-[0_4px_16px_rgba(139,92,246,0.4)]"
            : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
        )}
      >
        {plan.cta}
      </Link>
    </motion.div>
  );
}

function ComparisonTable() {
  const t = useTranslations();
  const tiers = ["free", "starter", "pro", "scale"];
  const tierLabels: Record<string, string> = { free: t("pricing.tierFree"), starter: t("pricing.tierStarter"), pro: t("pricing.tierPro"), scale: t("pricing.tierScale") };

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="border-b border-white/10">
            <th className="px-5 py-4 text-left font-semibold text-white/80">{t("pricing.comparisonFeature")}</th>
            {tiers.map((tier) => (
              <th key={tier} className={cn("px-5 py-4 text-center font-semibold", tier === "pro" ? "text-[var(--accent)]" : "text-white/80")}>
                {tierLabels[tier]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON_FEATURES.map((row, i) => (
            <tr key={row.feature} className={cn("border-b border-white/5", i % 2 === 0 ? "bg-white/[0.01]" : "")}>
              <td className="px-5 py-3.5 text-white/70">{row.feature}</td>
              {tiers.map((tier) => {
                const val = row[tier as keyof typeof row];
                return (
                  <td key={tier} className="px-5 py-3.5 text-center">
                    {typeof val === "boolean" ? (
                      val ? (
                        <Check className="mx-auto h-4 w-4 text-[var(--accent)]" />
                      ) : (
                        <span className="text-white/20">—</span>
                      )
                    ) : typeof val === "string" ? (
                      <span className="text-xs text-white/60">{val}</span>
                    ) : (
                      <span className="text-white/20">—</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-white/8 rounded-2xl border border-white/10">
      {FAQS.map((item, i) => (
        <div key={item.q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
          >
            <span className="font-medium text-white/90">{item.q}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-white/40 transition-transform duration-200",
                open === i && "rotate-180"
              )}
            />
          </button>
          {open === i && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{item.a}</p>
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function PricingPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden px-4 pb-16 pt-24 text-center sm:pt-32">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
          </div>
          <div className="mx-auto max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
              <Sparkles className="h-3 w-3" />
              {t("pricing.badge")}
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              {t("pricing.heroTitle")}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              {t("pricing.heroSubtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Pricing Cards */}
      <Reveal>
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {pricingPlans.map((plan, i) => (
                <PricingCard key={plan.key} plan={plan} index={i} />
              ))}
            </motion.div>

            <div className="mt-8 text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-sm text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {t("pricing.viewAllPlans")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Feature Comparison */}
      <Reveal>
        <section className="px-4 pb-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t("pricing.comparisonTitle")}
              </h2>
              <p className="mt-3 text-sm text-white/50">{t("pricing.comparisonSubtitle")}</p>
            </div>
            <ComparisonTable />
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="px-4 pb-24">
          <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
                  <Check className="h-3 w-3" />
                  {t("pricing.faqBadge")}
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t("pricing.faqTitle")}
                </h2>
                <p className="mt-2 text-sm text-white/50">{t("pricing.faqSubtitle")}</p>
              </div>
              <Link
                href="/faq"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent)]/90"
              >
                {t("pricing.faqViewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <FaqAccordion />
          </div>
        </section>
      </Reveal>

      {/* CTA Banner */}
      <Reveal>
        <section className="px-4 pb-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--accent)] via-purple-600 to-violet-800 px-8 py-16 text-center sm:py-20">
            <div className="pointer-events-none absolute inset-0">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-1 w-1 rounded-full bg-white/30"
                  style={{
                    top: `${10 + (i * 7) % 80}%`,
                    left: `${5 + (i * 13) % 90}%`,
                  }}
                />
              ))}
            </div>
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              <Sparkles className="h-3 w-3" />
              {t("pricing.ctaBadge")}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {t("pricing.ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-white/70">
              {t("pricing.ctaSubtitle")}
            </p>
            <Link
              href="/generate"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              {t("pricing.ctaButton")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}