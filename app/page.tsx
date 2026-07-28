"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Check, Sparkles, Zap, Download, Eye, ChevronDown } from 'lucide-react';
import { useState } from "react";

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const heroItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const featureIcons = [Sparkles, Check, Eye, Zap, Download, ArrowRight];

export default function HomePage() {
  const t = useTranslations();

  const heroItems = t.raw("hero") as {
    type: string;
    text?: string;
    value?: string;
    label?: string;
  }[];
  const features = t.raw("features-grid") as {
    title: string;
    badge: string;
    badgeLabel: string;
    description: string;
  }[];
  const steps = t.raw("how-it-works") as {
    number: string;
    title: string;
    description: string;
  }[];
  const examples = t.raw("examples-carousel") as {
    title: string;
    description: string;
    time: string;
    image: string;
  }[];
  const pricingTiers = t.raw("pricing-preview") as {
    tier: string;
    price: string;
    priceNote: string;
    creditsNote: string;
    perCredit: string;
    features: string[];
    isPopular: boolean;
    cta: string;
  }[];
  const faqs = t.raw("faq-preview") as {
    question: string;
    answer: string;
  }[];
  const ctaBanner = t.raw("cta-banner") as {
    type: string;
    text: string;
  }[];

  const badge = heroItems.find((i) => i.type === "badge")?.text ?? "";
  const headline = heroItems.find((i) => i.type === "headline")?.text ?? "";
  const subheadline = heroItems.find((i) => i.type === "subheadline")?.text ?? "";
  const ctaPrimary = heroItems.find((i) => i.type === "cta-primary")?.text ?? "";
  const ctaSecondary = heroItems.find((i) => i.type === "cta-secondary")?.text ?? "";
  const stats = heroItems.filter((i) => i.type === "stat");

  const ctaHeading = ctaBanner.find((i) => i.type === "heading")?.text ?? "";
  const ctaBody = ctaBanner.find((i) => i.type === "body")?.text ?? "";
  const ctaButton = ctaBanner.find((i) => i.type === "cta")?.text ?? "";

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="bg-[var(--bg-base)] text-[var(--text-primary)] overflow-x-hidden">

      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-20 px-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[700px] h-[500px] rounded-full bg-[var(--brand-primary)]/10 blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center gap-6"
          >
            <motion.span
              variants={heroItem}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-sm font-medium"
            >
              <Sparkles size={14} />
              {badge}
            </motion.span>

            <motion.h1
              variants={heroItem}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance leading-[1.08]"
            >
              {headline}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="max-w-2xl text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed text-pretty"
            >
              {subheadline}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-col sm:flex-row gap-3 mt-2"
            >
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--brand-primary)] text-[var(--brand-on-primary)] font-semibold text-base shadow-[0_2px_8px_rgba(0,0,0,0.18)] hover:brightness-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                {ctaPrimary}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 bg-white/5 text-[var(--text-primary)] font-semibold text-base hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                {ctaSecondary}
              </Link>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap justify-center gap-x-10 gap-y-4 mt-6 pt-6 border-t border-white/8 w-full max-w-xl"
            >
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-0.5">
                  <span className="text-2xl font-bold text-[var(--brand-primary)]">
                    {s.value}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] uppercase tracking-widest">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <Reveal>
        <section className="py-24 px-6 bg-white/[0.02] border-y border-white/6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t("generate.howTitle")}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                {t("generate.howSubtitle")}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-0 relative">
              <div
                aria-hidden
                className="hidden md:block absolute top-8 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/40 to-transparent"
              />
              {steps.map((step, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="relative flex flex-col items-center text-center px-6 py-8">
                    <div className="w-14 h-14 rounded-full bg-[var(--brand-primary)]/15 border border-[var(--brand-primary)]/30 flex items-center justify-center mb-5 text-[var(--brand-primary)] font-bold text-lg z-10 relative">
                      {step.number}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FEATURES GRID */}
      <Reveal>
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t("generate.featuresTitle")}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                {t("generate.featuresSubtitle")}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feat, i) => {
                const Icon = featureIcons[i] ?? Sparkles;
                return (
                  <Reveal key={i} delay={i * 0.07}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="group relative rounded-2xl border border-white/8 bg-white/[0.03] p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)] hover:border-[var(--brand-primary)]/30 hover:bg-white/[0.06] transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-xl bg-[var(--brand-primary)]/15 flex items-center justify-center text-[var(--brand-primary)]">
                          <Icon size={18} />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-secondary)] bg-white/5 border border-white/8 rounded-full px-2.5 py-1">
                          {feat.badge}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold mb-1.5">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* EXAMPLES STRIP */}
      <Reveal>
        <section className="py-24 px-6 bg-white/[0.02] border-y border-white/6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                  {t("examples.badge")}
                </span>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                  {t("examples.hero.title")}
                </h2>
                <p className="mt-2 text-[var(--text-secondary)] max-w-md">
                  {t("examples.hero.subtitle")}
                </p>
              </div>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] hover:underline underline-offset-4 transition-all"
              >
                {t("examples.cta.button")}
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {examples.slice(0, 6).map((ex, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="group rounded-2xl overflow-hidden border border-white/8 bg-white/[0.03] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)] hover:border-[var(--brand-primary)]/30 transition-all duration-300"
                  >
                    <div className="relative h-44 overflow-hidden bg-white/5">
                      <img
                        src={ex.image}
                        alt={ex.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute bottom-3 right-3 text-[10px] font-semibold bg-black/60 backdrop-blur-sm text-white/80 px-2.5 py-1 rounded-full border border-white/10">
                        {ex.time}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-sm mb-1">{ex.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                        {ex.description}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* PRICING PREVIEW */}
      <Reveal>
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t("pricing.badge")}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                {t("pricing.heroTitle")}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">
                {t("pricing.heroSubtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pricingTiers.map((tier, i) => {
                const cardClass = tier.isPopular
                  ? "border-[var(--brand-primary)]/60 bg-[var(--brand-primary)]/8 shadow-[0_0_0_1px_var(--brand-primary),0_8px_32px_-8px_rgba(0,0,0,0.3)]"
                  : "border-white/8 bg-white/[0.03] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)]";
                const ctaClass = tier.isPopular
                  ? "bg-[var(--brand-primary)] text-[var(--brand-on-primary)] hover:brightness-110"
                  : "border border-white/10 bg-white/5 hover:bg-white/10 text-[var(--text-primary)]";
                return (
                  <Reveal key={i} delay={i * 0.08}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={"relative rounded-2xl border p-6 flex flex-col gap-5 transition-all duration-300 " + cardClass}
                    >
                      {tier.isPopular && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest bg-[var(--brand-primary)] text-[var(--brand-on-primary)] px-3 py-1 rounded-full">
                          Most Popular
                        </span>
                      )}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                          {tier.tier}
                        </p>
                        <div className="flex items-baseline gap-1 mt-2">
                          <span className="text-3xl font-extrabold">{tier.price}</span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {tier.priceNote}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--brand-primary)] mt-1 font-medium">
                          {tier.creditsNote}
                        </p>
                      </div>

                      <ul className="flex flex-col gap-2 flex-1">
                        {tier.features.map((f, fi) => (
                          <li key={fi} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                            <Check size={12} className="text-[var(--brand-primary)] shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/pricing"
                        className={"mt-auto text-center text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] " + ctaClass}
                      >
                        {tier.cta}
                      </Link>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>

            <p className="text-center text-xs text-[var(--text-secondary)] mt-6">
              {t("pricing.ctaSubtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* FAQ PREVIEW */}
      <Reveal>
        <section className="py-24 px-6 bg-white/[0.02] border-y border-white/6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t("faq.badge")}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                {t("faq.hero.title")}
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-white/8">
              {faqs.map((faq, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="py-4">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-lg px-1"
                      aria-expanded={openFaq === i}
                    >
                      <span className="text-sm font-semibold group-hover:text-[var(--brand-primary)] transition-colors duration-200">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="shrink-0 text-[var(--text-secondary)]"
                      >
                        <ChevronDown size={16} />
                      </motion.span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={
                        openFaq === i
                          ? { height: "auto", opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-1 px-1 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] hover:underline underline-offset-4"
              >
                {t("pricing.faqViewAll")}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* CTA BANNER */}
      <Reveal>
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative rounded-3xl border border-[var(--brand-primary)]/25 bg-[var(--brand-primary)]/8 p-12 text-center overflow-hidden shadow-[0_24px_64px_-16px_rgba(0,0,0,0.4)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="w-96 h-48 rounded-full bg-[var(--brand-primary)]/20 blur-[80px]" />
              </div>
              <div className="relative z-10 flex flex-col items-center gap-5">
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">
                  {ctaHeading}
                </h2>
                <p className="text-[var(--text-secondary)] max-w-lg leading-relaxed text-pretty">
                  {ctaBody}
                </p>
                <Link
                  href="/generate"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-[var(--brand-on-primary)] font-bold text-base shadow-[0_2px_8px_rgba(0,0,0,0.2)] hover:brightness-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  {ctaButton}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
