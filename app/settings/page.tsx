"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Lock, Eye, EyeOff, Check, AlertCircle, Mail, Globe, Moon, Trash2, Download, Shield, Sparkles, ChevronRight } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "profile", label: "Profile", icon: User },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Lock },
  { key: "appearance", label: "Appearance", icon: Globe },
  { key: "billing", label: "Billing & Credits", icon: Sparkles },
  { key: "danger", label: "Danger Zone", icon: AlertCircle },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] p-6 mb-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-gray-900">{title}</h2>
        {description && (
          <p className="text-sm text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-black/10 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200"
      />
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-black/5 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
          checked ? "bg-[var(--accent)]" : "bg-gray-200"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200",
            checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

function SaveButton({
  saved,
  onClick,
}: {
  saved: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200",
        saved
          ? "bg-green-500 text-white"
          : "bg-[var(--accent)] text-white hover:opacity-90"
      )}
    >
      {saved ? (
        <>
          <Check className="h-4 w-4" />
          Saved
        </>
      ) : (
        "Save changes"
      )}
    </motion.button>
  );
}

// ── Profile Tab ──────────────────────────────────────────────────────────────
function ProfileTab() {
  const [name, setName] = useState("Alex Chen");
  const [email, setEmail] = useState("alex@example.com");
  const [username, setUsername] = useState("alexchen");
  const [bio, setBio] = useState(
    "Building things with AI. Passionate about React, TypeScript, and great UX."
  );
  const [website, setWebsite] = useState("https://alexchen.dev");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <Reveal>
        <SectionCard
          title="Personal Information"
          description="Update your name, username, and public profile details."
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center text-white text-xl font-bold shadow-md">
              AC
            </div>
            <div>
              <button className="text-sm font-medium text-[var(--accent)] hover:underline">
                Change avatar
              </button>
              <p className="text-xs text-gray-400 mt-0.5">
                JPG, PNG or GIF. Max 2MB.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <InputField
              label="Full name"
              value={name}
              onChange={setName}
              placeholder="Your full name"
            />
            <InputField
              label="Username"
              value={username}
              onChange={setUsername}
              placeholder="username"
              hint="builder.hotcode.ai/@username"
            />
          </div>
          <InputField
            label="Email address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
          />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-black/10 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200 resize-none"
              placeholder="Tell us a bit about yourself"
            />
          </div>
          <InputField
            label="Website"
            type="url"
            value={website}
            onChange={setWebsite}
            placeholder="https://yoursite.com"
          />
          <div className="flex justify-end mt-2">
            <SaveButton saved={saved} onClick={handleSave} />
          </div>
        </SectionCard>
      </Reveal>

      <Reveal delay={0.08}>
        <SectionCard
          title="Connected Accounts"
          description="Link external accounts for faster sign-in."
        >
          {[
            { name: "GitHub", connected: true, icon: "GH" },
            { name: "Google", connected: false, icon: "G" },
          ].map((acc) => (
            <div
              key={acc.name}
              className="flex items-center justify-between py-3 border-b border-black/5 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                  {acc.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {acc.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {acc.connected ? "Connected" : "Not connected"}
                  </p>
                </div>
              </div>
              <button
                className={cn(
                  "text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors",
                  acc.connected
                    ? "text-red-500 hover:bg-red-50"
                    : "text-[var(--accent)] hover:bg-[var(--accent)]/10"
                )}
              >
                {acc.connected ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </SectionCard>
      </Reveal>
    </>
  );
}

// ── Notifications Tab ────────────────────────────────────────────────────────
function NotificationsTab() {
  const [email, setEmail] = useState(true);
  const [builds, setBuilds] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [credits, setCredits] = useState(true);
  const [weekly, setWeekly] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Reveal>
      <SectionCard
        title="Notification Preferences"
        description="Choose what you want to be notified about."
      >
        <ToggleSwitch
          checked={email}
          onChange={setEmail}
          label="Email notifications"
          description="Receive notifications via email"
        />
        <ToggleSwitch
          checked={builds}
          onChange={setBuilds}
          label="Build completions"
          description="Get notified when your website generation finishes"
        />
        <ToggleSwitch
          checked={credits}
          onChange={setCredits}
          label="Low credit alerts"
          description="Alert when your credit balance drops below 10"
        />
        <ToggleSwitch
          checked={marketing}
          onChange={setMarketing}
          label="Product updates"
          description="News about new features and improvements"
        />
        <ToggleSwitch
          checked={weekly}
          onChange={setWeekly}
          label="Weekly digest"
          description="A summary of your activity every Monday"
        />
        <div className="flex justify-end mt-4">
          <SaveButton saved={saved} onClick={handleSave} />
        </div>
      </SectionCard>
    </Reveal>
  );
}

// ── Security Tab ─────────────────────────────────────────────────────────────
function SecurityTab() {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [twoFa, setTwoFa] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sessions = [
    {
      device: "MacBook Pro — Chrome",
      location: "San Francisco, US",
      time: "Active now",
      current: true,
    },
    {
      device: "iPhone 15 — Safari",
      location: "San Francisco, US",
      time: "2 hours ago",
      current: false,
    },
    {
      device: "Windows PC — Firefox",
      location: "New York, US",
      time: "3 days ago",
      current: false,
    },
  ];

  return (
    <>
      <Reveal>
        <SectionCard
          title="Change Password"
          description="Use a strong password you don't use elsewhere."
        >
          <div className="relative mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Current password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-black/10 bg-gray-50 px-3.5 py-2.5 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Toggle password visibility"
              >
                {showCurrent ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <div className="relative mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                New password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-black/10 bg-gray-50 px-3.5 py-2.5 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Toggle new password visibility"
                >
                  {showNew ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            <InputField
              label="Confirm new password"
              type="password"
              value={confirmPw}
              onChange={setConfirmPw}
              placeholder="••••••••"
            />
          </div>
          <div className="flex justify-end mt-2">
            <SaveButton saved={saved} onClick={handleSave} />
          </div>
        </SectionCard>
      </Reveal>

      <Reveal delay={0.08}>
        <SectionCard
          title="Two-Factor Authentication"
          description="Add an extra layer of security to your account."
        >
          <ToggleSwitch
            checked={twoFa}
            onChange={setTwoFa}
            label="Enable 2FA"
            description="Require a verification code when signing in"
          />
          {twoFa && (
            <div className="mt-4 rounded-xl bg-[var(--accent)]/5 border border-[var(--accent)]/20 p-4">
              <p className="text-sm text-gray-700 font-medium mb-1">
                Authenticator app setup
              </p>
              <p className="text-xs text-gray-500">
                Scan the QR code with your authenticator app (Google
                Authenticator, Authy, etc.) to complete setup.
              </p>
              <div className="mt-3 h-24 w-24 rounded-lg bg-gray-200 flex items-center justify-center text-xs text-gray-400">
                QR Code
              </div>
            </div>
          )}
        </SectionCard>
      </Reveal>

      <Reveal delay={0.16}>
        <SectionCard
          title="Active Sessions"
          description="Manage devices currently signed in to your account."
        >
          {sessions.map((s) => (
            <div
              key={s.device}
              className="flex items-center justify-between py-3 border-b border-black/5 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Shield className="h-4 w-4 text-gray-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 flex items-center gap-2">
                    {s.device}
                    {s.current && (
                      <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full font-medium">
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">
                    {s.location} · {s.time}
                  </p>
                </div>
              </div>
              {!s.current && (
                <button className="text-xs font-semibold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                  Revoke
                </button>
              )}
            </div>
          ))}
        </SectionCard>
      </Reveal>
    </>
  );
}

// ── Appearance Tab ───────────────────────────────────────────────────────────
function AppearanceTab() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [language, setLanguage] = useState("en");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Reveal>
      <SectionCard
        title="Appearance"
        description="Customize how Builder looks and feels for you."
      >
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Theme
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(["light", "dark", "system"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-200",
                  theme === t
                    ? "border-[var(--accent)] bg-[var(--accent)]/5"
                    : "border-black/8 bg-gray-50 hover:border-black/20"
                )}
              >
                <div
                  className={cn(
                    "h-10 w-full rounded-lg",
                    t === "light"
                      ? "bg-white border border-black/10"
                      : t === "dark"
                      ? "bg-gray-900"
                      : "bg-gradient-to-r from-white to-gray-900"
                  )}
                />
                <span className="text-xs font-medium text-gray-700 capitalize">
                  {t}
                </span>
                {theme === t && (
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="ja">日本語</option>
          </select>
        </div>

        <div className="flex justify-end">
          <SaveButton saved={saved} onClick={handleSave} />
        </div>
      </SectionCard>
    </Reveal>
  );
}

// ── Billing Tab ──────────────────────────────────────────────────────────────
function BillingTab() {
  const transactions = [
    {
      id: "txn_001",
      desc: "Pro — 250 credits",
      date: "Jun 12, 2025",
      amount: "$23.00",
      status: "Paid",
    },
    {
      id: "txn_002",
      desc: "Starter — 100 credits",
      date: "May 3, 2025",
      amount: "$10.00",
      status: "Paid",
    },
    {
      id: "txn_003",
      desc: "Free plan renewal",
      date: "Apr 1, 2025",
      amount: "$0.00",
      status: "Free",
    },
  ];

  return (
    <>
      <Reveal>
        <SectionCard
          title="Credit Balance"
          description="Your current credits and usage."
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {[
              { label: "Available credits", value: "187", accent: true },
              { label: "Used this month", value: "63", accent: false },
              { label: "Total purchased", value: "350", accent: false },
            ].map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "rounded-xl p-4 border",
                  stat.accent
                    ? "bg-[var(--accent)]/5 border-[var(--accent)]/20"
                    : "bg-gray-50 border-black/5"
                )}
              >
                <p
                  className={cn(
                    "text-2xl font-bold",
                    stat.accent ? "text-[var(--accent)]" : "text-gray-900"
                  )}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
            <div
              className="bg-[var(--accent)] h-2 rounded-full transition-all duration-500"
              style={{ width: "53%" }}
            />
          </div>
          <p className="text-xs text-gray-400">
            187 of 350 credits remaining
          </p>
          <div className="flex justify-end mt-4">
            <motion.a
              href="/pricing"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] text-white px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Sparkles className="h-4 w-4" />
              Buy more credits
            </motion.a>
          </div>
        </SectionCard>
      </Reveal>

      <Reveal delay={0.08}>
        <SectionCard
          title="Billing History"
          description="Your past transactions and invoices."
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/5">
                  <th className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4">
                    Description
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4">
                    Date
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4">
                    Amount
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 pb-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-black/5 last:border-0"
                  >
                    <td className="py-3 pr-4 font-medium text-gray-800">
                      {tx.desc}
                    </td>
                    <td className="py-3 pr-4 text-gray-500">{tx.date}</td>
                    <td className="py-3 pr-4 text-gray-800">{tx.amount}</td>
                    <td className="py-3">
                      <span
                        className={cn(
                          "text-xs font-semibold px-2 py-0.5 rounded-full",
                          tx.status === "Paid"
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-500"
                        )}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </Reveal>

      <Reveal delay={0.16}>
        <SectionCard
          title="Export Data"
          description="Download a copy of your account data."
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Export all your projects, settings, and billing history as a
                JSON archive.
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Processing may take a few minutes.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </SectionCard>
      </Reveal>
    </>
  );
}

// ── Danger Zone Tab ──────────────────────────────────────────────────────────
function DangerTab() {
  const [confirmText, setConfirmText] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <Reveal>
      <SectionCard title="Danger Zone" description="Irreversible account actions.">
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-orange-200 bg-orange-50 p-4">
            <div>
              <p className="text-sm font-semibold text-orange-800">
                Export and leave
              </p>
              <p className="text-xs text-orange-600 mt-0.5">
                Download all your data before deleting your account.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-white px-4 py-2 text-sm font-medium text-orange-700 hover:bg-orange-50 transition-colors">
              <Download className="h-4 w-4" />
              Export data
            </button>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-red-800">
                  Delete account
                </p>
                <p className="text-xs text-red-600 mt-0.5">
                  Permanently delete your account and all associated data. This
                  cannot be undone.
                </p>
              </div>
              <button
                onClick={() => setShowConfirm((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500 text-white px-4 py-2 text-sm font-semibold hover:bg-red-600 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
            {showConfirm && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 border-t border-red-200 pt-3"
              >
                <p className="text-xs text-red-700 mb-2 font-medium">
                  Type <span className="font-bold">DELETE</span> to confirm:
                </p>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full rounded-xl border border-red-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400/40 focus:border-red-400 transition-all duration-200 mb-3"
                />
                <button
                  disabled={confirmText !== "DELETE"}
                  className="w-full rounded-xl bg-red-500 text-white py-2.5 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-600 transition-colors"
                >
                  Permanently delete my account
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </SectionCard>
    </Reveal>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("profile");

  const tabContent: Record<TabKey, React.ReactNode> = {
    profile: <ProfileTab />,
    notifications: <NotificationsTab />,
    security: <SecurityTab />,
    appearance: <AppearanceTab />,
    billing: <BillingTab />,
    danger: <DangerTab />,
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] pt-8 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <Reveal>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Settings
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your account, preferences, and billing.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar nav */}
          <Reveal className="md:w-56 shrink-0">
            <nav className="rounded-2xl border border-black/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] p-2 sticky top-24">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.key;
                return (
                  <motion.button
                    key={tab.key}
                    whileHover={{ x: 2 }}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 mb-0.5 last:mb-0",
                      isActive
                        ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        tab.key === "danger" && !isActive
                          ? "text-red-400"
                          : ""
                      )}
                    />
                    <span
                      className={
                        tab.key === "danger" && !isActive ? "text-red-500" : ""
                      }
                    >
                      {tab.label}
                    </span>
                    {isActive && (
                      <ChevronRight className="h-3.5 w-3.5 ml-auto opacity-60" />
                    )}
                  </motion.button>
                );
              })}
            </nav>
          </Reveal>

          {/* Content area */}
          <div className="flex-1 min-w-0">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {tabContent[activeTab]}
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}