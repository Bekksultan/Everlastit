"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  AnimatePresence,
} from "motion/react";
import { ArrowUpRight, Globe, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  category: string;
  filter: "Web Apps" | "E-commerce" | "Marketing" | "Service Apps";
  desc: string;
  image: string;
  imagePosition?: string;
  accent: string;
  href?: string;
  span: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "We Lend",
    category: "Fintech · Lending",
    filter: "Web Apps",
    desc: "A nationwide private real-estate lending platform with conversion-tuned funnels, broker portal and HubSpot-integrated lead routing.",
    image: "/projects/welendllc.png",
    imagePosition: "object-top",
    accent: "#f59e0b",
    href: "https://www.welendllc.com/",
    span: "md:col-span-7 md:row-span-2",
    featured: true,
  },
  {
    title: "Yurtah",
    category: "Real Estate · Marketplace",
    filter: "Web Apps",
    desc: "NYC-based real-estate marketplace with 25K listings, video tours, and rich search.",
    image: "/projects/web-1024x445-1.jpg",
    accent: "#8b5cf6",
    href: "https://www.yurtah.com/",
    span: "md:col-span-5",
  },
  {
    title: "Kyrgyz Guides",
    category: "Travel · Booking",
    filter: "Marketing",
    desc: "Marketplace pairing tourists with certified local guides across Central Asia.",
    image: "/projects/kyrgyzguides.145b060e-1024x746-1.png",
    accent: "#22d3ee",
    href: "https://kyrgyzguides.com/",
    span: "md:col-span-5",
  },
  {
    title: "Prague Guitar Academy",
    category: "Education · Music",
    filter: "Marketing",
    desc: "Brand-led marketing site with online lesson booking and student onboarding.",
    image: "/projects/index2.jpeg",
    accent: "#f43f5e",
    href: "https://apps.apple.com/us/app/yurtah-real-estate-in-nyc/id1472021286",
    span: "md:col-span-4",
  },
  {
    title: "Top Change",
    category: "Fintech · Service",
    filter: "Service Apps",
    desc: "Multi-location currency exchange with real-time rates and order-ahead reservations.",
    image: "/projects/index4.jpeg",
    accent: "#fbbf24",
    href: "https://topchange.cz/",
    span: "md:col-span-4",
  },
  {
    title: "Tobi Dental",
    category: "Healthcare · Booking",
    filter: "Marketing",
    desc: "Modern dental clinic site with appointment reservations and bilingual content.",
    image: "/projects/index3.jpeg",
    accent: "#ec4899",
    href: "https://www.tobidental.cz/",
    span: "md:col-span-4",
  },
  {
    title: "Drinkitos",
    category: "Beverage · E-commerce",
    filter: "E-commerce",
    desc: "B2B onboarding portal for retailers stocking the Drinkitos beverage line.",
    image: "/projects/drinkitos.png",
    accent: "#facc15",
    href: "https://drinkitos.com/",
    span: "md:col-span-4",
  },
  {
    title: "Vinyl Xpress",
    category: "Industrial · E-commerce",
    filter: "E-commerce",
    desc: "Vinyl record pressing factory site with custom price quote engine.",
    image: "/projects/index.jpeg",
    accent: "#fb923c",
    href: "http://ww1.vinyl-xpress.com/",
    span: "md:col-span-4",
  },
  {
    title: "EK bez čakania",
    category: "Service App · Automotive",
    filter: "Service Apps",
    desc: "Queue-busting reservation app for vehicle inspection stations across Slovakia.",
    image: "/projects/carwash.png",
    accent: "#10b981",
    href: "https://stk-kalinovo.sk/",
    span: "md:col-span-4",
  },
];

const filters = [
  "All",
  "Web Apps",
  "E-commerce",
  "Marketing",
  "Service Apps",
] as const;

type Filter = (typeof filters)[number];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 28 });
  const sy = useSpring(my, { stiffness: 220, damping: 28 });
  const spotlightX = useTransform(sx, (v) => `${v}%`);
  const spotlightY = useTransform(sy, (v) => `${v}%`);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotlightX} ${spotlightY}, ${project.accent}33, transparent 65%)`;

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  }

  return (
    <motion.a
      ref={ref}
      href={project.href ?? "#"}
      onMouseMove={handleMove}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.4),
        ease: [0.21, 1, 0.21, 1],
        layout: { duration: 0.45 },
      }}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950 transition-colors duration-500 hover:border-white/20 md:h-auto ${
        project.featured ? "h-[440px] sm:h-[480px]" : "h-[300px] sm:h-[340px]"
      } ${project.span}`}
    >
      <Image
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        fill
        sizes={
          project.featured
            ? "(max-width: 768px) 100vw, 60vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        className={`pointer-events-none object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07] ${project.imagePosition ?? "object-center"}`}
        priority={project.featured}
      />

      <div
        className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-60 transition-opacity duration-500 group-hover:opacity-30"
        style={{
          background: `linear-gradient(135deg, ${project.accent}, transparent 65%)`,
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10 transition-all duration-500 group-hover:from-black group-hover:via-black/65 group-hover:to-black/20" />

      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5 md:inset-x-7 md:top-6">
        <span
          className="inline-flex max-w-[70%] items-center rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] backdrop-blur-md sm:px-3 sm:text-[10px] sm:tracking-[0.25em]"
          style={{
            color: project.accent,
            borderColor: `${project.accent}40`,
            background: `${project.accent}15`,
          }}
        >
          <span className="truncate">{project.category}</span>
        </span>

        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-black transition-all duration-500 group-hover:rotate-45 md:h-11 md:w-11 md:opacity-0 md:group-hover:opacity-100"
          style={{ background: project.accent }}
        >
          <ArrowUpRight className="size-4 md:size-5" strokeWidth={2.5} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 md:p-7">
        <h3
          className={`font-black tracking-tight text-white drop-shadow-lg ${
            project.featured
              ? "text-2xl sm:text-3xl md:text-5xl"
              : "text-lg sm:text-xl md:text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-2 line-clamp-3 text-xs leading-relaxed text-white/70 transition-all duration-500 sm:text-sm md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 ${
            project.featured ? "md:text-base" : ""
          }`}
        >
          {project.desc}
        </p>
      </div>

      <span className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 select-none text-xs font-bold uppercase tracking-[0.3em] text-white/25 transition-opacity duration-500 group-hover:opacity-0 md:block md:right-7">
        0{index + 1}
      </span>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
        style={{
          background: `linear-gradient(90deg, ${project.accent}, transparent)`,
        }}
      />

      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow: `0 0 60px ${project.accent}25, inset 0 0 0 1px ${project.accent}55`,
        }}
      />

      <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 opacity-0">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
          style={{ background: project.accent }}
        />
      </span>
    </motion.a>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.filter === active);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-zinc-950/40 py-32 noise"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-violet-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <Badge variant="default" className="gap-2">
              <Sparkles className="size-3" />
              Selected work · {projects.length} case studies
            </Badge>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl">
              Portfolio
              <br />
              <span className="shimmer-text">Real outcomes.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/55 md:text-right">
            A curated slice of the products we&apos;ve crafted with founders,
            agencies and operators across Europe and the US.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex flex-wrap gap-2"
        >
          {filters.map((f) => {
            const isActive = active === f;
            const count =
              f === "All"
                ? projects.length
                : projects.filter((p) => p.filter === f).length;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`group relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                    : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white"
                }`}
              >
                {f}
                <span
                  className={`rounded-full px-1.5 text-[9px] tabular-nums tracking-normal transition-colors ${
                    isActive
                      ? "bg-cyan-400/20 text-cyan-200"
                      : "bg-white/5 text-white/40"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-4 md:auto-rows-[280px] md:grid-cols-12 md:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-xl md:flex-row md:p-10"
        >
          <div className="flex items-start gap-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 md:inline-flex">
              <Globe className="size-7" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight text-white">
                Have a project of your own?
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
                We&apos;ve shipped 100+ products across fintech, real estate,
                healthcare and travel. Yours could be next.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="#services">
                View all projects
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="gradient" size="lg" className="gap-2">
              <Link href="#contact">
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
