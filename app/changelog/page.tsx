"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, Bug, ArrowRight, Tag, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { useTranslations } from "next-intl";

const CHANGELOG_ENTRIES = [
  {
    version: "v2.4.0",
    date: "2025-01-15",
    label: "Latest",
    labelColor: "bg-[var(--accent)] text-white",
    summary: "AI model upgrade, faster generation, and new export options.",
    changes: [
      { type: "feature", text: "Upgraded to GPT-4o for smarter, more accurate site generation" },
      { type: "feature", text: "New one-click Vercel deploy integration from the export panel" },
      { type: "feature", text: "Added dark mode toggle support to all generated sites" },
      { type: "improvement", text: "Generation speed improved by 40% on average" },
      { type: "improvement", text: "Live preview now renders in under 2 seconds" },
      { type: "fix", text: "Fixed an issue where Tailwind classes were occasionally duplicated in output" },
      { type: "fix", text: "Resolved edge case where mobile nav was missing on some generated layouts" },
    ],
  },
  {
    version: "v2.3.0",
    date: "2024-12-10",
    label: "Feature",
    labelColor: "bg-violet-100 text-violet-700",
    summary: "Introduced the Projects dashboard and credit history tracking.",
    changes: [
      { type: "feature", text: "New Projects page to manage and revisit all your generated sites" },
      { type: "feature", text: "Credit usage history now visible in Settings" },
      { type: "feature", text: "Added support for multi-page site generation from a single prompt" },
      { type: "improvement", text: "Improved prompt parsing for e-commerce and portfolio prompts" },
      { type: "fix", text: "Fixed broken image previews on the Examples page in Safari" },
    ],
  },
  {
    version: "v2.2.1",
    date: "2024-11-22",
    label: "Patch",
    labelColor: "bg-amber-100 text-amber-700",
    summary: "Bug fixes and performance improvements across the platform.",
    changes: [
      { type: "fix", text: "Fixed authentication token refresh loop on long sessions" },
      { type: "fix", text: "Resolved layout shift in the pricing cards on mobile viewports" },
      { type: "fix", text: "Corrected credit deduction count for multi-page generations" },
      { type: "improvement", text: "Reduced initial page load time by 25% via code splitting" },
    ],
  },
  {
    version: "v2.2.0",
    date: "2024-11-05",
    label: "Feature",
    labelColor: "bg-violet-100 text-violet-700",
    summary: "Full code export, TypeScript output, and the new FAQ page.",
    changes: [
      { type: "feature", text: "Full source code export now available on all paid plans" },
      { type: "feature", text: "All generated code is now TypeScript by default" },
      { type: "feature", text: "Launched the FAQ page with answers to the most common questions" },
      { type: "improvement", text: "Export ZIP now includes a ready-to-use README with setup instructions" },
      { type: "improvement", text: "Improved accessibility of generated sites (WCAG AA compliance)" },
      { type: "fix", text: "Fixed an issue where framer-motion animations were missing in exported code" },
    ],
  },
  {
    version: "v2.1.0",
    date: "2024-10-18",
    label: "Feature",
    labelColor: "bg-violet-100 text-violet-700",
    summary: "Introduced the credit system and one-time purchase plans.",
    changes: [
      { type: "feature", text: "Replaced subscription model with flexible one-time credit packs" },
      { type: "feature", text: "Free tier now includes 50 credits per month, no card required" },
      { type: "feature", text: "Credits never expire on paid plans" },
      { type: "improvement", text: "Pricing page redesigned with clearer plan comparison" },
      { type: "fix", text: "Fixed duplicate charge edge case during concurrent purchases" },
    ],
  },
  {
    version: "v2.0.0",
    date: "2024-09-30",
    label: "Major",
    labelColor: "bg-emerald-100 text-emerald-700",
    summary: "Complete platform rewrite with Next.js App Router and live preview.",
    changes: [
      { type: "feature", text: "Rebuilt the entire platform on Next.js 14 App Router" },
      { type: "feature", text: "Introduced real-time live preview — see your site as it generates" },
      { type: "feature", text: "New design system with consistent spacing, color tokens, and typography" },
      { type: "feature", text: "Launched the Examples gallery with 20+ AI-generated site showcases" },
      { type: "improvement", text: "Completely new onboarding flow for first-time users" },
      { type: "improvement", text: "Navbar and footer are now fully responsive on all breakpoints" },
    ],
  },
  {
    version: "v1.5.2",
    date: "2024-08-14",
    label: "Patch",
    labelColor: "bg-amber-100 text-amber-700",
    summary: "Stability fixes and minor UX improvements.",
    changes: [
      { type: "fix", text: "Fixed generation timeout on prompts longer than 500 characters" },
      { type: "fix", text: "Resolved broken redirect after sign-in on mobile browsers" },
      { type: "improvement", text: "Improved error messages when generation fails" },
    ],
  },
];

const TYPE_ICONS: Record<string, React.ReactNode> = {
  feature: <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />,
  improvement: <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />,
  fix: <Bug className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />,
};

const TYPE_LABELS: Record<string, string> = {
  feature: "New",
  improvement: "Improved",
  fix: "Fixed",
};

const TYPE_PILL: Record<string, string> = {
  feature: "bg-[var(--accent)]/10 text-[var(--accent)]",
  improvement: "bg-amber-50 text-amber-600",
  fix: "bg-rose-50 text-rose-500",
};

function ChangeEntry({ entry }: { entry: typeof CHANGELOG_ENTRIES[0] }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-[11px] top-6 bottom-0 w-px bg-gray-200 last:hidden" aria-hidden="true" />
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 h-[22px] w-[22px] rounded-full border-2 border-[var(--accent)] bg-white flex items-center justify-center">
        <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
      </div>

      <div className="bg-white border border-black/[0.07] rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* Header */}
        <button
          className="w-full text-left px-6 py-5 flex items-start gap-4 hover:bg-gray-50/60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-sm font-semibold text-gray-900">{entry.version}</span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${entry.labelColor}`}>
                <Tag className="h-3 w-3" aria-hidden="true" />
                {entry.label}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {new Date(entry.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{entry.summary}</p>
          </div>
          <span className="mt-0.5 text-gray-400 flex-shrink-0">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </span>
        </button>

        {/* Change list */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-t border-black/[0.06] px-6 py-4"
          >
            <ul className="space-y-2.5">
              {entry.changes.map((change, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`mt-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold flex-shrink-0 ${TYPE_PILL[change.type]}`}>
                    {TYPE_ICONS[change.type]}
                    {TYPE_LABELS[change.type]}
                  </span>
                  <span className="text-sm text-gray-700 leading-relaxed">{change.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ChangelogPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[#F5F5FA]">
      {/* Hero */}
      <Reveal>
        <section className="pt-20 pb-12 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/8 text-[var(--accent)] text-xs font-semibold mb-6">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t("changelog.badge")}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight text-balance mb-4">
            {t("changelog.title")}
          </h1>
          <p className="text-base text-gray-500 max-w-xl mx-auto leading-relaxed text-pretty">
            {t("changelog.subtitle")}
          </p>
        </section>
      </Reveal>

      {/* Legend */}
      <Reveal delay={0.05}>
        <section className="pb-10 px-4">
          <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-4">
            {(["feature", "improvement", "fix"] as const).map((type) => (
              <span key={type} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${TYPE_PILL[type]}`}>
                {TYPE_ICONS[type]}
                {TYPE_LABELS[type]}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Timeline */}
      <section className="pb-24 px-4">
        <motion.div
          className="max-w-2xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {CHANGELOG_ENTRIES.map((entry, i) => (
            <motion.div key={entry.version} variants={fadeInUp} custom={i}>
              <ChangeEntry entry={entry} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <Reveal>
        <section className="pb-24 px-4">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-[var(--accent)] to-violet-700 rounded-3xl p-10 text-center text-white shadow-[0_8px_40px_-8px_rgba(109,40,217,0.4)]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 text-white text-xs font-semibold mb-5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("changelog.cta.badge")}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-balance">
              {t("changelog.cta.title")}
            </h2>
            <p className="text-white/80 text-sm leading-relaxed mb-7 max-w-sm mx-auto text-pretty">
              {t("changelog.cta.subtitle")}
            </p>
            <a
              href="/generate"
              className="inline-flex items-center gap-2 bg-white text-[var(--accent)] font-semibold text-sm px-6 py-3 rounded-xl hover:bg-white/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-violet-600"
            >
              {t("changelog.cta.button")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </Reveal>
    </main>
  );
}