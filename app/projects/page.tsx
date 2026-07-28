"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, Globe, Clock, Star, MoreVertical, Eye, Download, Trash2, Edit, Sparkles, ArrowRight, CheckCircle, AlertCircle, Circle, Layout, Calendar } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";

type ProjectStatus = "live" | "draft" | "building" | "error";
type ProjectCategory = "All" | "Portfolio" | "Landing Page" | "E-commerce" | "Blog" | "SaaS" | "Other";

interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  category: string;
  thumbnail: string;
  createdAt: string;
  updatedAt: string;
  credits: number;
  starred: boolean;
  url?: string;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: "proj_1",
    name: "Alex Chen Portfolio",
    description: "Modern developer portfolio with dark theme, project showcase, and contact form.",
    status: "live",
    category: "Portfolio",
    thumbnail: "/images/alex-chen-portfolio-website.jpg",
    createdAt: "2025-01-15",
    updatedAt: "2025-01-20",
    credits: 3,
    starred: true,
    url: "https://alexchen.dev",
  },
  {
    id: "proj_2",
    name: "Tesla Clone Landing",
    description: "AI-generated Tesla-inspired landing page with full-bleed hero and model showcase.",
    status: "live",
    category: "Landing Page",
    thumbnail: "/images/tesla-landing-page-website.jpg",
    createdAt: "2025-01-10",
    updatedAt: "2025-01-18",
    credits: 4,
    starred: false,
    url: "https://tesla-clone.vercel.app",
  },
  {
    id: "proj_3",
    name: "Apple Store Concept",
    description: "Premium e-commerce concept inspired by Apple's design language and product pages.",
    status: "draft",
    category: "E-commerce",
    thumbnail: "/images/apple-store-concept-website.jpg",
    createdAt: "2025-01-08",
    updatedAt: "2025-01-12",
    credits: 5,
    starred: true,
  },
  {
    id: "proj_4",
    name: "SaaS Dashboard UI",
    description: "Analytics dashboard with charts, stat cards, and a clean sidebar navigation.",
    status: "building",
    category: "SaaS",
    thumbnail: "/images/saas-dashboard-analytics-ui.jpg",
    createdAt: "2025-01-22",
    updatedAt: "2025-01-22",
    credits: 2,
    starred: false,
  },
  {
    id: "proj_5",
    name: "Minimal Blog",
    description: "Clean editorial blog with typography-first design, dark mode, and RSS feed.",
    status: "live",
    category: "Blog",
    thumbnail: "/images/minimal-editorial-blog-website.jpg",
    createdAt: "2024-12-28",
    updatedAt: "2025-01-05",
    credits: 3,
    starred: false,
    url: "https://minimal-blog.vercel.app",
  },
  {
    id: "proj_6",
    name: "Startup Landing Page",
    description: "High-converting SaaS landing page with pricing, testimonials, and feature grid.",
    status: "live",
    category: "Landing Page",
    thumbnail: "/images/startup-saas-landing-page.jpg",
    createdAt: "2024-12-20",
    updatedAt: "2024-12-30",
    credits: 4,
    starred: true,
    url: "https://startup-landing.vercel.app",
  },
  {
    id: "proj_7",
    name: "Restaurant Website",
    description: "Warm, inviting restaurant site with menu, reservations, and gallery section.",
    status: "error",
    category: "Other",
    thumbnail: "/images/restaurant-website-warm-design.jpg",
    createdAt: "2025-01-19",
    updatedAt: "2025-01-19",
    credits: 3,
    starred: false,
  },
  {
    id: "proj_8",
    name: "Freelancer Portfolio",
    description: "Creative freelancer portfolio with animated hero, case studies, and testimonials.",
    status: "draft",
    category: "Portfolio",
    thumbnail: "/images/freelancer-portfolio-creative-website.jpg",
    createdAt: "2025-01-14",
    updatedAt: "2025-01-16",
    credits: 2,
    starred: false,
  },
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  ...Array.from(new Set(MOCK_PROJECTS.map((p) => p.category))) as Exclude<ProjectCategory, "All">[],
];

const STATUS_CONFIG: Record<ProjectStatus, { label: string; color: string; icon: React.ReactNode }> = {
  live: {
    label: "Live",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    icon: <CheckCircle className="h-3 w-3" />,
  },
  draft: {
    label: "Draft",
    color: "text-gray-500 bg-gray-50 border-gray-200",
    icon: <Circle className="h-3 w-3" />,
  },
  building: {
    label: "Building",
    color: "text-blue-600 bg-blue-50 border-blue-200",
    icon: <Sparkles className="h-3 w-3" />,
  },
  error: {
    label: "Error",
    color: "text-red-600 bg-red-50 border-red-200",
    icon: <AlertCircle className="h-3 w-3" />,
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function ProjectCard({ project, onToggleStar, onDelete }: {
  project: Project;
  onToggleStar: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = STATUS_CONFIG[project.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl border border-black/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_12px_32px_-8px_rgba(0,0,0,0.14)] transition-all duration-300 overflow-hidden"
    >
      {/* Thumbnail */}
      <div className="relative h-44 bg-gradient-to-br from-[var(--accent)]/10 to-purple-100 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        {/* Status badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${status.color}`}>
          {status.icon}
          {status.label}
        </div>
        {/* Star */}
        <button
          onClick={() => onToggleStar(project.id)}
          aria-label={project.starred ? "Unstar project" : "Star project"}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-black/5 hover:bg-white transition-all duration-200"
        >
          <Star
            className={`h-3.5 w-3.5 transition-colors ${project.starred ? "fill-amber-400 text-amber-400" : "text-gray-400"}`}
          />
        </button>
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <Link
            href={`/generate?project=${project.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full text-xs font-semibold text-gray-800 shadow-md hover:bg-gray-50 transition-all"
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-1">{project.name}</h3>
          {/* Menu */}
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Project options"
              className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-8 z-20 w-40 bg-white rounded-xl border border-black/[0.07] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.16)] py-1"
                >
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Edit className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" /> Export code
                  </button>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Globe className="h-3.5 w-3.5" /> View live
                    </a>
                  )}
                  <div className="my-1 border-t border-black/5" />
                  <button
                    onClick={() => { onDelete(project.id); setMenuOpen(false); }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-3">{project.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDate(project.updatedAt)}
          </span>
          <span className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            {project.credits} credits
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function StatsBar({ projects }: { projects: Project[] }) {
  const total = projects.length;
  const live = projects.filter((p) => p.status === "live").length;
  const drafts = projects.filter((p) => p.status === "draft").length;
  const totalCredits = projects.reduce((sum, p) => sum + p.credits, 0);

  const stats = [
    { label: "Total Projects", value: total, icon: <Layout className="h-4 w-4" />, color: "text-[var(--accent)]" },
    { label: "Live", value: live, icon: <Globe className="h-4 w-4" />, color: "text-emerald-600" },
    { label: "Drafts", value: drafts, icon: <Clock className="h-4 w-4" />, color: "text-gray-500" },
    { label: "Credits Used", value: totalCredits, icon: <Sparkles className="h-4 w-4" />, color: "text-amber-500" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 0.07}>
          <div className="bg-white rounded-xl border border-black/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.06)] px-4 py-3 flex items-center gap-3">
            <span className={`${stat.color}`}>{stat.icon}</span>
            <div>
              <p className="text-xl font-bold text-gray-900 leading-none">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [sortBy, setSortBy] = useState<"updated" | "created" | "name">("updated");

  const filtered = useMemo(() => {
    let result = [...projects];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    result.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "created") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
    return result;
  }, [projects, search, activeCategory, sortBy]);

  const handleToggleStar = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p))
    );
  };

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                {t("projects.heading")}
              </h1>
              <p className="text-sm text-gray-500 mt-1">{t("projects.subheading")}</p>
            </div>
            <Link
              href="/generate"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-white text-sm font-semibold rounded-xl hover:opacity-90 active:scale-95 transition-all duration-200 shadow-[0_2px_8px_rgba(124,58,237,0.35)]"
            >
              <Plus className="h-4 w-4" />
              {t("projects.newProject")}
            </Link>
          </div>
        </Reveal>

        {/* Stats */}
        <StatsBar projects={projects} />

        {/* Filters & Search */}
        <Reveal>
          <div className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.08)] p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("projects.searchPlaceholder")}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-black/[0.07] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]/50 transition-all"
                />
              </div>
              {/* Sort */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "updated" | "created" | "name")}
                  className="pl-9 pr-8 py-2 text-sm bg-gray-50 border border-black/[0.07] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 appearance-none cursor-pointer"
                >
                  <option value="updated">{t("projects.sortUpdated")}</option>
                  <option value="created">{t("projects.sortCreated")}</option>
                  <option value="name">{t("projects.sortName")}</option>
                </select>
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[var(--accent)] text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Project Grid */}
        {filtered.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onToggleStar={handleToggleStar}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <Reveal>
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center mb-4">
                <Layout className="h-8 w-8 text-[var(--accent)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t("projects.emptyTitle")}</h3>
              <p className="text-sm text-gray-500 max-w-xs mb-6">{t("projects.emptyBody")}</p>
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all"
              >
                <Sparkles className="h-4 w-4" />
                {t("projects.emptyAction")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        )}

        {/* CTA Banner */}
        <Reveal>
          <div className="mt-16 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-purple-700 p-8 md:p-10 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-medium mb-4">
                <Sparkles className="h-3 w-3" />
                {t("projects.ctaBadge")}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">{t("projects.ctaHeading")}</h2>
              <p className="text-white/80 text-sm mb-6 max-w-md mx-auto">{t("projects.ctaBody")}</p>
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--accent)] font-semibold text-sm rounded-xl hover:bg-white/90 active:scale-95 transition-all duration-200 shadow-lg"
              >
                {t("projects.ctaButton")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

      </div>
    </main>
  );
}