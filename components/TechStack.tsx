"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

const row1 = [
  { name: "JavaScript", icon: "/fb-icons/Javascript.png" },
  { name: "TypeScript", icon: "/fb-icons/Typescript.png" },
  { name: "React", icon: "/fb-icons/FileTypeReactjs.png" },
  { name: "Vue.js", icon: "/fb-icons/Vuejs.png" },
  { name: "Angular", icon: "/fb-icons/Angular.png" },
  { name: "Next.js", icon: "/fb-icons/Nextjs.png" },
  { name: "Svelte", icon: "/fb-icons/Svelte.png" },
  { name: "HTML5", icon: "/fb-icons/Html5.png" },
  { name: "CSS3", icon: "/fb-icons/Css3.png" },
  { name: "Tailwind", icon: "/fb-icons/Tailwindcss.png" },
  { name: "Bootstrap", icon: "/fb-icons/Bootstrap.png" },
  { name: "Sass", icon: "/fb-icons/Sass.png" },
  { name: "Vite.js", icon: "/fb-icons/Vitejs.png" },
  { name: "Webpack", icon: "/fb-icons/Webpack.png" },
  { name: "jQuery", icon: "/fb-icons/Jquery.png" },
];

const row2 = [
  { name: "PHP", icon: "/fb-icons/Php.png" },
  { name: "Laravel", icon: "/fb-icons/Laravel.png" },
  { name: "Python", icon: "/fb-icons/Python.png" },
  { name: "Node.js", icon: "/fb-icons/Nodejs.png" },
  { name: "Ruby", icon: "/fb-icons/ruby.png" },
  { name: "Swift", icon: "/fb-icons/pngegg1.png" },
  { name: "PostgreSQL", icon: "/fb-icons/Postgresql.png" },
  { name: "SQLite", icon: "/fb-icons/pngegg11.png" },
  { name: "MySQL", icon: "/fb-icons/Mysql.png" },
  { name: "MongoDB", icon: "/fb-icons/Mongodb.png" },
  { name: "Firebase", icon: "/fb-icons/Firebase.png" },
  { name: "Supabase", icon: "/fb-icons/Supabase.png" },
  { name: "Docker", icon: "/fb-icons/DockerWordmark.png" },
  { name: "Git", icon: "/fb-icons/Git.png" },
  { name: "Figma", icon: "/fb-icons/Figma.png" },
  { name: "Illustrator", icon: "/fb-icons/illustrator.png" },
  { name: "WordPress", icon: "/fb-icons/Wordpress.png" },
  { name: "Shopify", icon: "/fb-icons/Shopify.png" },
  { name: "Expo", icon: "/fb-icons/expo.png" },
];

const row3 = [
  { name: "iOS", icon: "/fb-icons/iOS1.png" },
  { name: "Flutter", icon: "/fb-icons/Flutter.png" },
  { name: "GO", icon: "/fb-icons/Golang.png" },
  { name: "Unity", icon: "/fb-icons/Unity.png" },
  { name: "Godot", icon: "/fb-icons/GodotWordmark.png" },
  { name: "Blender", icon: "/fb-icons/Blender.png" },
  { name: "Unreal Engine", icon: "/fb-icons/unreal-engine.png" },
  { name: "Woocommerce", icon: "/fb-icons/Woocommerce.png" },
  { name: "UIkit", icon: "/fb-icons/Uikit.png" },
  { name: "n8n", icon: "/ai-icons/n8n.png" },
  { name: "Make", icon: "/ai-icons/make.png" },
  { name: "Zapier", icon: "/ai-icons/Zapier.png" },
  { name: "Notion", icon: "/ai-icons/Notion.png" },
  { name: "Airtable", icon: "/ai-icons/Airtable.png" },
  { name: "Cursor AI", icon: "/ai-icons/CursorAI.png" },
  { name: "Power Automate", icon: "/ai-icons/power-automate.png" },
  { name: "Canva", icon: "/ai-icons/1691829400logo-canva-png.png" },
];

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof row1;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div
        className={`flex w-max gap-4 ${
          reverse ? "animate-marquee-right" : "animate-marquee-left"
        }`}
      >
        {doubled.map((tech, i) => (
          <div
            key={i}
            className="group flex flex-shrink-0 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05] hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.4)]"
            style={{ minWidth: "150px" }}
          >
            <img
              src={tech.icon}
              alt={tech.name}
              className="h-8 w-8 object-contain opacity-75 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
            />
            <span className="whitespace-nowrap text-sm font-semibold text-white/65 transition-colors group-hover:text-white">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      id="technologies"
      className="relative overflow-hidden py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.08] blur-[140px]" />

      <div className="container-x relative mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <Badge variant="default">Stack</Badge>
          <h2 className="mt-6 text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl">
            A full-stack arsenal
          </h2>
          <p className="mt-5 max-w-xl text-white/55">
            Every layer of the modern product stack, battle-tested in
            production. We pick the tool that fits — never the trend.
          </p>
        </motion.div>
      </div>

      <div className="relative space-y-4">
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
        <MarqueeRow items={row3} />

        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 md:w-48"
          style={{
            background:
              "linear-gradient(90deg, hsl(240 10% 3%) 0%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 md:w-48"
          style={{
            background:
              "linear-gradient(270deg, hsl(240 10% 3%) 0%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}
