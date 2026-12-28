import type { Metadata } from "next";
import { STUDIO } from "@/lib/constants";
import { CtaSection } from "@/components/home/CtaSection";
import { RevealLine } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Founded by Rahul Kumar Sinha, Emphasis Interior is an architecture-led interior design studio in Patna, Bihar.",
};

export default function AboutPage() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pb-20">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          About Emphasis Interior • Patna, Bihar
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory max-w-4xl leading-[1.1]">
          Founded by {STUDIO.owner} to bring quiet architectural clarity to homes and workspaces in Patna.
        </h1>

        <RevealLine className="my-14" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6 text-base text-ivory-muted leading-relaxed">
            <p>
              Under the direction of <strong className="font-medium text-ivory">{STUDIO.owner}</strong>{" "}
              ({STUDIO.ownerRole}), Emphasis Interior crafts residential interiors, bespoke modular
              kitchens, restful bedroom suites, and composed commercial studios across Patna and Bihar.
            </p>
            <p>
              Our studio philosophy begins with restraint: letting natural daylight, honest stone,
              warm timber veneers, and disciplined storage do the quiet work—so rooms feel serene
              the day you move in and even better years later.
            </p>
            <p>
              Every commission moves through four transparent chapters: listening to how you live,
              shaping spatial proportions, curating tactile materials that suit Bihar&apos;s climate,
              and supervising execution down to the final shadow gap.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-line bg-charcoal-soft overflow-hidden">
              <img
                src="/images/studio-atelier.jpg"
                alt="Emphasis Interior studio led by Rahul Kumar Sinha"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6 border-t border-line">
                <p className="font-serif text-2xl text-ivory">{STUDIO.owner}</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold mt-1">
                  {STUDIO.ownerRole} • {STUDIO.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaSection />
    </div>
  );
}
