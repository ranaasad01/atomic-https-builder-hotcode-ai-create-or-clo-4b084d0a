"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Clock, MessageCircle as Twitter, Code2 as Github, Briefcase as Linkedin, Send, ChevronRight, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, slideInLeft, slideInRight } from "@/lib/motion";
import { cn } from "@/lib/utils";

const FAQ_TEASER = [
  {
    q: "How quickly can I expect a response?",
    a: "We typically respond within 24 hours on business days.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, we offer a full refund within 7 days of purchase if you are not satisfied.",
  },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = t("contact.errors.nameRequired");
    if (!form.email.trim()) newErrors.email = t("contact.errors.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = t("contact.errors.emailInvalid");
    if (!form.subject.trim()) newErrors.subject = t("contact.errors.subjectRequired");
    if (!form.message.trim()) newErrors.message = t("contact.errors.messageRequired");
    else if (form.message.trim().length < 10)
      newErrors.message = t("contact.errors.messageTooShort");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-24 pb-16 text-center">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.13) 0%, transparent 70%)",
            }}
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-2xl px-4"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t("contact.hero.badge")}
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
              {t("contact.hero.heading")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
              {t("contact.hero.subtitle")}
            </p>
          </motion.div>
        </section>
      </Reveal>

      {/* Two-column: Form + Info */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Contact Form */}
          <Reveal>
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="rounded-2xl border border-white/8 bg-[var(--card)] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle className="mb-4 h-12 w-12 text-green-500" aria-hidden="true" />
                  <h2 className="text-xl font-semibold">{t("contact.form.successTitle")}</h2>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                    {t("contact.form.successBody")}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-6 rounded-lg border border-[var(--accent)]/40 px-5 py-2 text-sm font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/10"
                  >
                    {t("contact.form.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="text-lg font-semibold">{t("contact.form.title")}</h2>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                    >
                      {t("contact.form.nameLabel")}
                      <span className="ml-0.5 text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t("contact.form.namePlaceholder")}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--background)] px-4 py-2.5 text-sm outline-none transition-all placeholder:text-[var(--muted-foreground)]/50",
                        "focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20",
                        errors.name
                          ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20"
                          : "border-white/10"
                      )}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                    >
                      {t("contact.form.emailLabel")}
                      <span className="ml-0.5 text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t("contact.form.emailPlaceholder")}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--background)] px-4 py-2.5 text-sm outline-none transition-all placeholder:text-[var(--muted-foreground)]/50",
                        "focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20",
                        errors.email
                          ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20"
                          : "border-white/10"
                      )}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                    >
                      {t("contact.form.subjectLabel")}
                      <span className="ml-0.5 text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder={t("contact.form.subjectPlaceholder")}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--background)] px-4 py-2.5 text-sm outline-none transition-all placeholder:text-[var(--muted-foreground)]/50",
                        "focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20",
                        errors.subject
                          ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20"
                          : "border-white/10"
                      )}
                    />
                    {errors.subject && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                    >
                      {t("contact.form.messageLabel")}
                      <span className="ml-0.5 text-[var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t("contact.form.messagePlaceholder")}
                      className={cn(
                        "w-full resize-none rounded-xl border bg-[var(--background)] px-4 py-2.5 text-sm outline-none transition-all placeholder:text-[var(--muted-foreground)]/50",
                        "focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20",
                        errors.message
                          ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/20"
                          : "border-white/10"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8H4z"
                          />
                        </svg>
                        {t("contact.form.submitting")}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {t("contact.form.submit")}
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </Reveal>

          {/* Info Panel */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="rounded-2xl border border-white/8 bg-[var(--card)] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]"
              >
                <h2 className="mb-5 text-base font-semibold">{t("contact.info.title")}</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/15">
                      <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--muted-foreground)]">
                        {t("contact.info.emailLabel")}
                      </p>
                      <a
                        href="mailto:support@hotcode.ai"
                        className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                      >
                        support@hotcode.ai
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/15">
                      <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--muted-foreground)]">
                        {t("contact.info.responseLabel")}
                      </p>
                      <p className="text-sm font-medium text-[var(--foreground)]">
                        {t("contact.info.responseTime")}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-white/8 pt-5">
                  <p className="mb-3 text-xs font-medium text-[var(--muted-foreground)]">
                    {t("contact.info.socialLabel")}
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://twitter.com/hotcodeai"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[var(--background)] text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      <Twitter className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/hotcodeai"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[var(--background)] text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://linkedin.com/company/hotcodeai"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[var(--background)] text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </Reveal>

            {/* FAQ Teaser Card */}
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <div className="mb-1 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
                    {t("contact.faqTeaser.badge")}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold">{t("contact.faqTeaser.heading")}</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  {t("contact.faqTeaser.body")}
                </p>
                <div className="mt-4 space-y-2">
                  {FAQ_TEASER.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full rounded-xl border border-white/8 bg-[var(--card)] px-4 py-3 text-left transition-all hover:border-[var(--accent)]/30"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">{item.q}</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform",
                            openFaq === i && "rotate-90"
                          )}
                          aria-hidden="true"
                        />
                      </div>
                      {openFaq === i && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                          {item.a}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
                <Link
                  href="/faq"
                  className="mt-4 flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  {t("contact.faqTeaser.link")}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom CTA strip */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 pb-24">
          <div
            className="relative overflow-hidden rounded-2xl p-10 text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.18) 0%, rgba(109,40,217,0.28) 100%)",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 70%)",
              }}
            />
            <p className="text-sm font-medium text-[var(--accent)]">{t("contact.cta.eyebrow")}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">{t("contact.cta.heading")}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
              {t("contact.cta.body")}
            </p>
            <Link
              href="/generate"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {t("contact.cta.button")}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}