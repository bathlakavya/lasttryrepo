"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_WORDS = ["SPACES", "THAT", "INSPIRE.", "DESIGNS", "THAT", "LAST."];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // GSAP ScrollTrigger handles slow zoom + depth parallax
  useEffect(() => {
    const el = sectionRef.current;
    const bg = bgRef.current;
    if (!el || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-charcoal-deep flex items-end"
    >
      {/* Background image layer (GSAP parallax) */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <motion.div
          initial={{ clipPath: "inset(6% 6% 6% 6%)", opacity: 0.5 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <img
            src="/images/living-hero.jpg"
            alt="Luxury dark charcoal and warm ivory living room interior by Emphasis Interior"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Subtle warm ambient light sweep */}
        <motion.div
          animate={{ opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(200,169,110,0.22),transparent_50%)] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/45 to-charcoal-deep/55" />
      </div>

      {/* Foreground typography (Framer Motion word-by-word reveal) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 pb-16 sm:pb-24 pt-36">
        <div className="flex items-center justify-between gap-4 mb-5">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] uppercase tracking-[0.32em] text-gold"
          >
            Interior Architecture &amp; Bespoke Living • Patna, Bihar
          </motion.p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("emphasis:replay-intro"))}
            className="hidden sm:inline-block text-[10px] uppercase tracking-[0.24em] text-ivory-dim hover:text-gold transition-colors"
          >
            Replay Intro
          </button>
        </div>

        <h1 className="font-serif font-light text-ivory text-[clamp(2.4rem,6.4vw,5.8rem)] leading-[1.03] tracking-[0.02em] max-w-5xl">
          {HEADLINE_WORDS.map((word, idx) => (
            <span key={word + idx} className="inline-block overflow-hidden mr-[0.26em] align-top">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.78,
                  delay: 0.32 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-sm sm:text-base text-ivory-muted leading-relaxed"
        >
          We compose serene residences, sculptural modular kitchens, and purposeful workspaces
          across Patna—guided by natural light, tactile stone, and quiet proportion.
        </motion.p>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-line pt-7">
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href="/consultation" variant="primary">
              Book a Consultation
            </MagneticButton>
            <MagneticButton href="/projects" variant="outline">
              Explore Projects
            </MagneticButton>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-ivory-muted"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-gold" />
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
