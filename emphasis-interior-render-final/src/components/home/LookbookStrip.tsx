"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLine } from "@/components/motion/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const LOOKBOOK_FRAMES = [
  {
    image: "/images/living-hero.jpg",
    tag: "Living Volume • Boring Road",
    title: "Afternoon light across honed travertine & fluted walnut.",
    href: "/projects/placeholder-boring-road-residence",
  },
  {
    image: "/images/kitchen-detail.jpg",
    tag: "Culinary Craft • Kankarbagh",
    title: "A monolith quartz island with concealed everyday storage.",
    href: "/projects/placeholder-stone-and-brass-kitchen",
  },
  {
    image: "/images/bedroom-suite.jpg",
    tag: "Private Sanctuary • Bailey Road",
    title: "Warm ivory limewash paired with fluted oak & soft sconces.",
    href: "/projects/placeholder-ivory-sanctuary-suite",
  },
  {
    image: "/images/office-commercial.jpg",
    tag: "Executive Atelier • Fraser Road",
    title: "Acoustic charcoal timber slats and monolithic stone joinery.",
    href: "/projects/placeholder-charcoal-executive-studio",
  },
  {
    image: "/images/dining-arch.jpg",
    tag: "Dining & Gathering • Patliputra Colony",
    title: "Honed travertine, champagne brass, and warm afternoon light.",
    href: "/projects/placeholder-minimalist-gallery-lounge",
  },
  {
    image: "/images/studio-atelier.jpg",
    tag: "Material Atelier • Emphasis Interior",
    title: "Stone slabs, fluted timber veneers, and architectural plans.",
    href: "/about",
  },
];

/**
 * Editorial multi-photo Lookbook with opposing GSAP ScrollTrigger parallax columns.
 */
export function LookbookStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const left = leftColRef.current;
    const right = rightColRef.current;
    if (!el || !left || !right) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        left,
        { y: 24 },
        {
          y: -36,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        }
      );
      gsap.fromTo(
        right,
        { y: -24 },
        {
          y: 36,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const leftItems = [LOOKBOOK_FRAMES[0], LOOKBOOK_FRAMES[2], LOOKBOOK_FRAMES[4]];
  const rightItems = [LOOKBOOK_FRAMES[1], LOOKBOOK_FRAMES[3], LOOKBOOK_FRAMES[5]];

  return (
    <section ref={sectionRef} className="bg-charcoal py-24 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <RevealLine className="mb-16" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
              Architectural Lookbook
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
              Moments in Light &amp; Stone
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-[11px] uppercase tracking-[0.22em] text-ivory-muted hover:text-gold transition-colors"
          >
            Open Full Archive →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div ref={leftColRef} className="space-y-12 will-change-transform">
            {leftItems.map((item) => (
              <Link
                key={item.tag}
                href={item.href}
                data-cursor="project"
                className="group block border border-line bg-charcoal-soft overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>
                <div className="p-6 border-t border-line">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{item.tag}</p>
                  <h3 className="mt-2 font-serif text-2xl font-light text-ivory group-hover:text-gold-light transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div ref={rightColRef} className="space-y-12 lg:pt-20 will-change-transform">
            {rightItems.map((item) => (
              <Link
                key={item.tag}
                href={item.href}
                data-cursor="project"
                className="group block border border-line bg-charcoal-soft overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>
                <div className="p-6 border-t border-line">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{item.tag}</p>
                  <h3 className="mt-2 font-serif text-2xl font-light text-ivory group-hover:text-gold-light transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
