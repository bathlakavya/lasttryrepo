import Link from "next/link";
import { STUDIO } from "@/lib/constants";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line bg-charcoal-deep text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-line">
          <div className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">
              Interior Design Studio • Patna, Bihar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[0.06em]">
              {STUDIO.name}
            </h2>
            <p className="mt-4 max-w-sm text-sm text-ivory-dim leading-relaxed">
              Founded by <span className="text-ivory-muted">{STUDIO.owner}</span>. Spaces shaped
              with architectural restraint, tactile materials, and calm longevity across Patna.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs uppercase tracking-[0.2em]">
            <p className="text-gold mb-4">Navigation</p>
            {[
              { href: "/projects", label: "Projects" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/process", label: "Process" },
              { href: "/consultation", label: "Book Consultation" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block text-ivory-muted hover:text-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-ivory-muted">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Studio Contact</p>
            <p>{STUDIO.address}</p>
            <p>
              <a href={buildTelUrl(STUDIO.phone)} className="hover:text-gold transition-colors">
                Phone: {STUDIO.phone}
              </a>
            </p>
            <p>
              <a
                href={buildWhatsAppUrl(STUDIO.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                WhatsApp: {STUDIO.whatsapp}
              </a>
            </p>
            <p>
              <a href={`mailto:${STUDIO.email}`} className="hover:text-gold transition-colors">
                Email: {STUDIO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-ivory-dim">
          <p>© {new Date().getFullYear()} {STUDIO.name}. Patna, Bihar.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="hover:text-ivory transition-colors">
              Privacy Policy &amp; DPDP Rights
            </Link>
            <Link href="/admin" className="hover:text-ivory transition-colors">
              Owner Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
