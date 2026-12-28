"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STAGES } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

/**
 * The ONE pinned storytelling section on the site (desktop only).
 * Mobile and reduced-motion users get a clean vertical editorial sequence.
 */
export function ProcessStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(
            PROCESS_STAGES.length - 1,
            Math.floor(self.progress * PROCESS_STAGES.length)
          );
          setActive(next);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = PROCESS_STAGES[active];
  const progressPct = ((active + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal-deep py-20 lg:py-0 lg:min-h-screen flex items-center border-t border-line"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10">
        {/* Desktop pinned storytelling layout */}
        <div className="hidden lg:grid grid-cols-12 gap-14 items-center">
          <div className="col-span-5 space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
                Our Story &amp; Process
              </p>
              <h2 className="font-serif text-5xl font-light text-ivory leading-[1.1]">
                How a Space Takes Shape
              </h2>
              <div className="mt-5 h-px w-full bg-line overflow-hidden">
                <motion.div
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gold"
                />
              </div>
            </div>

            <div className="space-y-4">
              {PROCESS_STAGES.map((stage, i) => (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-full text-left border-l pl-5 py-2.5 transition-all duration-300 ${
                    i === active
                      ? "border-gold text-ivory translate-x-1"
                      : "border-line text-ivory-dim hover:text-ivory-muted"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
                    Stage {stage.number}
                  </p>
                  <p className="font-serif text-2xl font-light mt-0.5">{stage.title}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-charcoal-soft">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.number}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1.0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/20 to-transparent" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number + "-copy"}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 right-0 p-8"
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold mb-2">
                    Stage {current.number} • {current.subtitle}
                  </p>
                  <p className="max-w-xl text-sm text-ivory-muted leading-relaxed">
                    {current.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile clean vertical stack */}
        <div className="lg:hidden space-y-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
              Our Story &amp; Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory">
              How a Space Takes Shape
            </h2>
          </div>
          <div className="space-y-8">
            {PROCESS_STAGES.map((stage) => (
              <div key={stage.number} className="border-t border-line pt-6 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
                  Stage {stage.number} • {stage.subtitle}
                </p>
                <h3 className="font-serif text-2xl font-light text-ivory">{stage.title}</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
