"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const stats = [
  { value: "100+", label: "Projects shipped" },
  { value: "50+", label: "Happy clients" },
  { value: "5+", label: "Years building" },
  { value: "24/7", label: "Always on" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 noise"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20" />

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-32 h-[420px] w-[420px] animate-glow-pulse rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-32 h-[520px] w-[520px] animate-float-slow rounded-full bg-violet-500/20 blur-[140px]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-float-reverse rounded-full bg-blue-500/15 blur-[100px]" />
      </div>

      <div className="absolute inset-0 -z-10 hidden lg:block">
        <HeroScene />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black/30 to-black/80" />

      <div className="container-x relative">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Badge variant="glow" className="gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <Sparkles className="size-3" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em]">
               Revolutionizing your businesses digital footprint
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-4xl font-black leading-[1.12] tracking-tighter text-gradient md:text-6xl lg:text-[6rem]"
          >
            Accomplishing
            <br />
            new heights
            <br />
            <span className="relative inline-block">
              <span className="shimmer-text">together.</span>

            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl"
          >
            World-class IT services and bespoke software that helps your business
            grow, scale, and dominate the digital landscape with cinematic
            precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button asChild variant="gradient" size="xl" className="group">
              <Link href="#services">
                Let&apos;s work together
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link href="#portfolio">
                <Play className="size-4 fill-current" />
                View portfolio
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="group relative rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 backdrop-blur-md transition-all hover:border-cyan-400/30 hover:bg-white/[0.04]"
              >
                <div className="text-3xl font-black text-gradient-cyan md:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-cyan-400"
          />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
