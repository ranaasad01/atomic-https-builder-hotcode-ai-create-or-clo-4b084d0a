"use client";

import { useState, useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Eye, ExternalLink } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const EXAMPLES = [
  {
    id: "1",
    title: "Alex Chen Portfolio",
    category: "Portfolio",
    description: "A sleek developer portfolio with dark theme, project showcase, and contact form.",
    gradient: "from-violet-600 via-purple-500 to-indigo-600",
    accentColor: "#7C3AED",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    prompt: "Create a modern developer portfolio for Alex Chen",
  },
  {
    id: "2",
    title: "ShopNest E-commerce",
    category: "E-commerce",
    description: "Full-featured online store with product grid, cart, and checkout flow.",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    accentColor: "#10B981",
    tags: ["React", "Tailwind", "Stripe"],
    prompt: "Build an e-commerce store for handmade goods",
  },
  {
    id: "3",
    title: "LaunchPad SaaS",
    category: "SaaS",
    description: "Marketing landing page for a project management SaaS with pricing and testimonials.",
    gradient: "from-blue-600 via-blue-500 to-sky-500",
    accentColor: "#2563EB",
    tags: ["Next.js", "Tailwind", "shadcn/ui"],
    prompt: "Create a SaaS landing page for a project management tool",
  },
  {
    id: "4",
    title: "Bloom Agency",
    category: "Landing Page",
    description: "Creative agency landing page with bold typography, case studies, and team section.",
    gradient: "from-pink-500 via-rose-500 to-red-500",
    accentColor: "#EC4899",
    tags: ["React", "GSAP", "Tailwind"],
    prompt: "Design a creative agency website called Bloom",
  },
  {
    id: "5",
    title: "TechPulse Blog",
    category: "Blog",
    description: "Clean tech blog with article grid, categories, author profiles, and newsletter signup.",
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    accentColor: "#F59E0B",
    tags: ["Next.js", "MDX", "Tailwind"],
    prompt: "Build a tech blog called TechPulse",
  },
  {
    id: "6",
    title: "FitTrack Dashboard",
    category: "SaaS",
    description: "Fitness tracking SaaS with workout logs, progress charts, and goal setting.",
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    accentColor: "#22C55E",
    tags: ["React", "Recharts", "TypeScript"],
    prompt: "Create a fitness tracking dashboard called FitTrack",
  },
  {
    id: "7",
    title: "Luxe Jewelry Store",
    category: "E-commerce",
    description: "Premium jewelry e-commerce with product zoom, wishlist, and elegant checkout.",
    gradient: "from-yellow-600 via-amber-500 to-orange-500",
    accentColor: "#D97706",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    prompt: "Build a luxury jewelry store called Luxe",
  },
  {
    id: "8",
    title: "Maya Rivera Art",
    category: "Portfolio",
    description: "Visual artist portfolio with masonry gallery, exhibition history, and commission form.",
    gradient: "from-fuchsia-600 via-purple-500 to-violet-600",
    accentColor: "#A855F7",
    tags: ["React", "Tailwind", "Lightbox"],
    prompt: "Create an art portfolio for Maya Rivera",
  },
  {
    id: "9",
    title: "Horizon Startup",
    category: "Landing Page",
    description: "Startup landing page with animated hero, feature highlights, and investor CTA.",
    gradient: "from-sky-500 via-blue-500 to-indigo-600",
    accentColor: "#0EA5E9",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
    prompt: "Design a startup landing page called Horizon",
  },
];

const FEATURED = [
  {
    id: "f1",
    title: "Alex Chen Portfolio",
    subtitle: "Developer Portfolio",
    description:
      "A fully responsive developer portfolio built in under 60 seconds. Features a dark hero with animated text, a filterable project grid, a skills section, and a working contact form — all generated from a single prompt.",
    gradient: "from-violet-700 via-purple-600 to-indigo-700",
    specs: [
      { label: "Framework", value: "Next.js 14" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Animation", value: "Framer Motion" },
      { label: "Build time", value: "< 60s" },
    ],
    prompt: "Create a modern developer portfolio for Alex Chen with dark theme",
    href: "/generate",
  },
  {
    id: "f2",
    title: "ShopNest E-commerce",
    subtitle: "Online Store",
    description:
      "A complete e-commerce storefront with product listings, a shopping cart, category filters, and a Stripe-ready checkout page. Generated from a plain-English description with zero manual coding.",
    gradient: "from-emerald-600 via-teal-500 to-cyan-600",
    specs: [
      { label: "Framework", value: "Next.js 14" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Payments", value: "Stripe-ready" },
      { label: "Build time", value: "< 60s" },
    ],
    prompt: "Build a full e-commerce store for handmade goods called ShopNest",
    href: "/generate",
  },
];

const CATEGORY_LIST = ["All", "Portfolio", "E-commerce", "SaaS", "Landing Page", "Blog"] as const;
type Category = (typeof CATEGORY_LIST)[number];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export default function ExamplesPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? EXAMPLES
        : EXAMPLES.filter((ex) => ex.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <Reveal>
        <section className="relative pt-24 pb-16 text-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.12) 0%, transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-3xl px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {t("examples.badge")}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl"
            >
              {t("examples.hero.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg"
            >
              {t("examples.hero.subtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Filter Bar */}
      <Reveal delay={0.05}>
        <section className="pb-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {CATEGORY_LIST.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium border transition-all duration-200",
                    activeCategory === cat
                      ? "bg-[var(--accent)] text-white border-[var(--accent)] shadow-[0_0_12px_rgba(124,58,237,0.3)]"
                      : "bg-white/5 text-[var(--muted-foreground)] border-white/10 hover:border-[var(--accent)]/40 hover:text-[var(--foreground)]",
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Gallery Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((example) => (
              <motion.div
                key={example.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[var(--accent)]/30 hover:shadow-[0_4px_32px_-8px_rgba(124,58,237,0.2)]"
              >
                {/* Thumbnail */}
                <div
                  className={cn(
                    "relative h-44 w-full bg-gradient-to-br overflow-hidden",
                    example.gradient,
                  )}
                >
                  {/* Decorative pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 h-16 w-16 rounded-full border-2 border-white/40" />
                    <div className="absolute bottom-6 right-6 h-10 w-10 rounded-full border border-white/30" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-xl border border-white/20 rotate-12" />
                  </div>
                  {/* Mock browser bar */}
                  <div className="absolute top-3 left-3 right-3 flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-red-400/70" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                    <span className="h-2 w-2 rounded-full bg-green-400/70" />
                    <span className="ml-2 flex-1 rounded bg-white/10 h-2" />
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Link
                      href="/generate"
                      className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-lg transition-transform duration-200 hover:scale-105"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("examples.card.viewProject")}
                    </Link>
                  </div>
                  {/* Category tag */}
                  <div className="absolute bottom-3 left-3">
                    <span className="rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                      {example.category}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-4">
                  <h3 className="font-semibold text-[var(--foreground)] text-sm leading-snug">
                    {example.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)] line-clamp-2">
                    {example.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {example.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-[var(--muted-foreground)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-[var(--muted-foreground)]">
              {t("examples.empty")}
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <Reveal>
        <section className="border-t border-white/8 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 text-center">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("examples.featured.badge")}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                {t("examples.featured.title")}
              </h2>
              <p className="mt-3 text-[var(--muted-foreground)]">
                {t("examples.featured.subtitle")}
              </p>
            </div>

            <div className="space-y-16">
              {FEATURED.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.1}>
                  <div
                    className={cn(
                      "grid grid-cols-1 gap-8 rounded-3xl border border-white/8 bg-white/[0.02] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_32px_-8px_rgba(0,0,0,0.14)] md:grid-cols-2 md:p-8",
                      idx % 2 === 1 && "md:[&>*:first-child]:order-2",
                    )}
                  >
                    {/* Visual */}
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-2xl bg-gradient-to-br h-64 md:h-auto min-h-[260px]",
                        project.gradient,
                      )}
                    >
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-6 left-6 h-20 w-20 rounded-full border-2 border-white/40" />
                        <div className="absolute bottom-8 right-8 h-14 w-14 rounded-full border border-white/30" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-2xl border border-white/20 rotate-12" />
                        <div className="absolute top-1/3 right-1/4 h-8 w-8 rounded-full bg-white/10" />
                      </div>
                      {/* Mock browser chrome */}
                      <div className="absolute top-4 left-4 right-4 flex items-center gap-1.5 rounded-lg bg-black/25 px-3 py-1.5 backdrop-blur-sm">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                        <span className="ml-2 flex-1 rounded bg-white/10 h-2.5" />
                      </div>
                      {/* Centered title */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <p className="text-xs font-medium uppercase tracking-widest text-white/60 mb-1">
                          {project.subtitle}
                        </p>
                        <p className="text-2xl font-bold text-white drop-shadow-lg">
                          {project.title}
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center">
                      <span className="mb-2 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-[var(--muted-foreground)]">
                        {project.subtitle}
                      </span>
                      <h3 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {project.description}
                      </p>

                      {/* Specs */}
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        {project.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
                          >
                            <p className="text-xs text-[var(--muted-foreground)]">{spec.label}</p>
                            <p className="mt-0.5 text-sm font-semibold text-[var(--foreground)]">
                              {spec.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Prompt */}
                      <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
                        <p className="text-xs text-[var(--muted-foreground)] mb-1">
                          {t("examples.featured.promptLabel")}
                        </p>
                        <p className="text-sm text-[var(--foreground)] font-mono">
                          &ldquo;{project.prompt}&rdquo;
                        </p>
                      </div>

                      <Link
                        href={project.href}
                        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_16px_rgba(124,58,237,0.3)] transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_24px_rgba(124,58,237,0.4)]"
                      >
                        {t("examples.featured.cta")}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* CTA Banner */}
      <Reveal>
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div
              className="relative overflow-hidden rounded-3xl px-8 py-16 text-center"
              style={{
                background: "linear-gradient(135deg, #5B21B6 0%, #7C3AED 40%, #4F46E5 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 40%)",
                }}
              />
              <div className="relative z-10">
                <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                  {t("examples.cta.badge")}
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t("examples.cta.title")}
                </h2>
                <p className="mt-3 text-white/70 max-w-md mx-auto">
                  {t("examples.cta.subtitle")}
                </p>
                <Link
                  href="/generate"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
                >
                  {t("examples.cta.button")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}