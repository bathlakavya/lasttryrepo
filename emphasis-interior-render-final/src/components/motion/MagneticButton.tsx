"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  ariaLabel?: string;
}

/**
 * Magnetic CTA button with sliding label transition (Framer Motion only).
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current || window.innerWidth < 1024) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  };

  const baseStyles = cn(
    "group relative inline-flex items-center justify-center overflow-hidden px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300",
    variant === "primary" &&
      "bg-gold text-charcoal-deep hover:bg-gold-light border border-gold",
    variant === "outline" &&
      "border border-ivory/30 text-ivory hover:border-gold hover:text-gold-light bg-transparent",
    variant === "ghost" && "text-ivory-muted hover:text-gold px-2 py-2",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const inner = (
    <span className="relative block overflow-hidden">
      <motion.span
        animate={{ y: hovered ? "-115%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-2"
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ y: "115%" }}
        animate={{ y: hovered ? "0%" : "115%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex items-center justify-center gap-2"
      >
        {children}
      </motion.span>
    </span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={baseStyles} aria-label={ariaLabel}>
          {inner}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseStyles}
          aria-label={ariaLabel}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
