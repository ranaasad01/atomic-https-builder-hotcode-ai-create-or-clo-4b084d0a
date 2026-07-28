"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const CONTACT_METHODS = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us an email and we'll respond within 24 hours.",
    value: "support@hotcode.ai",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our team in real time during business hours.",
    value: "Available 9am – 6pm EST",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Clock,
    title: "Response Time",
    description: "We aim to respond to all inquiries quickly.",
    value: "Usually within a few hours",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: MapPin,
    title: "Based In",
    description: "Our team is fully remote, serving users worldwide.",
    value: "Global, Remote-first",
    color: "bg-orange-100 text-orange-600",
  },
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactUsPage() {
  const t = useTranslations();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = t("contact.errorName");
    if (!formData.email.trim()) newErrors.email = t("contact.errorEmail");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = t("contact.errorEmailInvalid");
    if (!formData.subject.trim()) newErrors.subject = t("contact.errorSubject");
    if (!formData.message.trim()) newErrors.message = t("contact.errorMessage");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormState("submitting");
    await new Promise((res) => setTimeout(res, 1400));
    setFormState("success");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <Reveal>
        <section className="pt-20 pb-12 text-center px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-600 text-sm font-medium mb-6">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {t("contact.badge")}
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-4"
            >
              {t("contact.heroTitle")}
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-[var(--muted-foreground)] leading-relaxed"
            >
              {t("contact.heroSubtitle")}
            </motion.p>
          </motion.div>
        </section>
      </Reveal>

      {/* Contact Methods */}
      <Reveal>
        <section className="py-10 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_METHODS.map((method, i) => (
              <motion.div
                key={method.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-black/5 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] flex flex-col gap-3"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${method.color}`}>
                  <method.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)] text-sm">{method.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">{method.description}</p>
                </div>
                <p className="text-sm font-medium text-violet-600 mt-auto">{method.value}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Main Form + Info */}
      <Reveal>
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left info panel */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] tracking-tight mb-2">
                  {t("contact.formSideTitle")}
                </h2>
                <p className="text-[var(--muted-foreground)] text-sm leading-relaxed">
                  {t("contact.formSideBody")}
                </p>
              </div>

              <div className="bg-gradient-to-br from-violet-600 to-violet-800 rounded-2xl p-6 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <MessageSquare className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <p className="font-semibold text-lg mb-1">{t("contact.tipTitle")}</p>
                <p className="text-white/80 text-sm leading-relaxed">{t("contact.tipBody")}</p>
              </div>

              <div className="bg-white rounded-2xl border border-black/5 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <p className="text-sm font-semibold text-[var(--foreground)] mb-3">{t("contact.topicsTitle")}</p>
                <ul className="space-y-2">
                  {(t.raw("contact.topics") as string[]).map((topic: string, i: number) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                      <CheckCircle className="h-4 w-4 text-violet-500 flex-shrink-0" aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-black/5 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)]">
                {formState === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col items-center justify-center py-16 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-8 w-8 text-green-600" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--foreground)]">{t("contact.successTitle")}</h3>
                    <p className="text-[var(--muted-foreground)] text-sm max-w-xs leading-relaxed">{t("contact.successBody")}</p>
                    <button
                      onClick={() => { setFormState("idle"); setFormData({ name: "", email: "", subject: "", message: "" }); }}
                      className="mt-2 px-5 py-2 rounded-lg bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition-colors duration-200"
                    >
                      {t("contact.successCta")}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                          {t("contact.labelName")} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t("contact.placeholderName")}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[var(--background)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 ${errors.name ? "border-red-400" : "border-black/10"}`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                          {t("contact.labelEmail")} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t("contact.placeholderEmail")}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[var(--background)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 ${errors.email ? "border-red-400" : "border-black/10"}`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                        {t("contact.labelSubject")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[var(--background)] text-[var(--foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 ${errors.subject ? "border-red-400" : "border-black/10"}`}
                      >
                        <option value="">{t("contact.placeholderSubject")}</option>
                        {(t.raw("contact.subjectOptions") as string[]).map((opt: string, i: number) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                        {t("contact.labelMessage")} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t("contact.placeholderMessage")}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[var(--background)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 resize-none ${errors.message ? "border-red-400" : "border-black/10"}`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.message}
                        </p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={formState === "submitting"}
                      whileHover={{ scale: formState === "submitting" ? 1 : 1.02 }}
                      whileTap={{ scale: formState === "submitting" ? 1 : 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {formState === "submitting" ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          {t("contact.submitting")}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          {t("contact.submitCta")}
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ nudge */}
      <Reveal>
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl border border-black/5 bg-white p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <div>
                <p className="text-xs font-medium text-violet-600 uppercase tracking-wide mb-1">{t("contact.faqNudgeEyebrow")}</p>
                <h2 className="text-xl font-bold text-[var(--foreground)] tracking-tight mb-1">{t("contact.faqNudgeTitle")}</h2>
                <p className="text-sm text-[var(--muted-foreground)]">{t("contact.faqNudgeBody")}</p>
              </div>
              <a
                href="/faq"
                className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors duration-200"
              >
                {t("contact.faqNudgeCta")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}