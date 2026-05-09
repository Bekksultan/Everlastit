"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Code2, Smartphone, Wand2, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Web Development",
    description:
      "We design and build your website, making it fast, reliable, and getting you a return on investment while broadening your audience.",
    icon: Code2,
    tags: ["WordPress", "PHP", "Next.js", "React", "Node.js"],
    color: "#22d3ee",
  },
  {
    title: "UI/UX Design",
    description:
      "We make the user experience a key pillar of the product process, with extensive testing to ensure that it is fast, smooth, and reliable.",
    icon: Wand2,
    tags: ["Figma", "Prototyping", "Research"],
    color: "#a855f7",
  },
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps that feel native everywhere. Built so your customers find you, wherever they are.",
    icon: Smartphone,
    tags: ["React Native", "iOS", "Android"],
    color: "#3b82f6",
  },
];

function TiltCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 250,
    damping: 22,
  });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 250,
    damping: 22,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="perspective-1000"
    >
      {children}
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-zinc-950/40 py-32"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-violet-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex flex-col items-center text-center"
        >
          <Badge variant="default">Services</Badge>
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl">
            Everything you need to ship
          </h2>
          <p className="mt-5 max-w-xl text-white/55">
            From idea to deployment — a single team obsessed with quality, speed
            and the details others skip.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <TiltCard key={service.title} index={i}>
                <div
                  className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl transition-colors duration-500 hover:border-white/[0.18]"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <span
                    className="pointer-events-none absolute -left-2 -top-8 select-none text-8xl font-black text-white/[0.04] transition-colors duration-500 group-hover:text-white/[0.07]"
                  >
                    0{i + 1}
                  </span>

                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: service.color }}
                  />

                  <div
                    className="relative mb-8 inline-flex h-20 w-20 items-center justify-center rounded-3xl border transition-all duration-500 group-hover:scale-110"
                    style={{
                      borderColor: `${service.color}33`,
                      background: `radial-gradient(circle at 30% 20%, ${service.color}25, transparent 70%)`,
                    }}
                  >
                    <Icon
                      className="size-9"
                      style={{ color: service.color }}
                      strokeWidth={1.4}
                    />
                  </div>

                  <h3 className="mb-3 text-2xl font-bold tracking-tight transition-colors group-hover:text-white">
                    {service.title}
                  </h3>
                  <p className="mb-6 text-[15px] leading-relaxed text-white/55">
                    {service.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {service.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ color: service.color }}
                  >
                    Get started
                    <ArrowUpRight className="size-4" />
                  </div>

                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                    style={{
                      background: `linear-gradient(90deg, ${service.color}, transparent)`,
                    }}
                  />
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
