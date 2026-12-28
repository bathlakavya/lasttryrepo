"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop custom cursor: small dot + trailing ring.
 * Grows on interactive links/buttons and displays "VIEW PROJECT" over elements
 * carrying data-cursor="project". Disabled automatically on touch devices & reduced motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "project">("default");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const wide = window.innerWidth >= 1024;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || !wide || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="project"]')) {
        setMode("project");
      } else if (target?.closest("a, button, input, select, textarea, [role='button']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(rafId);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[150]" aria-hidden="true">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-gold transition-opacity duration-200 ${
          mode === "project" ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border border-gold/70 transition-[width,height,background-color] duration-300 ease-editorial ${
          mode === "project"
            ? "h-24 w-24 bg-charcoal-deep/85 backdrop-blur-sm border-gold"
            : mode === "link"
            ? "h-12 w-12 bg-gold/10"
            : "h-8 w-8 bg-transparent"
        }`}
      >
        {mode === "project" && (
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-ivory text-center leading-tight px-1">
            VIEW
            <br />
            PROJECT
          </span>
        )}
      </div>
    </div>
  );
}
