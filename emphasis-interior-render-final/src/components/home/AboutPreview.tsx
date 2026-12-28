"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { STUDIO } from "@/lib/constants";
import { ClipReveal, RevealLine } from "@/components/motion/ScrollReveal";
import { ArchitecturalWireframe } from "@/components/motion/ArchitecturalWireframe";

gsap.registerPlugin(ScrollTrigger);

export function AboutPreview() {
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = storyRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-story-line]"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        }
      );
    }, storyRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-charcoal py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <RevealLine className="mb-16" />

        <div ref={storyRef} className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-7">
            <p
              data-story-line
              className="text-[10px] uppercase tracking-[0.32em] text-gold mb-5"
            >
              Chapter 01 • The Founder&apos;s Story
            </p>
            <ClipReveal>
              <h2 className="font-serif text-3xl sm:text-5xl font-light leading-[1.14] text-ivory">
                Quiet architecture, warm materiality, and deliberate proportion—led by{" "}
                <span className="text-gold-light">{STUDIO.owner}</span> in Patna.
              </h2>
            </ClipReveal>
            <p
              data-story-line
              className="mt-7 max-w-2xl text-sm sm:text-base text-ivory-muted leading-relaxed"
            >
              Founded by <strong className="font-medium text-ivory">{STUDIO.owner}</strong>,{" "}
              {STUDIO.name} approaches residential and commercial spaces in Patna with editorial
              clarity. Every plan begins by studying how daylight moves across a room, how
              families gather, and how honest stone and timber age over decades.
            </p>
            <p
              data-story-line
              className="mt-4 max-w-2xl text-sm text-ivory-dim leading-relaxed"
            >
              Rather than following fleeting trends, we craft calm, clutter-free interiors
              defined by crisp joinery shadow gaps, acoustic comfort, and warm indirect light.
            </p>

            <div data-story-line className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold hover:text-gold-light transition-colors"
              >
                <span>Read {STUDIO.owner}&apos;s Philosophy</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <span className="text-[10px] uppercase tracking-[0.24em] text-ivory-dim border-l border-line pl-6">
                {STUDIO.ownerRole}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-6">
            <div className="w-full border border-line bg-charcoal-soft/60 overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/studio-atelier.jpg"
                  alt="Emphasis Interior studio by Rahul Kumar Sinha in Patna"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 border-t border-line">
                <div>
                  <p className="font-serif text-xl text-ivory">{STUDIO.owner}</p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold mt-1">
                    {STUDIO.ownerRole}
                  </p>
                </div>
                <ArchitecturalWireframe className="h-20 w-24 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
