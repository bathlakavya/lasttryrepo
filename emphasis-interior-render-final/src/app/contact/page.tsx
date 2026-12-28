import type { Metadata } from "next";
import { STUDIO } from "@/lib/constants";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/utils";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Studio",
  description:
    "Contact Emphasis Interior in Patna, Bihar for residential and commercial interior design enquiries.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 pb-24">
      <div className="mb-14">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Get in Touch
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory">
          Visit or write to our Patna studio.
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="border-t border-line pt-6">
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold mb-2">Address</p>
            <p className="text-base text-ivory">{STUDIO.address}</p>
          </div>
          <div className="border-t border-line pt-6">
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold mb-2">Phone &amp; WhatsApp</p>
            <p className="text-base text-ivory">
              <a href={buildTelUrl(STUDIO.phone)} className="hover:text-gold">{STUDIO.phone}</a>
            </p>
            <p className="mt-1 text-sm text-ivory-muted">
              <a
                href={buildWhatsAppUrl(STUDIO.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold underline"
              >
                Open WhatsApp Chat
              </a>
            </p>
          </div>
          <div className="border-t border-line pt-6">
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold mb-2">Email</p>
            <p className="text-base text-ivory">
              <a href={`mailto:${STUDIO.email}`} className="hover:text-gold">{STUDIO.email}</a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactClient />
        </div>
      </div>
    </section>
  );
}
