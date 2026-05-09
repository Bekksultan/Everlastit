"use client";

import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    name: "Miguel C.",
    company: "Prague Guitar Academy",
    role: "Founder",
    content:
      "“I approached Everlast IT for a website redesign and I’m very happy with the new design. The colour scheme and distribution really transmits the character and emotions that I wanted to transmit with the new design. They also ensured that the design looks good on all platforms, cell phones, tablets, etc, which is very important to me.”",
    stars: 5,
    initial: "M",
    color: "#f59e0b",
  },
  {
    name: "Zuzanna J.",
    company: "Pizzerie Cucina",
    role: "Operations",
    content:
      "The team at EverlastIT made me a tailored plan featuring solutions that could streamline my workflow, by using automated tools that I’d never previously considered. With our new digital inventory and integration system, we have seen our food costs go down by over 43%. We are running more efficiently than ever, and during these tough times, margins are tight, so saving wherever we can is crucial.",
    stars: 5,
    initial: "Z",
    color: "#10b981",
  },
  {
    name: "Honza D.",
    company: "Top Change",
    role: "Director",
    content:
      "We have been running our money exchange business for 5+ years without a website and decided it was time to go digital. The team at EverlastIT took our ideas and made it a reality! From first contact they were extremely responsive and always there when we needed them. We are so happy with the final product and look forward to a long-standing relationship with EverlastIT.",
    stars: 5,
    initial: "H",
    color: "#22d3ee",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-violet-500/[0.06] blur-[120px]" />

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex flex-col items-center text-center"
        >
          <Badge variant="default">Reviews</Badge>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl">
            Loved by founders
            <br />
            who ship fast.
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative"
            >
              <div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-50"
                style={{
                  background: `linear-gradient(135deg, ${t.color}, transparent 60%)`,
                }}
              />

              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-white/[0.18]">
                <Quote
                  className="mb-5 size-10 transition-transform duration-500 group-hover:scale-110"
                  style={{ color: `${t.color}80` }}
                />

                <p className="flex-1 text-[15px] leading-relaxed text-white/70">
                  {t.content}
                </p>

                <div className="mt-7 flex items-center gap-1.5">
                  {Array.from({ length: t.stars }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="size-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-white/[0.06] pt-6">
                  <div
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-lg font-black text-black"
                    style={{
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`,
                      boxShadow: `0 0 24px -4px ${t.color}80`,
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-bold text-white">{t.name}</div>
                    <div className="mt-0.5 text-xs text-white/50">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                  style={{
                    background: `linear-gradient(90deg, ${t.color}, transparent)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
