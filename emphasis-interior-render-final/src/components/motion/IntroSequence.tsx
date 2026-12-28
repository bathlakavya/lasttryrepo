"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "emphasis_intro_seen_v1";

/**
 * Opening sequence (Framer Motion only):
 * Charcoal screen -> logo line-draw -> thin gold line -> luxury interior reveal
 * -> staggered brand text -> smooth entry to Home. Under 2.5s, skippable, once per session
 * (and replayable on demand via `window.dispatchEvent(new Event("emphasis:replay-intro"))`).
 */
export function IntroSequence() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let timer: number | undefined;
    const play = () => {
      setVisible(true);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setVisible(false), 2400);
    };

    const onReplay = () => play();
    window.addEventListener("emphasis:replay-intro", onReplay);

    try {
      if (sessionStorage.getItem(SESSION_KEY) !== "1") {
        sessionStorage.setItem(SESSION_KEY, "1");
        play();
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      window.removeEventListener("emphasis:replay-intro", onReplay);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const skip = () => setVisible(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-charcoal-deep overflow-hidden"
          role="dialog"
          aria-label="Emphasis Interior studio introduction"
        >
          {/* Luxury interior reveal */}
          <motion.img
            src="/images/living-hero.jpg"
            alt=""
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.38, scale: 1.0 }}
            transition={{ duration: 1.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep/80 via-charcoal-deep/40 to-charcoal-deep/90 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Architectural monogram line-draw (TS-safe strokeDashoffset) */}
            <svg
              width="76"
              height="76"
              viewBox="0 0 72 72"
              fill="none"
              aria-hidden="true"
              className="mb-6"
            >
              <motion.rect
                x="10"
                y="10"
                width="52"
                height="52"
                stroke="#C8A96E"
                strokeWidth="1"
                strokeDasharray="210"
                initial={{ strokeDashoffset: 210, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M24 24H48M24 36H42M24 48H48M24 24V48"
                stroke="#F4EFE6"
                strokeWidth="1.2"
                strokeDasharray="120"
                initial={{ strokeDashoffset: 120 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            {/* Thin gold divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-52 origin-center bg-gold mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl sm:text-5xl tracking-[0.22em] text-ivory font-light"
            >
              EMPHASIS INTERIOR
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-[11px] uppercase tracking-[0.35em] text-gold-light"
            >
              Patna • Bihar
            </motion.p>
          </div>

          <button
            type="button"
            onClick={skip}
            className="absolute bottom-8 right-8 z-20 border border-line px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-ivory-muted hover:border-gold hover:text-ivory transition-colors"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
