"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, User } from "lucide-react";
import { FullScreenMenu } from "./FullScreenMenu";
import { STUDIO } from "@/lib/constants";
import { useAuth } from "@/components/lead/AuthProvider";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, openAuthModal, signOut } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 ${
          scrolled
            ? "bg-charcoal-deep/90 backdrop-blur-md border-b border-line py-3.5"
            : "bg-gradient-to-b from-charcoal-deep/80 to-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-gold/60 text-gold font-serif text-sm">
              E
            </span>
            <span className="font-serif text-base sm:text-lg tracking-[0.22em] text-ivory">
              {STUDIO.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-ivory-muted">
            {[
              { href: "/projects", label: "Projects" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/process", label: "Process" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-ivory transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            {user ? (
              <div className="hidden sm:flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                {user.is_admin && (
                  <Link href="/admin" className="text-gold hover:text-gold-light">
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={signOut}
                  className="text-ivory-dim hover:text-ivory transition-colors"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ivory-muted hover:text-gold transition-colors"
              >
                <User className="h-3.5 w-3.5" /> Sign In
              </button>
            )}

            <div className="hidden md:block">
              <MagneticButton href="/consultation" variant="outline" className="px-5 py-2.5">
                Book Consultation
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex items-center gap-2 border border-line px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-ivory hover:border-gold transition-colors"
            >
              <span className="hidden sm:inline">Menu</span>
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <FullScreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
