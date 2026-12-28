"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/types";
import { RevealLine } from "@/components/motion/ScrollReveal";

/**
 * Services section: hover (or tap on mobile) switches the background visual,
 * zooms it gently, reveals the description, and animates the service number.
 */
export function ServicesShowcase({ services }: { services: ServiceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] || services[0];

  if (!active) return null;

  return (
    <section className="relative bg-charcoal-deep py-24 sm:py-36 overflow-hidden">
      {/* Dynamic background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.slug}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 0.28, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={active.image_url || "/images/living-hero.jpg"}
            alt={active.title}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep via-charcoal-deep/75 to-charcoal-deep pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
              Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
              Disciplines &amp; Services
            </h2>
          </div>
          <Link
            href="/services"
            className="text-[11px] uppercase tracking-[0.22em] text-ivory-muted hover:text-gold transition-colors"
          >
            View All Services →
          </Link>
        </div>

        <RevealLine className="mb-2" />

        <div className="divide-y divide-line border-b border-line">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className="group py-7 sm:py-9 cursor-pointer transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <motion.span
                      animate={{
                        color: isActive ? "#C8A96E" : "#8E877C",
                        x: isActive ? 6 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="font-serif text-lg sm:text-xl tracking-[0.15em]"
                    >
                      {service.display_number}
                    </motion.span>
                    <h3
                      className={`font-serif text-2xl sm:text-4xl font-light transition-colors duration-300 ${
                        isActive ? "text-ivory" : "text-ivory-muted group-hover:text-ivory"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isActive ? "text-gold rotate-45" : "text-ivory-dim"
                    }`}
                  />
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 md:pl-20 max-w-2xl space-y-4">
                        <p className="text-sm text-ivory-muted leading-relaxed">
                          {service.short_description}
                        </p>
                        {service.deliverables?.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {service.deliverables.slice(0, 4).map((d) => (
                              <span
                                key={d}
                                className="border border-line-gold/60 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold-light"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
