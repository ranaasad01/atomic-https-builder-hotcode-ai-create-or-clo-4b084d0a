"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Zap, Code2, Globe, Download, Settings, ChevronRight, Search, FileText, Terminal, Sparkles, ArrowRight, Check, AlertCircle, Info } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { useTranslations } from "next-intl";

const DOC_SECTIONS = [
  {
    id: "getting-started",
    label: "Getting Started",
    icon: Zap,
    color: "bg-violet-100 text-violet-600",
    articles: [
      { title: "Quick Start Guide", slug: "quick-start", readTime: "3 min" },
      { title: "How Credits Work", slug: "credits", readTime: "2 min" },
      { title: "Your First Website", slug: "first-website", readTime: "5 min" },
      { title: "Live Preview", slug: "live-preview", readTime: "2 min" },
    ],
  },
  {
    id: "generating",
    label: "Generating Websites",
    icon: Sparkles,
    color: "bg-blue-100 text-blue-600",
    articles: [
      { title: "Writing Effective Prompts", slug: "prompts", readTime: "4 min" },
      { title: "Choosing a Style", slug: "styles", readTime: "3 min" },
      { title: "Iterating on Your Site", slug: "iterating", readTime: "3 min" },
      { title: "Multi-page Sites", slug: "multi-page", readTime: "4 min" },
    ],
  },
  {
    id: "code-export",
    label: "Code & Export",
    icon: Code2,
    color: "bg-green-100 text-green-600",
    articles: [
      { title: "Exporting Your Code", slug: "export", readTime: "2 min" },
      { title: "Project Structure", slug: "project-structure", readTime: "5 min" },
      { title: "Customizing the Output", slug: "customizing", readTime: "4 min" },
      { title: "TypeScript & Tailwind", slug: "typescript-tailwind", readTime: "3 min" },
    ],
  },
  {
    id: "deployment",
    label: "Deployment",
    icon: Globe,
    color: "bg-orange-100 text-orange-600",
    articles: [
      { title: "Deploy to Vercel", slug: "deploy-vercel", readTime: "3 min" },
      { title: "Deploy to Netlify", slug: "deploy-netlify", readTime: "3 min" },
      { title: "Custom Domain Setup", slug: "custom-domain", readTime: "4 min" },
      { title: "Environment Variables", slug: "env-vars", readTime: "2 min" },
    ],
  },
  {
    id: "api",
    label: "API Reference",
    icon: Terminal,
    color: "bg-pink-100 text-pink-600",
    articles: [
      { title: "Authentication", slug: "api-auth", readTime: "3 min" },
      { title: "Generate Endpoint", slug: "api-generate", readTime: "5 min" },
      { title: "Projects Endpoint", slug: "api-projects", readTime: "4 min" },
      { title: "Webhooks", slug: "api-webhooks", readTime: "3 min" },
    ],
  },
  {
    id: "account",
    label: "Account & Billing",
    icon: Settings,
    color: "bg-yellow-100 text-yellow-600",
    articles: [
      { title: "Managing Your Account", slug: "account", readTime: "2 min" },
      { title: "Buying Credits", slug: "buying-credits", readTime: "2 min" },
      { title: "Credit History", slug: "credit-history", readTime: "2 min" },
      { title: "Cancellation & Refunds", slug: "refunds", readTime: "2 min" },
    ],
  },
];

const POPULAR_ARTICLES = [
  { title: "Quick Start Guide", section: "Getting Started", readTime: "3 min", icon: Zap, color: "text-violet-600" },
  { title: "Writing Effective Prompts", section: "Generating Websites", readTime: "4 min", icon: Sparkles, color: "text-blue-600" },
  { title: "Exporting Your Code", section: "Code & Export", readTime: "2 min", icon: Download, color: "text-green-600" },
  { title: "Deploy to Vercel", section: "Deployment", readTime: "3 min", icon: Globe, color: "text-orange-600" },
  { title: "How Credits Work", section: "Getting Started", readTime: "2 min", icon: FileText, color: "text-violet-600" },
  { title: "API Authentication", section: "API Reference", readTime: "3 min", icon: Terminal, color: "text-pink-600" },
];

const QUICK_START_STEPS = [
  {
    step: "01",
    title: "Describe your website",
    description: "Type a plain-English description of the site you want. Include style, purpose, and any key sections.",
    code: `"Build me a modern SaaS landing page for a project management tool. 
Include a hero, features section, pricing, and FAQ."`,
    color: "border-violet-200 bg-violet-50",
    badge: "bg-violet-600",
  },
  {
    step: "02",
    title: "AI generates your site",
    description: "Our AI builds a complete, responsive Next.js site with TypeScript, Tailwind CSS, and real content in under 60 seconds.",
    code: `// Generated output includes:
// - app/page.tsx (homepage)
// - components/ (reusable UI)
// - tailwind.config.ts
// - Full TypeScript types`,
    color: "border-blue-200 bg-blue-50",
    badge: "bg-blue-600",
  },
  {
    step: "03",
    title: "Preview, edit, and export",
    description: "See a live preview instantly. Iterate with follow-up prompts, then download the full source code.",
    code: `# Download and run locally
npm install
npm run dev
# → http://localhost:3000`,
    color: "border-green-200 bg-green-50",
    badge: "bg-green-600",
  },
];

const CALLOUT_TYPES = {
  tip: { icon: Check, bg: "bg-green-50", border: "border-green-200", text: "text-green-700", label: "Tip" },
  info: { icon: Info, bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", label: "Info" },
  warning: { icon: AlertCircle, bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700", label: "Note" },
};

function Callout({ type, children }: { type: keyof typeof CALLOUT_TYPES; children: React.ReactNode }) {
  const cfg = CALLOUT_TYPES[type];
  const Icon = cfg.icon;
  return (
    <div className={`flex gap-3 rounded-xl border p-4 ${cfg.bg} ${cfg.border}`}>
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.text}`} />
      <div className={`text-sm leading-relaxed ${cfg.text}`}>
        <span className="font-semibold">{cfg.label}: </span>
        {children}
      </div>
    </div>
  );
}

function CodeBlock({ code, language = "bash" }: { code: string; language?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-900">
      <div className="flex items-center gap-2 border-b border-gray-700 px-4 py-2">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-2 text-xs text-gray-400">{language}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-sm text-gray-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const t = useTranslations();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("getting-started");

  const filteredSections = DOC_SECTIONS.map((section) => ({
    ...section,
    articles: section.articles.filter(
      (a) =>
        searchQuery === "" ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.label.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((s) => s.articles.length > 0);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-b from-violet-50/60 to-white px-4 py-20 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.08),transparent_70%)]" />
          <div className="relative mx-auto max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm text-violet-700 shadow-sm">
              <BookOpen className="h-4 w-4" />
              <span>{t("docs.hero.badge")}</span>
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              {t("docs.hero.title")}
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-gray-500">
              {t("docs.hero.subtitle")}
            </p>
            {/* Search */}
            <div className="relative mx-auto max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("docs.search.placeholder")}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm shadow-sm outline-none ring-0 transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Popular Articles */}
      {searchQuery === "" && (
        <Reveal>
          <section className="mx-auto max-w-6xl px-4 py-14">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">{t("docs.popular.title")}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {POPULAR_ARTICLES.map((article, i) => {
                const Icon = article.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      href="/docs/api"
                      className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] transition hover:border-violet-200 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_-4px_rgba(139,92,246,0.12)]"
                    >
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50 ${article.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-900">{article.title}</p>
                        <p className="text-xs text-gray-400">{article.section} · {article.readTime} read</p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </Reveal>
      )}

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-24 space-y-1">
              {DOC_SECTIONS.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition ${
                      activeSection === section.id
                        ? "bg-violet-50 font-medium text-violet-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {section.label}
                  </button>
                );
              })}
              <div className="pt-4">
                <Link
                  href="/docs/api"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-500 transition hover:bg-gray-50 hover:text-gray-900"
                >
                  <Terminal className="h-4 w-4" />
                  API Reference
                  <ArrowRight className="ml-auto h-3 w-3" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {searchQuery !== "" ? (
              <Reveal>
                <div>
                  <p className="mb-6 text-sm text-gray-500">
                    {filteredSections.reduce((acc, s) => acc + s.articles.length, 0)} results for &ldquo;{searchQuery}&rdquo;
                  </p>
                  <div className="space-y-6">
                    {filteredSections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <div key={section.id}>
                          <div className="mb-3 flex items-center gap-2">
                            <Icon className="h-4 w-4 text-gray-400" />
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{section.label}</h3>
                          </div>
                          <div className="space-y-2">
                            {section.articles.map((article) => (
                              <Link
                                key={article.slug}
                                href="/docs/api"
                                className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 transition hover:border-violet-200"
                              >
                                <span className="text-sm font-medium text-gray-900">{article.title}</span>
                                <span className="text-xs text-gray-400">{article.readTime} read</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ) : (
              <>
                {/* Quick Start inline content */}
                <Reveal>
                  <div className="mb-12">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">Quick Start</span>
                    </div>
                    <h2 className="mb-2 text-2xl font-bold text-gray-900">{t("docs.quickstart.title")}</h2>
                    <p className="mb-8 text-gray-500">{t("docs.quickstart.subtitle")}</p>

                    <div className="space-y-6">
                      {QUICK_START_STEPS.map((step, i) => (
                        <Reveal key={i} delay={i * 0.08}>
                          <div className={`rounded-2xl border p-6 ${step.color}`}>
                            <div className="mb-3 flex items-center gap-3">
                              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${step.badge}`}>
                                {step.step}
                              </span>
                              <h3 className="font-semibold text-gray-900">{step.title}</h3>
                            </div>
                            <p className="mb-4 text-sm leading-relaxed text-gray-600">{step.description}</p>
                            <CodeBlock code={step.code} language="typescript" />
                          </div>
                        </Reveal>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Callout type="tip">
                        The more specific your prompt, the better the output. Include brand colors, target audience, and key sections you want.
                      </Callout>
                    </div>
                  </div>
                </Reveal>

                {/* All Sections Grid */}
                <Reveal>
                  <div>
                    <h2 className="mb-6 text-xl font-semibold text-gray-900">{t("docs.allsections.title")}</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {DOC_SECTIONS.map((section, i) => {
                        const Icon = section.icon;
                        return (
                          <Reveal key={section.id} delay={i * 0.06}>
                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]">
                              <div className="mb-4 flex items-center gap-3">
                                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${section.color}`}>
                                  <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="font-semibold text-gray-900">{section.label}</h3>
                              </div>
                              <ul className="space-y-2">
                                {section.articles.map((article) => (
                                  <li key={article.slug}>
                                    <Link
                                      href="/docs/api"
                                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                                    >
                                      <span className="flex items-center gap-2">
                                        <ChevronRight className="h-3 w-3 text-gray-300" />
                                        {article.title}
                                      </span>
                                      <span className="text-xs text-gray-400">{article.readTime}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </Reveal>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>

                {/* Prompt Tips */}
                <Reveal>
                  <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-8">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <h2 className="text-lg font-semibold text-gray-900">{t("docs.tips.title")}</h2>
                    </div>
                    <p className="mb-5 text-sm text-gray-600">{t("docs.tips.subtitle")}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { label: "Be specific about style", desc: "Mention design aesthetics like 'minimal', 'bold', 'dark mode', or reference a brand." },
                        { label: "List your sections", desc: "Tell the AI exactly which sections you need: hero, features, pricing, testimonials, FAQ." },
                        { label: "Describe your audience", desc: "Mention who the site is for. 'B2B SaaS targeting developers' gives better results than 'tech company'." },
                        { label: "Include your brand colors", desc: "Provide hex codes or color names to get a site that matches your brand identity." },
                      ].map((tip, i) => (
                        <div key={i} className="rounded-xl border border-blue-100 bg-white p-4">
                          <p className="mb-1 text-sm font-semibold text-gray-900">{tip.label}</p>
                          <p className="text-xs leading-relaxed text-gray-500">{tip.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* API Teaser */}
                <Reveal>
                  <div className="mt-8 flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-900 p-6 text-white">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                        <Terminal className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">{t("docs.api.title")}</p>
                        <p className="text-sm text-gray-400">{t("docs.api.subtitle")}</p>
                      </div>
                    </div>
                    <Link
                      href="/docs/api"
                      className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
                    >
                      {t("docs.api.cta")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>

                {/* CTA */}
                <Reveal>
                  <div className="mt-8 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-700 p-8 text-center text-white">
                    <h2 className="mb-2 text-2xl font-bold">{t("docs.cta.title")}</h2>
                    <p className="mb-6 text-violet-200">{t("docs.cta.subtitle")}</p>
                    <Link
                      href="/generate"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
                    >
                      {t("docs.cta.button")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}