"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, MessageCircle as Twitter, Code2 as Github } from 'lucide-react';
import { useTranslations } from "next-intl";
import {
  APP_NAME,
  footerProductLinks,
  footerResourceLinks,
  footerCompanyLinks,
} from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const getHref = (href: string) => {
    if (href.startsWith("#") && pathname !== "/") {
      return "/" + href;
    }
    return href;
  };

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-10"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center shadow-[0_2px_8px_rgba(124,58,237,0.35)] group-hover:shadow-[0_4px_16px_rgba(124,58,237,0.45)] transition-shadow duration-300">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-[var(--foreground)] text-sm tracking-tight">
                Builder
              </span>
            </Link>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-[220px]">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://twitter.com/hotcode"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--accent)]/10 transition-all duration-200"
                aria-label="Follow HotCode on Twitter"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/hotcode"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--accent)]/10 transition-all duration-200"
                aria-label="HotCode on GitHub"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Product column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-semibold text-[var(--foreground)] uppercase tracking-widest mb-4">
              {t("footer.productHeading")}
            </h3>
            <ul className="space-y-2.5">
              {footerProductLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={getHref(link.href)}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-semibold text-[var(--foreground)] uppercase tracking-widest mb-4">
              {t("footer.resourcesHeading")}
            </h3>
            <ul className="space-y-2.5">
              {footerResourceLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={getHref(link.href)}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-semibold text-[var(--foreground)] uppercase tracking-widest mb-4">
              {t("footer.companyHeading")}
            </h3>
            <ul className="space-y-2.5">
              {footerCompanyLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={getHref(link.href)}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--muted)]">{t("footer.copyright")}</p>
          <p className="text-xs text-[var(--muted)]">
            {APP_NAME}
          </p>
        </div>
      </div>
    </footer>
  );
}