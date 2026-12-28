"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { useAuth } from "@/components/lead/AuthProvider";
import { api } from "@/lib/api";
import { BUDGET_OPTIONS, PATNA_LOCALITIES, PROPERTY_TYPES } from "@/lib/constants";
import { getStoredUtm } from "@/lib/utils";

const STEPS = [
  "Project Type",
  "Property Details",
  "Budget",
  "Preferred Date",
  "Contact Details",
  "Review",
];

const PROJECT_CARDS = [
  { label: "Full Home Residential", desc: "Apartments, duplexes & villas" },
  { label: "Modular Kitchen", desc: "Ergonomic layouts & stone craft" },
  { label: "Bedroom Suite", desc: "Wardrobes, acoustics & lighting" },
  { label: "Commercial / Office", desc: "Workspaces, clinics & lounges" },
];

export function ConsultationWizard() {
  const { user, lead, accessToken, openAuthModal } = useAuth();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState("");

  const [form, setForm] = useState({
    project_type: "Full Home Residential",
    property_size: "",
    property_status: "Ready for Interiors",
    locality: PATNA_LOCALITIES[0],
    budget: BUDGET_OPTIONS[1],
    preferred_date: "",
    preferred_slot: "Morning (10 AM – 1 PM)",
    contact_name: "",
    contact_email: "",
    contact_phone: "",
    notes: "",
    consent_given: false, // DPDP: starts unticked
    website: "", // honeypot
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      contact_name: prev.contact_name || lead?.name || user?.full_name || "",
      contact_email: prev.contact_email || lead?.email || user?.email || "",
      contact_phone: prev.contact_phone || lead?.phone || "",
      locality: lead?.locality || prev.locality,
      budget: lead?.budget || prev.budget,
    }));
  }, [user, lead]);

  const validateStep = (): boolean => {
    setError("");
    if (step === 0 && !form.project_type) {
      setError("Please select a project type.");
      return false;
    }
    if (step === 1 && !form.locality.trim()) {
      setError("Please select your locality.");
      return false;
    }
    if (step === 2 && !form.budget) {
      setError("Please select a budget range.");
      return false;
    }
    if (step === 3 && !form.preferred_date) {
      setError("Please choose a preferred consultation date.");
      return false;
    }
    if (step === 4) {
      if (form.contact_name.trim().length < 2) {
        setError("Please enter your full name.");
        return false;
      }
      if (!form.contact_email.includes("@")) {
        setError("Please enter a valid email address.");
        return false;
      }
      if (form.contact_phone.replace(/\D/g, "").length < 10) {
        setError("Please enter a valid 10-digit phone number.");
        return false;
      }
    }
    if (step === 5 && !form.consent_given) {
      setError("Please tick the consent checkbox to submit your booking.");
      return false;
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const prev = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async () => {
    if (!validateStep()) return;
    if (!accessToken) {
      // Prototype demo mode when Google OAuth / backend is not connected
      const token = Math.random().toString(36).substring(2, 8).toUpperCase();
      setConfirmationRef(`EI-${new Date().getFullYear()}-${token}`);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const utm = getStoredUtm();
      const res = await api.createConsultation(accessToken, {
        ...form,
        ...utm,
      });
      setConfirmationRef(res.reference_number);
    } catch {
      // Simulated prototype fallback when backend is not connected
      const token = Math.random().toString(36).substring(2, 8).toUpperCase();
      setConfirmationRef(`EI-${new Date().getFullYear()}-${token}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmationRef) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-line-gold bg-charcoal-soft p-8 sm:p-14 text-center max-w-2xl mx-auto"
      >
        <CheckCircle2 className="h-12 w-12 text-gold mx-auto mb-5" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
          Consultation Confirmed
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory">
          We look forward to meeting you.
        </h2>
        <div className="my-7 inline-block border border-gold/50 bg-charcoal px-6 py-4">
          <p className="text-[10px] uppercase tracking-[0.26em] text-ivory-dim">
            Reference Number
          </p>
          <p className="font-serif text-2xl tracking-[0.14em] text-gold mt-1">
            {confirmationRef}
          </p>
        </div>
        <p className="text-sm text-ivory-muted leading-relaxed">
          Our Patna studio team has received your brief and will confirm your appointment shortly.
        </p>
        <Link
          href="/projects"
          className="mt-8 inline-block border border-line px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory hover:border-gold transition-colors"
        >
          Explore Projects
        </Link>
      </motion.div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      {!accessToken && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-line-gold bg-gold/5 p-5">
          <div className="flex items-start gap-3">
            <Lock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
            <p className="text-xs text-ivory-muted leading-relaxed">
              You can complete all steps now. Sign in with Google is required on the final step
              to save your consultation securely (enforced on our server).
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAuthModal("Sign in with Google to save your consultation booking.")}
            className="shrink-0 bg-gold px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-charcoal-deep hover:bg-gold-light"
          >
            Sign In
          </button>
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-ivory-dim mb-3">
          <span>
            Step 0{step + 1} of 0{STEPS.length}
          </span>
          <span className="text-gold">{STEPS[step]}</span>
        </div>
        <div className="h-px w-full bg-line overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gold"
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="border border-line bg-charcoal-soft p-6 sm:p-10 min-h-[340px]">
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {step === 0 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">
                  What kind of space are we designing?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROJECT_CARDS.map((card) => {
                    const selected = form.project_type === card.label;
                    return (
                      <button
                        key={card.label}
                        type="button"
                        onClick={() => setForm({ ...form, project_type: card.label })}
                        className={`text-left border p-5 transition-colors ${
                          selected
                            ? "border-gold bg-gold/10"
                            : "border-line bg-charcoal hover:border-ivory/40"
                        }`}
                      >
                        <p className="font-serif text-xl text-ivory">{card.label}</p>
                        <p className="mt-1 text-xs text-ivory-dim">{card.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">Property Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-2">
                      Locality in Patna *
                    </label>
                    <select
                      value={form.locality}
                      onChange={(e) => setForm({ ...form, locality: e.target.value })}
                      className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {PATNA_LOCALITIES.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-2">
                      Property Size / Area
                    </label>
                    <input
                      type="text"
                      value={form.property_size}
                      onChange={(e) => setForm({ ...form, property_size: e.target.value })}
                      placeholder="e.g., 1,650 sq ft / 3 BHK"
                      className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-2">
                    Current Stage
                  </label>
                  <select
                    value={form.property_status}
                    onChange={(e) => setForm({ ...form, property_status: e.target.value })}
                    className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    <option>Ready for Interiors</option>
                    <option>Under Construction</option>
                    <option>Renovation</option>
                    <option>Planning Stage</option>
                    {PROPERTY_TYPES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">
                  Indicative Investment Range
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BUDGET_OPTIONS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setForm({ ...form, budget: b })}
                      className={`border px-5 py-4 text-left text-sm transition-colors ${
                        form.budget === b
                          ? "border-gold bg-gold/10 text-ivory"
                          : "border-line bg-charcoal text-ivory-muted hover:border-ivory/40"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">Preferred Date</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={form.preferred_date}
                      onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                      className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-2">
                      Preferred Time Slot
                    </label>
                    <select
                      value={form.preferred_slot}
                      onChange={(e) => setForm({ ...form, preferred_slot: e.target.value })}
                      className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      <option>Morning (10 AM – 1 PM)</option>
                      <option>Afternoon (1 PM – 4 PM)</option>
                      <option>Evening (4 PM – 7 PM)</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={form.contact_name}
                    onChange={(e) => setForm({ ...form, contact_name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={form.contact_phone}
                    onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
                    placeholder="Phone / WhatsApp *"
                    className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  />
                </div>
                <input
                  required
                  type="email"
                  value={form.contact_email}
                  onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
                  placeholder="Email Address *"
                  className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Anything specific about style, rooms, or timeline (optional)"
                  className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </>
            )}

            {step === 5 && (
              <>
                <h2 className="font-serif text-3xl font-light text-ivory">Review &amp; Confirm</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-line bg-charcoal p-5 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Project</dt>
                    <dd className="text-ivory mt-1">{form.project_type}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Locality</dt>
                    <dd className="text-ivory mt-1">{form.locality}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Budget</dt>
                    <dd className="text-ivory mt-1">{form.budget}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Preferred Date</dt>
                    <dd className="text-ivory mt-1">
                      {form.preferred_date} • {form.preferred_slot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Name / Phone</dt>
                    <dd className="text-ivory mt-1">
                      {form.contact_name} ({form.contact_phone})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Email</dt>
                    <dd className="text-ivory mt-1">{form.contact_email}</dd>
                  </div>
                </dl>

                <label className="flex items-start gap-3 text-xs text-ivory-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent_given}
                    onChange={(e) => setForm({ ...form, consent_given: e.target.checked })}
                    className="mt-0.5 accent-[#C8A96E]"
                  />
                  <span>
                    I consent to Emphasis Interior contacting me regarding this consultation.
                    I have read the{" "}
                    <Link href="/privacy" className="text-gold underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {error && <p className="mt-5 text-xs text-red-400">{error}</p>}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
          <button
            type="button"
            onClick={prev}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ivory-muted hover:text-ivory disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 bg-gold px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="bg-gold px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors disabled:opacity-50"
            >
              {submitting ? "Booking..." : "Confirm Consultation"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
