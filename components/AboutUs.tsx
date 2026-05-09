"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Play, CheckCircle2, Users, Rocket, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let s: number | null = null;
    const step = (t: number) => {
      if (!s) s = t;
      const p = Math.min((t - s) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

const features = [
  "Senior-only delivery team",
  "Transparent weekly check-ins",
  "Production-grade code quality",
  "Long-term partnerships, not gigs",
];

export default function AboutUs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const projects = useCountUp(100, 1800, inView);
  const clients = useCountUp(50, 2000, inView);
  const years = useCountUp(5, 1600, inView);

  return (
    <section
      id="about-us"
      ref={ref}
      className="relative overflow-hidden py-32"
    >
      <div className="pointer-events-none absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-violet-500/[0.08] blur-[120px]" />

      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <Badge variant="default">About us</Badge>
            <h2 className="mt-6 text-balance text-4xl font-black tracking-tighter text-gradient md:text-5xl lg:text-6xl">
              We digitalize.
              <br />
              <span className="shimmer-text">You scale.</span>
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-white/70">
             Our multinational team is built upon a strong foundation of years of experience, industry standards and certifications and continuous training in the latest trends and technologies, with practical and applicable knowledge that makes for an affordable development process, the fastest turnaround, and the utmost quality available in the market.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/55">
              The result is an affordable development process, the fastest
              turnaround in the market, and the highest quality delivery you
              can buy.
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <CheckCircle2 className="size-4 flex-shrink-0 text-cyan-400" />
                  {f}
                </motion.li>
              ))}
            </ul>

            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { value: projects, suffix: "+", label: "Projects", icon: Rocket },
                { value: clients, suffix: "+", label: "Clients", icon: Users },
                { value: years, suffix: "+", label: "Years", icon: Award },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 backdrop-blur-md"
                  >
                    <Icon className="mb-3 size-5 text-cyan-400" />
                    <div className="text-3xl font-black text-gradient-cyan">
                      {s.value}
                      {s.suffix}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="group relative">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
                style={{
                  background:
                    "linear-gradient(135deg, #22d3ee, #3b82f6 50%, #a855f7)",
                }}
              />

              <div
                className="relative aspect-video overflow-hidden rounded-[2rem] border border-white/[0.1]"
                style={{
                  background:
                    "linear-gradient(135deg, #0a0a0c 0%, #14141a 50%, #0a0a0c 100%)",
                  boxShadow:
                    "0 30px 80px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 20%, rgba(34,211,238,0.25), transparent 50%), radial-gradient(circle at 70% 80%, rgba(168,85,247,0.2), transparent 55%)",
                  }}
                />

                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-cyan-400/30" />
                    <span
                      className="absolute -inset-4 -z-10 rounded-full opacity-60 blur-xl"
                      style={{
                        background:
                          "linear-gradient(135deg, #22d3ee, #a855f7)",
                      }}
                    />
                    <a
                      href="https://youtu.be/7DgdnHwZxr8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
                      style={{
                        background:
                          "linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #a855f7 100%)",
                        boxShadow: "0 0 60px rgba(34,211,238,0.5)",
                      }}
                    >
                      <Play
                        className="ml-1 size-9 fill-black text-black"
                        strokeWidth={0}
                      />
                    </a>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 flex items-center gap-2.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                    Watch on YouTube
                  </span>
                </div>

                <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                    HD · 4K
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
