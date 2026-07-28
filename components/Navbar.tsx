"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, Moon, Sun } from 'lucide-react';
import { useTranslations } from "next-intl";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const t = useTranslations();
  const navT = t.raw("nav") as Record<string, string>;
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState("EN");

  const languages = ["EN", "ES", "FR", "DE"];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      if (pathname === "/") {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const getHref = (href: string) => {
    if (href.startsWith("#") && pathname !== "/") {
      return "/" + href;
    }
    return href;
  };

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--surface)]/90 backdrop-blur-xl shadow-[0_1px_0_0_var(--border)] border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group flex-shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center shadow-[0_2px_8px_rgba(124,58,237,0.4)] group-hover:shadow-[0_4px_16px_rgba(124,58,237,0.5)] transition-shadow duration-300">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-[var(--foreground)] text-sm tracking-tight">
                Builder
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.key}
                    href={getHref(link.href)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? "text-[var(--primary)] bg-[var(--accent)]/10"
                        : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]/60"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {navT[link.key] ?? link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-[var(--accent)]/10 -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="hidden md:flex items-center gap-2">
              {/* Language switcher */}
              <div className="relative group">
                <button
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--foreground)] rounded-lg hover:bg-[var(--border)]/60 transition-all duration-200"
                  aria-label="Switch language"
                >
                  {lang}
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div className="absolute right-0 top-full mt-1 w-20 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-[0_4px_24px_rgba(124,58,237,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
                  {languages.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                        lang === l
                          ? "text-[var(--primary)] bg-[var(--accent)]/10"
                          : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]/40"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dark mode toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]/60 transition-all duration-200"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              {/* Sign In */}
              <Link
                href="/signin"
                className="px-3.5 py-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] rounded-lg hover:bg-[var(--border)]/60 transition-all duration-200"
              >
                {t("nav.signIn")}
              </Link>

              {/* Start Building */}
              <Link
                href="/generate"
                className="px-4 py-1.5 text-sm font-semibold text-white bg-[var(--primary)] rounded-lg hover:bg-[var(--primary)]/90 shadow-[0_2px_8px_rgba(124,58,237,0.35)] hover:shadow-[0_4px_16px_rgba(124,58,237,0.45)] transition-all duration-200 active:scale-95"
              >
                {t("nav.startBuilding")}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]/60 transition-all duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-16 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-xl border-b border-[var(--border)] shadow-[0_8px_32px_rgba(124,58,237,0.10)] md:hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.key}
                    href={getHref(link.href)}
                    onClick={(e) => {
                      handleNavClick(e, link.href);
                      setMobileOpen(false);
                    }}
                    className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                      isActive
                        ? "text-[var(--primary)] bg-[var(--accent)]/10"
                        : "text-[var(--foreground)] hover:bg-[var(--border)]/60"
                    }`}
                  >
                    {navT[link.key] ?? link.label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-3 border-t border-[var(--border)] flex flex-col gap-2">
                <Link
                  href="/signin"
                  className="px-4 py-2.5 text-sm font-medium text-center text-[var(--foreground)] border border-[var(--border)] rounded-xl hover:bg-[var(--border)]/40 transition-all duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  {t("nav.signIn")}
                </Link>
                <Link
                  href="/generate"
                  className="px-4 py-2.5 text-sm font-semibold text-center text-white bg-[var(--primary)] rounded-xl hover:bg-[var(--primary)]/90 shadow-[0_2px_8px_rgba(124,58,237,0.35)] transition-all duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  {t("nav.startBuilding")}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navbar */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}