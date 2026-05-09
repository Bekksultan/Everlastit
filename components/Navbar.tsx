"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Stack", href: "#technologies" },
  { label: "About", href: "#about-us" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="container-x">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl transition-all duration-500",
              scrolled
                ? "glass-strong px-5 py-2.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]"
                : "px-2 py-1"
            )}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="group relative flex items-center gap-1 text-xl font-black tracking-tighter"
            >
              <span className="text-white">Everlast</span>
              <span className="text-gradient-cyan transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]">
                IT
              </span>
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="group relative px-3 py-2 text-sm font-medium text-white/65 transition-colors hover:text-white"
                >
                  {l.label}
                  <span className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-violet-400 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <Button asChild variant="gradient" size="default">
                <Link href="#contact">
                  Contact
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>

            <button
              className="rounded-lg p-2 text-white md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-black/95 backdrop-blur-2xl md:hidden"
          >
            {navLinks.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-3xl font-black tracking-tighter text-white/80 hover:text-white"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 + 0.1 }}
              className="mt-4"
            >
              <Button
                asChild
                variant="gradient"
                size="xl"
                onClick={() => setOpen(false)}
              >
                <Link href="#contact" onClick={() => setOpen(false)}>
                  Contact us
                  <ArrowUpRight className="size-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
