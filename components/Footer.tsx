"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FacebookIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);
const InstagramIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);
const LinkedinIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const YoutubeIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const socials = [
  { label: "Facebook", href: "#", icon: FacebookIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "LinkedIn", href: "#", icon: LinkedinIcon },
  { label: "YouTube", href: "https://www.youtube.com/@everlastit", icon: YoutubeIcon },
];

const navItems = ["Home", "Services", "Portfolio", "Technologies", "About Us"];
const serviceItems = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Cloud Solutions",
  "DevOps",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-500/[0.06] blur-[120px]" />

      <div className="container-x pb-16 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.1] p-10 md:p-20"
          style={{
            background:
              "radial-gradient(circle at 0% 0%, rgba(34,211,238,0.12), transparent 50%), radial-gradient(circle at 100% 100%, rgba(168,85,247,0.10), transparent 50%), linear-gradient(135deg, rgba(15,15,18,0.9), rgba(10,10,12,0.95))",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />

          <div className="relative text-center">
            <h2 className="text-balance text-4xl font-black tracking-tighter text-gradient md:text-6xl lg:text-7xl">
              Have a project
              <br />
              in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-white/55">
              Let&apos;s turn your vision into a powerful, cinematic digital
              product.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild variant="gradient" size="xl">
                <a href="mailto:hello@everlastit.com">
                  Make an inquiry
                  <ArrowUpRight className="size-5" />
                </a>
              </Button>
              <Button asChild variant="glass" size="xl">
                <p>
                  <Phone className="size-4" />
                 +420 606 089 843
                </p>
              </Button>
            </div>

            <div className="mt-12 flex justify-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/55 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-300"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="mt-20 grid gap-12 md:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-2xl font-black tracking-tighter"
            >
              <span className="text-white">Everlast</span>
              <span className="text-gradient-cyan">IT</span>
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            </Link>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400/60">
              Digital craftsmanship
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              Empowering businesses through cutting-edge technology and
              innovative software solutions, end to end.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navItems.map((l) => (
                <li key={l}>
                  <Link
                    href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-white/55 transition-colors hover:text-cyan-300"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceItems.map((s) => (
                <li key={s} className="text-sm text-white/55">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-white/55">
                <Phone className="size-4 flex-shrink-0 text-cyan-400" />
                +420 606 089 843
              </li>
              <li className="flex items-center gap-3 text-white/55">
                <Mail className="size-4 flex-shrink-0 text-cyan-400" />
                info@everlastit.com
              </li>
              <li className="flex items-start gap-3 text-white/55">
                <MapPin className="mt-0.5 size-4 flex-shrink-0 text-cyan-400" />
                <span>
                  Karolinská 654/2, 
                  <br />
                  186 00 Praha 8-Karlin
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
            © {new Date().getFullYear()} Everlast IT. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
            <span className="cursor-pointer transition-colors hover:text-white/70">
              GDPR Compliance
            </span>
            <span className="cursor-pointer transition-colors hover:text-white/70">
              Non-Business Agreement
            </span>
            <Link
              href="/Privacy-Policy.pdf"
              target="_blank"
              className="cursor-pointer transition-colors hover:text-white/70"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
