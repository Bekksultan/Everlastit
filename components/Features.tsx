"use client";

import { motion } from "motion/react";
import { Zap, Lightbulb, Palette, ArrowUpRight } from "lucide-react";

const cards = [
  {
    number: "01",
    title: "Future Concept",
    description:
      "Your success is our equation. We deliver solutions engineered to outlast the noise — built for the long run, no matter how fast the industry shifts.",
    icon: Zap,
    accent: "from-cyan-400 to-blue-500",
  },
  {
    number: "02",
    title: "The Big Ideas",
    description:
      "Entrust your brand with us. A premier, structured approach removes blockers, surfaces the real problem, and ships the solution.",
    icon: Lightbulb,
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    number: "03",
    title: "Creative Solutions",
    description:
      "Hand-picked IT minds blend UX strategy with sharp UI to build intuitive, on-brand environments your users genuinely want to live in.",
    icon: Palette,
    accent: "from-blue-400 to-violet-500",
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/[0.06] blur-3xl" />

      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/30"
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${card.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`}
                />

                <span className="pointer-events-none absolute -right-3 -top-6 select-none text-9xl font-black text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.05]">
                  {card.number}
                </span>

                <div className="relative z-10">
                  <div
                    className={`mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${card.accent} bg-opacity-10 p-px transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-zinc-950">
                      <Icon className="size-6 text-white" strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="mb-3 text-2xl font-bold tracking-tight transition-colors group-hover:text-cyan-300">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/55">
                    {card.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300/0 transition-all duration-500 group-hover:text-cyan-300">
                    Explore
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>

                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r ${card.accent} transition-all duration-700 group-hover:w-full`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
