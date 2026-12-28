import type { Metadata } from "next";
import { STUDIO } from "@/lib/constants";
import { PrivacyActions } from "@/components/privacy/PrivacyActions";

export const metadata: Metadata = {
  title: "Privacy Policy & DPDP Compliance",
  description:
    "How Emphasis Interior collects, uses, and protects your personal information under India's Digital Personal Data Protection (DPDP) Act.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 sm:px-10 pt-32 pb-24 space-y-10">
      <div>
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Legal • India DPDP Act
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-ivory">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ivory-dim">
          Effective upon launch. Replace studio contact placeholders before publishing.
        </p>
      </div>

      <div className="space-y-8 text-sm text-ivory-muted leading-relaxed border-t border-line pt-8">
        <div>
          <h2 className="font-serif text-2xl text-ivory mb-2">1. Information We Collect</h2>
          <p>
            When you sign in with Google or submit an enquiry/consultation form, we may collect
            your name, email address, phone number, Patna locality, property type, indicative budget,
            projects viewed, UTM source, and explicit consent timestamp. We never collect, store,
            or display passwords.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-ivory mb-2">2. Purpose &amp; Consent</h2>
          <p>
            We use your information strictly to respond to your interior design enquiry, prepare
            project consultations, and improve studio communication. Consent checkboxes are always
            unticked by default and recorded with a timestamp.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-ivory mb-2">3. Security &amp; Access</h2>
          <p>
            Data is stored in Supabase PostgreSQL with Row-Level Security (RLS). Only approved
            Emphasis Interior admin emails verified on the server can view or export lead records.
            We do not sell your personal information to third parties.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-ivory mb-2">
            4. Your Rights (Withdrawal &amp; Deletion)
          </h2>
          <p>
            Under India&apos;s Digital Personal Data Protection (DPDP) Act, you may withdraw your
            consent or request deletion of your personal data at any time using the self-service
            controls below or by writing to {STUDIO.email}.
          </p>
        </div>
      </div>

      <PrivacyActions />
    </section>
  );
}
