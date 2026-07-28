"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Key, Zap, Globe, Lock, ChevronRight, Copy, Check, Terminal, FileCode, AlertCircle, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const ENDPOINTS = [
  {
    method: "POST",
    path: "/api/v1/generate",
    description: "Generate a new website from a text prompt",
    badge: "Core",
    badgeColor: "bg-violet-100 text-violet-700",
  },
  {
    method: "GET",
    path: "/api/v1/projects",
    description: "List all projects for the authenticated user",
    badge: "Projects",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    method: "GET",
    path: "/api/v1/projects/:id",
    description: "Retrieve a specific project by ID",
    badge: "Projects",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    method: "DELETE",
    path: "/api/v1/projects/:id",
    description: "Delete a project permanently",
    badge: "Projects",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    method: "GET",
    path: "/api/v1/projects/:id/export",
    description: "Export project source code as a ZIP archive",
    badge: "Export",
    badgeColor: "bg-emerald-100 text-emerald-700",
  },
  {
    method: "GET",
    path: "/api/v1/credits",
    description: "Get current credit balance and usage history",
    badge: "Billing",
    badgeColor: "bg-amber-100 text-amber-700",
  },
];

const METHOD_COLORS: Record<string, string> = {
  GET: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  POST: "bg-violet-100 text-violet-700 border border-violet-200",
  DELETE: "bg-red-100 text-red-700 border border-red-200",
  PATCH: "bg-amber-100 text-amber-700 border border-amber-200",
};

const CODE_EXAMPLES = [
  {
    label: "Generate Site",
    lang: "bash",
    code: `curl -X POST https://builder.hotcode.ai/api/v1/generate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "A modern SaaS landing page for a project management tool",
    "style": "minimal-editorial",
    "framework": "nextjs"
  }'`,
  },
  {
    label: "List Projects",
    lang: "bash",
    code: `curl https://builder.hotcode.ai/api/v1/projects \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  },
  {
    label: "Export Code",
    lang: "bash",
    code: `curl https://builder.hotcode.ai/api/v1/projects/proj_abc123/export \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  --output my-site.zip`,
  },
];

const RESPONSE_EXAMPLE = `{
  "id": "proj_abc123",
  "status": "completed",
  "url": "https://preview.builder.hotcode.ai/proj_abc123",
  "credits_used": 1,
  "created_at": "2025-01-15T10:30:00Z",
  "files": [
    "app/page.tsx",
    "app/layout.tsx",
    "components/Hero.tsx",
    "tailwind.config.ts"
  ]
}`;

const RATE_LIMITS = [
  { plan: "Free", requests: "60 / hour", concurrent: "1", priority: "Standard" },
  { plan: "Starter", requests: "300 / hour", concurrent: "3", priority: "Standard" },
  { plan: "Pro", requests: "1,000 / hour", concurrent: "5", priority: "High" },
  { plan: "Scale", requests: "5,000 / hour", concurrent: "10", priority: "Highest" },
];

const ERROR_CODES = [
  { code: "400", name: "Bad Request", description: "The request body is malformed or missing required fields." },
  { code: "401", name: "Unauthorized", description: "API key is missing or invalid." },
  { code: "402", name: "Payment Required", description: "Insufficient credits to complete the request." },
  { code: "404", name: "Not Found", description: "The requested resource does not exist." },
  { code: "429", name: "Too Many Requests", description: "Rate limit exceeded. Retry after the indicated delay." },
  { code: "500", name: "Internal Server Error", description: "An unexpected error occurred on our servers." },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      aria-label="Copy code"
      className="absolute top-3 right-3 p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-all duration-200"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  return (
    <div className="relative rounded-xl bg-[#1a1a2e] border border-white/10 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10 bg-white/5">
        <Terminal className="h-3.5 w-3.5 text-white/40" />
        <span className="text-xs text-white/40 font-mono">{lang}</span>
      </div>
      <div className="relative p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-[#c9d1d9] leading-relaxed whitespace-pre">{code}</pre>
        <CopyButton text={code} />
      </div>
    </div>
  );
}

export default function DocsApiPage() {
  const [activeExample, setActiveExample] = useState(0);

  return (
    <main className="min-h-screen bg-[#f8f8fc] pt-8 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <Reveal>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/docs" className="hover:text-[var(--accent)] transition-colors">Documentation</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 font-medium">API Reference</span>
          </nav>
        </Reveal>

        {/* Hero */}
        <Reveal>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-200 bg-violet-50 text-violet-700 text-sm font-medium mb-5">
              <FileCode className="h-4 w-4" />
              API Reference
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Builder API
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Integrate AI website generation directly into your workflow. Programmatically create, manage, and export websites using our REST API.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Globe className="h-4 w-4 text-violet-500" />
                Base URL: <code className="font-mono text-violet-700 bg-violet-50 px-2 py-0.5 rounded">https://builder.hotcode.ai/api/v1</code>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Zap className="h-4 w-4 text-amber-500" />
                REST + JSON
              </div>
            </div>
          </div>
        </Reveal>

        {/* Authentication */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-violet-100">
                <Key className="h-5 w-5 text-violet-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Authentication</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] p-6 mb-4">
              <p className="text-gray-600 mb-4 leading-relaxed">
                All API requests must include your API key in the <code className="font-mono text-sm bg-gray-100 px-1.5 py-0.5 rounded text-violet-700">Authorization</code> header using Bearer token authentication. You can generate an API key from your account settings.
              </p>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 mb-5">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-800">
                  Keep your API key secret. Never expose it in client-side code or public repositories. Rotate it immediately if compromised.
                </p>
              </div>
              <CodeBlock
                lang="Authorization Header"
                code={`Authorization: Bearer hc_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxx`}
              />
            </div>
          </section>
        </Reveal>

        {/* Endpoints */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-blue-100">
                <Code className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Endpoints</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
              {ENDPOINTS.map((ep, i) => (
                <div
                  key={i}
                  className={`flex flex-col sm:flex-row sm:items-center gap-3 px-6 py-4 ${i < ENDPOINTS.length - 1 ? "border-b border-gray-100" : ""} hover:bg-gray-50 transition-colors`}
                >
                  <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold font-mono w-16 shrink-0 ${METHOD_COLORS[ep.method] ?? ""}`}>
                    {ep.method}
                  </span>
                  <code className="font-mono text-sm text-gray-800 flex-1">{ep.path}</code>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${ep.badgeColor}`}>{ep.badge}</span>
                  <span className="text-sm text-gray-500 sm:text-right sm:max-w-xs">{ep.description}</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Code Examples */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-emerald-100">
                <Terminal className="h-5 w-5 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Code Examples</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="flex border-b border-gray-100 overflow-x-auto">
                {CODE_EXAMPLES.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveExample(i)}
                    className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeExample === i ? "text-violet-700 border-b-2 border-violet-600 bg-violet-50/50" : "text-gray-500 hover:text-gray-800"}`}
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
              <div className="p-5">
                <CodeBlock code={CODE_EXAMPLES[activeExample]?.code ?? ""} lang={CODE_EXAMPLES[activeExample]?.lang ?? "bash"} />
              </div>
            </div>
          </section>
        </Reveal>

        {/* Response Format */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-violet-100">
                <Sparkles className="h-5 w-5 text-violet-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Response Format</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] p-6">
              <p className="text-gray-600 mb-5 leading-relaxed">
                All responses are returned as JSON. Successful responses include the requested data directly. Error responses include a <code className="font-mono text-sm bg-gray-100 px-1.5 py-0.5 rounded text-violet-700">message</code> field describing what went wrong.
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Example: Generate response</p>
                  <CodeBlock code={RESPONSE_EXAMPLE} lang="json" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Example: Error response</p>
                  <CodeBlock
                    lang="json"
                    code={`{
  "error": "insufficient_credits",
  "message": "You don't have enough credits.",
  "credits_required": 1,
  "credits_available": 0
}`}
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Rate Limits */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-amber-100">
                <Zap className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Rate Limits</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Plan</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Requests</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Concurrent</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RATE_LIMITS.map((row, i) => (
                      <tr key={i} className={`${i < RATE_LIMITS.length - 1 ? "border-b border-gray-100" : ""} hover:bg-gray-50 transition-colors`}>
                        <td className="px-6 py-3.5 font-medium text-gray-900">{row.plan}</td>
                        <td className="px-6 py-3.5 text-gray-600 font-mono">{row.requests}</td>
                        <td className="px-6 py-3.5 text-gray-600">{row.concurrent}</td>
                        <td className="px-6 py-3.5">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${row.priority === "Highest" ? "bg-violet-100 text-violet-700" : row.priority === "High" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                            {row.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <p className="text-xs text-gray-500">Rate limit headers are included in every response: <code className="font-mono bg-white px-1 py-0.5 rounded border border-gray-200">X-RateLimit-Limit</code>, <code className="font-mono bg-white px-1 py-0.5 rounded border border-gray-200">X-RateLimit-Remaining</code>, <code className="font-mono bg-white px-1 py-0.5 rounded border border-gray-200">X-RateLimit-Reset</code>.</p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Error Codes */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-red-100">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Error Codes</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
              {ERROR_CODES.map((err, i) => (
                <div key={i} className={`flex flex-col sm:flex-row sm:items-start gap-3 px-6 py-4 ${i < ERROR_CODES.length - 1 ? "border-b border-gray-100" : ""}`}>
                  <span className={`font-mono font-bold text-sm px-2.5 py-1 rounded-md shrink-0 w-14 text-center ${err.code.startsWith("4") ? "bg-red-50 text-red-700 border border-red-200" : "bg-orange-50 text-orange-700 border border-orange-200"}`}>
                    {err.code}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{err.name}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{err.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* SDKs */}
        <Reveal>
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-blue-100">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">SDKs and Libraries</h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { lang: "JavaScript / TypeScript", status: "Available", color: "bg-yellow-400", snippet: "npm install @hotcode/builder" },
                { lang: "Python", status: "Coming soon", color: "bg-blue-500", snippet: "pip install hotcode-builder" },
                { lang: "Go", status: "Coming soon", color: "bg-cyan-500", snippet: "go get github.com/hotcode/builder-go" },
              ].map((sdk, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-3 h-3 rounded-full ${sdk.color}`} />
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sdk.status === "Available" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
                      {sdk.status}
                    </span>
                  </div>
                  <p className="font-semibold text-gray-900 text-sm mb-2">{sdk.lang}</p>
                  <code className="text-xs font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded block">{sdk.snippet}</code>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
            <div className="relative">
              <p className="text-sm font-medium text-violet-200 mb-2">Ready to integrate?</p>
              <h2 className="text-2xl font-bold mb-3">Start building with the API</h2>
              <p className="text-violet-200 mb-6 max-w-md mx-auto text-sm leading-relaxed">
                Get your API key from the settings page and start generating websites programmatically in minutes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/settings"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-violet-700 font-semibold text-sm hover:bg-violet-50 transition-colors"
                >
                  Get API Key
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                >
                  View Docs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </main>
  );
}