import type { Metadata } from "next";
import { api } from "@/lib/api";
import { PLACEHOLDER_SERVICES } from "@/lib/constants";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential interiors, modular kitchens, bedroom suites, and commercial workspace design services in Patna, Bihar.",
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let services = PLACEHOLDER_SERVICES;
  try {
    const res = await api.getServices();
    if (res.configured && res.services.length > 0) services = res.services;
  } catch {
    // Fallback placeholders
  }

  return (
    <div className="pt-20">
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-16 pb-6">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Studio Scope
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory max-w-3xl">
          Tailored interior disciplines from concept through handover.
        </h1>
      </section>
      <ServicesShowcase services={services} />
      <CtaSection />
    </div>
  );
}
