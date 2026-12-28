"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal gallery powered by GSAP ScrollTrigger on desktop.
 * Falls back to natural horizontal scroll on mobile / reduced motion.
 */
export function FeaturedGallery({ projects }: { projects: Project[] }) {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const distance = Math.max(0, track.scrollWidth - wrapper.clientWidth + 80);
      if (distance <= 0) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.75,
          start: "top top",
          end: () => `+=${distance}`,
          invalidateOnRefresh: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <section
      ref={wrapperRef}
      className="relative bg-charcoal py-20 lg:py-28 lg:min-h-[92vh] overflow-hidden flex flex-col justify-center"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
            Selected Works
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
            Featured Portfolio
          </h2>
        </div>
        <Link
          href="/projects"
          className="text-[11px] uppercase tracking-[0.22em] text-ivory-muted hover:text-gold transition-colors"
        >
          View All Projects →
        </Link>
      </div>

      <div
        ref={trackRef}
        className="flex gap-6 sm:gap-10 px-5 sm:px-10 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 will-change-transform"
      >
        {projects.map((project, idx) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            data-cursor="project"
            className="group relative shrink-0 w-[84vw] sm:w-[60vw] lg:w-[44vw] max-w-[680px] snap-start"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-charcoal-soft">
              <img
                src={project.cover_image_url || "/images/living-hero.jpg"}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/70 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 border border-line bg-charcoal-deep/70 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
                0{idx + 1} • {project.category}
              </span>
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory group-hover:text-gold-light transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory-dim">
                  {project.location}
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold shrink-0">
                View →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
