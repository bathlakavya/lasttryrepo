import type { Metadata } from "next";
import { ConsultationWizard } from "@/components/lead/ConsultationWizard";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule an interior design consultation with Emphasis Interior in Patna, Bihar.",
};

export default function ConsultationPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 pb-24">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Private Consultation
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory">
          Begin the conversation.
        </h1>
        <p className="mt-4 text-sm text-ivory-muted leading-relaxed">
          Share your space type, Patna locality, indicative budget, and preferred date. You will
          receive a unique reference number upon confirmation.
        </p>
      </div>
      <ConsultationWizard />
    </section>
  );
}
