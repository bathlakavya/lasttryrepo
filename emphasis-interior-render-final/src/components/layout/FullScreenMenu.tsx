"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { STUDIO } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Home", num: "01" },
  { href: "/projects", label: "Projects", num: "02" },
  { href: "/services", label: "Services", num: "03" },
  { href: "/about", label: "About", num: "04" },
  { href: "/process", label: "Process", num: "05" },
  { href: "/consultation", label: "Consultation", num: "06" },
  { href: "/contact", label: "Contact", num: "07" },
];

export function FullScreenMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="fs-menu"
          initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[110] bg-charcoal-deep text-ivory flex flex-col justify-between p-6 sm:p-12 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Full navigation menu"
        >
          <div className="flex items-center justify-between border-b border-line pb-5">
            <Link
              href="/"
              onClick={onClose}
              className="font-serif text-xl tracking-[0.22em] text-ivory"
            >
              {STUDIO.name}
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-ivory-muted hover:text-gold transition-colors"
            >
              <span>Close</span>
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-10 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 max-w-5xl">
            {NAV_LINKS.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-5 border-b border-line py-3 hover:border-gold transition-colors"
                >
                  <span className="text-[11px] font-sans tracking-[0.22em] text-gold">
                    {item.num}
                  </span>
                  <span className="font-serif text-3xl sm:text-5xl font-light text-ivory group-hover:text-gold-light group-hover:translate-x-2 transition-all duration-300">
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-line pt-6 text-xs text-ivory-dim">
            <div>
              <p className="uppercase tracking-[0.22em] text-gold mb-1">Studio</p>
              <p>{STUDIO.address}</p>
            </div>
            <div className="flex flex-wrap gap-6">
              <Link href="/privacy" onClick={onClose} className="hover:text-ivory transition-colors">
                Privacy Policy
              </Link>
              <Link href="/admin" onClick={onClose} className="hover:text-ivory transition-colors">
                Owner Admin
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
