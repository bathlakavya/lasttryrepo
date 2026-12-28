import { MagneticButton } from "@/components/motion/MagneticButton";
import { RevealLine } from "@/components/motion/ScrollReveal";

export function CtaSection() {
  return (
    <section className="bg-charcoal py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 text-center">
        <RevealLine className="mb-16" />
        <p className="text-[10px] uppercase tracking-[0.34em] text-gold mb-5">
          Begin Your Project
        </p>
        <h2 className="font-serif text-4xl sm:text-6xl font-light text-ivory max-w-3xl mx-auto leading-[1.1]">
          Let us compose a space that endures quietly.
        </h2>
        <p className="mt-6 max-w-xl mx-auto text-sm text-ivory-muted leading-relaxed">
          Book a private consultation with Emphasis Interior in Patna to discuss your home,
          modular kitchen, bedroom suite, or commercial studio.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="/consultation" variant="primary">
            Book a Consultation
          </MagneticButton>
          <MagneticButton href="/contact" variant="outline">
            Contact Studio
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
