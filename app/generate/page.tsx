"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Sparkles, ArrowRight, X, Download, Eye, RefreshCw, ChevronDown, Zap, Code, Globe, Layers } from 'lucide-react';
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { useTranslations } from "next-intl";

const EXAMPLE_PROMPTS = [
  "A modern SaaS landing page for a project management tool with pricing and features",
  "A personal portfolio for a UX designer with case studies and contact form",
  "An e-commerce homepage for a premium coffee brand with product showcase",
  "A restaurant website with menu, reservations, and location info",
  "A tech startup landing page with hero, features, testimonials, and CTA",
  "A fitness app landing page with workout plans and subscription tiers",
];

const RECENT_GENERATIONS = [
  {
    id: "1",
    title: "SaaS Dashboard",
    prompt: "A modern SaaS dashboard with analytics and user management",
    time: "2 minutes ago",
    status: "complete",
    preview: "/images/saas-dashboard-preview.jpg",
  },
  {
    id: "2",
    title: "Portfolio Site",
    prompt: "A minimal portfolio for a frontend developer",
    time: "1 hour ago",
    status: "complete",
    preview: "/images/portfolio-site-preview.jpg",
  },
  {
    id: "3",
    title: "E-commerce Store",
    prompt: "A premium sneaker store with product grid and cart",
    time: "3 hours ago",
    status: "complete",
    preview: "/images/ecommerce-store-preview.jpg",
  },
];

const STYLE_OPTIONS = [
  { key: "modern", label: "Modern" },
  { key: "minimal", label: "Minimal" },
  { key: "bold", label: "Bold" },
  { key: "elegant", label: "Elegant" },
  { key: "playful", label: "Playful" },
  { key: "corporate", label: "Corporate" },
];

const TECH_OPTIONS = [
  { key: "nextjs", label: "Next.js" },
  { key: "react", label: "React" },
  { key: "tailwind", label: "Tailwind CSS" },
  { key: "typescript", label: "TypeScript" },
];

const statsBadge: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

const pulseRing: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: [0, 0.4, 0],
    scale: [0.8, 1.4, 1.8],
    transition: { duration: 2, repeat: Infinity, ease: "easeOut" },
  },
};

export default function GeneratePage() {
  const t = useTranslations();
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("modern");
  const [selectedTechs, setSelectedTechs] = useState<string[]>(["nextjs", "tailwind", "typescript"]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [generated, setGenerated] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const progressInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePromptIdx((i) => (i + 1) % EXAMPLE_PROMPTS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const toggleTech = (key: string) => {
    setSelectedTechs((prev) =>
      prev.includes(key) ? prev.filter((t) => t !== key) : [...prev, key]
    );
  };

  const PROGRESS_STEPS = [
    t("generate.progress.analyzing"),
    t("generate.progress.designing"),
    t("generate.progress.generating"),
    t("generate.progress.styling"),
    t("generate.progress.finalizing"),
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) {
      textareaRef.current?.focus();
      return;
    }
    setIsGenerating(true);
    setProgress(0);
    setGenerated(false);
    let step = 0;
    setProgressLabel(PROGRESS_STEPS[0]);
    progressInterval.current = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 18 + 4;
        if (next >= 100) {
          clearInterval(progressInterval.current!);
          setIsGenerating(false);
          setGenerated(true);
          setProgressLabel("");
          return 100;
        }
        const newStep = Math.floor((next / 100) * PROGRESS_STEPS.length);
        if (newStep !== step && newStep < PROGRESS_STEPS.length) {
          step = newStep;
          setProgressLabel(PROGRESS_STEPS[step]);
        }
        return next;
      });
    }, 320);
  };

  const handleReset = () => {
    setGenerated(false);
    setProgress(0);
    setPrompt("");
  };

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero / Generator Section */}
      <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        </div>

        <div className="max-w-3xl mx-auto px-4 text-center">
          <Reveal>
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-6"
              variants={statsBadge}
              initial="hidden"
              animate="visible"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t("generate.badge")}
            </motion.div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-4 text-balance">
              {t("generate.heading")}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-base md:text-lg text-[var(--muted-foreground)] mb-10 max-w-xl mx-auto leading-relaxed text-pretty">
              {t("generate.subheading")}
            </p>
          </Reveal>

          {/* Generator Card */}
          <Reveal delay={0.2}>
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.04),0_16px_48px_-12px_rgba(0,0,0,0.12)] p-6 text-left">
              {/* Prompt Input */}
              <div className="mb-4">
                <label htmlFor="prompt" className="block text-sm font-medium text-[var(--foreground)] mb-2">
                  {t("generate.promptLabel")}
                </label>
                <div className="relative">
                  <textarea
                    id="prompt"
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={4}
                    placeholder={EXAMPLE_PROMPTS[activePromptIdx]}
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 transition-all duration-200"
                    disabled={isGenerating}
                  />
                  {prompt && (
                    <button
                      onClick={() => setPrompt("")}
                      className="absolute top-3 right-3 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                      aria-label={t("generate.clearPrompt")}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Example prompts */}
              <div className="mb-5">
                <p className="text-xs text-[var(--muted-foreground)] mb-2">{t("generate.tryExample")}</p>
                <div className="flex flex-wrap gap-2">
                  {EXAMPLE_PROMPTS.slice(0, 3).map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(ex)}
                      className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)] transition-all duration-200 truncate max-w-[220px]"
                    >
                      {ex.length > 40 ? ex.slice(0, 40) + "…" : ex}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style selector */}
              <div className="mb-4">
                <p className="text-sm font-medium text-[var(--foreground)] mb-2">{t("generate.styleLabel")}</p>
                <div className="flex flex-wrap gap-2">
                  {STYLE_OPTIONS.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setSelectedStyle(s.key)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                        selectedStyle === s.key
                          ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)] font-medium"
                          : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--accent)]/40"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced toggle */}
              <button
                onClick={() => setShowAdvanced((v) => !v)}
                className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mb-4"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${showAdvanced ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
                {t("generate.advancedOptions")}
              </button>

              <AnimatePresence>
                {showAdvanced && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden mb-4"
                  >
                    <div className="pt-1 pb-3">
                      <p className="text-sm font-medium text-[var(--foreground)] mb-2">{t("generate.techLabel")}</p>
                      <div className="flex flex-wrap gap-2">
                        {TECH_OPTIONS.map((tech) => (
                          <button
                            key={tech.key}
                            onClick={() => toggleTech(tech.key)}
                            className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                              selectedTechs.includes(tech.key)
                                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)] font-medium"
                                : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--accent)]/40"
                            }`}
                          >
                            {tech.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Generate button / progress */}
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="progress"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                      <span>{progressLabel}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${progress}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] text-center">{t("generate.generatingNote")}</p>
                  </motion.div>
                ) : generated ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <button className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-white font-semibold text-sm hover:opacity-90 transition-all duration-200 shadow-[0_4px_16px_rgba(124,58,237,0.3)]">
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      {t("generate.previewBtn")}
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] font-semibold text-sm hover:border-[var(--accent)]/50 transition-all duration-200">
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {t("generate.downloadBtn")}
                    </button>
                    <button
                      onClick={handleReset}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[var(--border)] text-[var(--muted-foreground)] text-sm hover:text-[var(--foreground)] transition-all duration-200"
                      aria-label={t("generate.resetBtn")}
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="generate"
                    onClick={handleGenerate}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent)] text-white font-semibold text-sm hover:opacity-90 transition-all duration-200 shadow-[0_4px_16px_rgba(124,58,237,0.25)]"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {t("generate.generateBtn")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Stats row */}
          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-center">
              {[
                { value: "10K+", label: t("generate.stat1Label") },
                { value: "< 60s", label: t("generate.stat2Label") },
                { value: "100%", label: t("generate.stat3Label") },
                { value: t("generate.stat4Value"), label: t("generate.stat4Label") },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-xl font-bold text-[var(--foreground)]">{stat.value}</div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-[var(--muted)]/40">
        <div className="max-w-4xl mx-auto px-4">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">{t("generate.howTitle")}</h2>
              <p className="text-[var(--muted-foreground)] text-sm md:text-base">{t("generate.howSubtitle")}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: <Sparkles className="h-5 w-5" aria-hidden="true" />,
                color: "bg-violet-500",
                title: t("generate.step1Title"),
                desc: t("generate.step1Desc"),
              },
              {
                step: "02",
                icon: <Zap className="h-5 w-5" aria-hidden="true" />,
                color: "bg-blue-500",
                title: t("generate.step2Title"),
                desc: t("generate.step2Desc"),
              },
              {
                step: "03",
                icon: <Download className="h-5 w-5" aria-hidden="true" />,
                color: "bg-emerald-500",
                title: t("generate.step3Title"),
                desc: t("generate.step3Desc"),
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="text-center px-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${item.color} text-white mb-4 text-sm font-bold`}>
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-[var(--foreground)] mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">{t("generate.featuresTitle")}</h2>
              <p className="text-[var(--muted-foreground)] text-sm md:text-base">{t("generate.featuresSubtitle")}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Large card */}
            <Reveal delay={0.05}>
              <div className="md:row-span-2 bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/15 text-violet-500 mb-4">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[var(--foreground)] mb-2">{t("generate.feat1Title")}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-3 leading-relaxed">{t("generate.feat1Desc")}</p>
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
                  {t("generate.feat1Badge")}
                </span>
                <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none">
                  <Sparkles className="h-40 w-40 text-violet-500" aria-hidden="true" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/15 text-blue-500 mb-4">
                  <Code className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[var(--foreground)] mb-2">{t("generate.feat2Title")}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-3 leading-relaxed">{t("generate.feat2Desc")}</p>
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
                  {t("generate.feat2Badge")}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 mb-4">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[var(--foreground)] mb-2">{t("generate.feat3Title")}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-3 leading-relaxed">{t("generate.feat3Desc")}</p>
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
                  {t("generate.feat3Badge")}
                </span>
              </div>
            </Reveal>

            {/* Wide bottom card */}
            <Reveal delay={0.2}>
              <div className="md:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500/15 text-orange-500 shrink-0">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[var(--foreground)] mb-1">{t("generate.feat4Title")}</h3>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{t("generate.feat4Desc")}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)] shrink-0">
                    {t("generate.feat4Badge")}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Recent generations */}
      <section className="py-16 md:py-24 bg-[var(--muted)]/40">
        <div className="max-w-5xl mx-auto px-4">
          <Reveal>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">{t("generate.recentTitle")}</h2>
                <p className="text-[var(--muted-foreground)] text-sm">{t("generate.recentSubtitle")}</p>
              </div>
              <Link
                href="/examples"
                className="hidden sm:flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline font-medium"
              >
                {t("generate.viewAll")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {RECENT_GENERATIONS.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.08)] cursor-pointer group"
                >
                  <div className="aspect-video bg-[var(--muted)] overflow-hidden">
                    <img
                      src={item.preview}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--accent)]/10 to-[var(--accent)]/5">
                      <Sparkles className="h-8 w-8 text-[var(--accent)]/40" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-sm text-[var(--foreground)]">{item.title}</h3>
                      <span className="text-xs text-[var(--muted-foreground)]">{item.time}</span>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] line-clamp-2 leading-relaxed">{item.prompt}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="mt-6 text-center sm:hidden">
              <Link
                href="/examples"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline font-medium"
              >
                {t("generate.viewAll")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-10 md:p-16 text-center text-white shadow-[0_8px_48px_rgba(124,58,237,0.35)]">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 text-white/90 text-sm font-medium mb-6">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {t("generate.ctaBadge")}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">{t("generate.ctaTitle")}</h2>
                <p className="text-white/80 mb-8 max-w-md mx-auto leading-relaxed text-pretty">{t("generate.ctaSubtitle")}</p>
                <motion.button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setTimeout(() => textareaRef.current?.focus(), 600);
                  }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-violet-700 font-semibold text-sm hover:bg-white/95 transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
                >
                  {t("generate.ctaBtn")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}