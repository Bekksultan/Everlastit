"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  Check,
  Sparkles,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const services = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "E-commerce",
  "AI Integration",
  "Cloud / DevOps",
];

const budgets = ["< $5k", "$5k–$15k", "$15k–$50k", "$50k+"];

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@everlastit.com",
    href: "mailto:hello@everlastit.com",
    accent: "#22d3ee",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+420 606 066 893",
    href: "tel:+420606066893",
    accent: "#a855f7",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Karolinská 654/2, 186 00 Praha 8 — Karlín",
    href: "https://maps.google.com/?q=Karolinská+654/2,+186+00+Praha+8",
    accent: "#3b82f6",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  function toggleService(s: string) {
    setPicked((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email and a short message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("That email doesn't look right.");
      return;
    }

    setStatus("sending");

    const subject = `New project inquiry — ${name}`;
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      budget ? `Budget: ${budget}` : null,
      picked.length ? `Interested in: ${picked.join(", ")}` : null,
      "",
      "Message:",
      message,
    ].filter(Boolean) as string[];
    const body = lines.join("\n");

    const mailto = `mailto:hello@everlastit.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      window.location.href = mailto;
      setStatus("sent");
    }, 600);
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-zinc-950/40 py-32 noise"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[480px] w-[480px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-[420px] w-[420px] rounded-full bg-violet-500/[0.08] blur-[120px]" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <Badge variant="default" className="gap-2">
              <Sparkles className="size-3" />
              Let&apos;s talk
            </Badge>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl">
              Tell us about
              <br />
              <span className="shimmer-text">your project.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/55 md:text-right">
            Drop us a line — we usually reply within one business day. No bots,
            no boilerplate.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

              <h3 className="text-2xl font-black tracking-tight text-white">
                Reach us directly
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                Prefer a call or a quick message? Use whichever works for you.
              </p>

              <ul className="mt-8 space-y-3">
                {channels.map((c) => {
                  const Icon = c.icon;
                  return (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group relative flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                      >
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110"
                          style={{
                            borderColor: `${c.accent}40`,
                            background: `${c.accent}15`,
                            color: c.accent,
                          }}
                        >
                          <Icon className="size-5" strokeWidth={1.6} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">
                            {c.label}
                          </div>
                          <div className="mt-1 break-words text-sm font-semibold text-white">
                            {c.value}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                  <Clock className="size-4" />
                </span>
                <div className="text-xs leading-relaxed text-white/60">
                  <span className="text-white">Avg. response</span>{" "}
                  <span className="text-white/45">under 24h · Mon–Fri</span>
                </div>
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl md:p-10"
            >
              <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Your name"
                  required
                  value={name}
                  onChange={(v) => setName(v)}
                  placeholder="Jane Doe"
                />
                <Field
                  label="Email"
                  required
                  type="email"
                  value={email}
                  onChange={(v) => setEmail(v)}
                  placeholder="jane@company.com"
                />
                <Field
                  label="Company"
                  className="md:col-span-2"
                  value={company}
                  onChange={(v) => setCompany(v)}
                  placeholder="Optional — your business or project name"
                />
              </div>

              <div className="mt-7">
                <Label>What can we help with?</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {services.map((s) => {
                    const on = picked.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleService(s)}
                        className={`group relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
                          on
                            ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-200 shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]"
                            : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all ${
                            on
                              ? "border-cyan-400 bg-cyan-400 text-black"
                              : "border-white/20"
                          }`}
                        >
                          {on && <Check className="size-2.5" strokeWidth={3} />}
                        </span>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <Label>Estimated budget</Label>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {budgets.map((b) => {
                    const on = budget === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(on ? "" : b)}
                        className={`relative rounded-xl border px-3 py-2.5 text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                          on
                            ? "border-violet-400/50 bg-violet-400/10 text-violet-200 shadow-[0_0_20px_-4px_rgba(168,85,247,0.5)]"
                            : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <Label required>Tell us about your project</Label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A few lines about goals, timeline and anything we should know…"
                  className="mt-3 w-full resize-none rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-cyan-400/40 focus:bg-white/[0.04] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.08)]"
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-xs font-semibold text-rose-300"
                >
                  {error}
                </motion.p>
              )}

              <div className="mt-8 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-[11px] leading-relaxed text-white/40">
                  By submitting, you agree to our&nbsp;
                  <a
                    href="/Privacy-Policy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:text-white/70 hover:underline"
                  >
                    privacy policy
                  </a>
                  .
                </p>

                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  disabled={status === "sending"}
                  className="gap-2"
                >
                  {status === "sent" ? (
                    <>
                      <Check className="size-4" strokeWidth={2.5} />
                      Sent — check your email
                    </>
                  ) : status === "sending" ? (
                    <>
                      <span className="size-3.5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Send message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Label({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/55">
      {children}
      {required && <span className="ml-1 text-cyan-300">*</span>}
    </label>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
  placeholder,
  className = "",
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label required={required}>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-3 w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-cyan-400/40 focus:bg-white/[0.04] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.08)]"
      />
    </div>
  );
}
