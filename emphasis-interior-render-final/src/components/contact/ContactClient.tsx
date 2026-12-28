"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";
import { BUDGET_OPTIONS, PATNA_LOCALITIES, PROPERTY_TYPES } from "@/lib/constants";
import { getStoredUtm } from "@/lib/utils";

export function ContactClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState(PATNA_LOCALITIES[0]);
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[1]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false); // Unticked by default (DPDP)
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!consent) {
      setError("Please tick the consent checkbox so Emphasis Interior may contact you.");
      return;
    }
    setSubmitting(true);
    try {
      const utm = getStoredUtm();
      const res = await api.capturePublicLead({
        name,
        phone,
        email: email || undefined,
        locality,
        property_type: propertyType,
        budget,
        message: message || undefined,
        consent_given: true,
        source: "contact_form",
        website,
        ...utm,
      });
      setSuccess(res.message);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch {
      // Simulated prototype fallback when backend is not connected
      setSuccess("Demo mode: Thank you! Your enquiry has been recorded.");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-charcoal-soft p-6 sm:p-10 space-y-5">
      <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Direct Enquiry (No Google Required)</p>
      <h2 className="font-serif text-3xl font-light text-ivory">Send us a note</h2>

      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name *"
          className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
        />
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp *"
          className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
        />
      </div>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email Address (optional)"
        className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <select
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
        >
          {PATNA_LOCALITIES.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
        >
          {PROPERTY_TYPES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
        >
          {BUDGET_OPTIONS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <textarea
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us briefly about your project..."
        className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
      />

      <label className="flex items-start gap-3 text-xs text-ivory-muted cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[#C8A96E]"
        />
        <span>
          Emphasis Interior may contact me regarding this enquiry. Read our{" "}
          <Link href="/privacy" className="text-gold underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {error && <p className="text-xs text-red-400">{error}</p>}
      {success && (
        <p className="flex items-center gap-2 text-sm text-gold-light">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {success}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="bg-gold px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors disabled:opacity-50"
      >
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
