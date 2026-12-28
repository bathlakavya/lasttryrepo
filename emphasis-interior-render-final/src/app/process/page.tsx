import type { Metadata } from "next";
import { PROCESS_STAGES } from "@/lib/constants";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How Emphasis Interior guides residential and commercial interior projects in Patna from discovery to handover.",
};

export default function ProcessPage() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pb-16">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Methodology
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory max-w-3xl">
          A deliberate, transparent path from first conversation to finished space.
        </h1>

        <div className="mt-16 divide-y divide-line border-t border-b border-line">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.number}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 items-center"
            >
              <div className="lg:col-span-2">
                <p className="font-serif text-4xl text-gold">{stage.number}</p>
              </div>
              <div className="lg:col-span-5 space-y-2">
                <p className="text-[10px] uppercase tracking-[0.26em] text-ivory-dim">
                  {stage.subtitle}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory">
                  {stage.title}
                </h2>
                <p className="pt-2 text-sm text-ivory-muted leading-relaxed">
                  {stage.description}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-line bg-charcoal-soft">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaSection />
    </div>
  );
}
