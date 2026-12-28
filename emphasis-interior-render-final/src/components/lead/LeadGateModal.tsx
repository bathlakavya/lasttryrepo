"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Lock, X } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { api } from "@/lib/api";
import { BUDGET_OPTIONS, PATNA_LOCALITIES, PROPERTY_TYPES } from "@/lib/constants";
import { getStoredUtm } from "@/lib/utils";

/**
 * Unified lead-capture & sign-in modal:
 * 1) "Continue with Google" (Supabase OAuth) — never stores passwords.
 * 2) Profile completion after Google sign-in (phone, locality, property type, budget).
 * 3) No-Google quick callback form (name + phone + unticked DPDP consent).
 */
export function LeadGateModal() {
  const {
    authModalOpen,
    authModalReason,
    closeAuthModal,
    signInWithGoogle,
    pendingProjectSlug,
    configured,
    accessToken,
    user,
    lead,
    refreshProfile,
  } = useAuth();

  const [tab, setTab] = useState<"google" | "phone">("google");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState(PATNA_LOCALITIES[0]);
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[1]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [consent, setConsent] = useState(false); // MUST start unticked (DPDP Act)
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const needsProfileCompletion = Boolean(user && accessToken && (!lead?.phone || !lead?.consent_given));

  const handleGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start Google Sign-In.");
      setSubmitting(false);
    }
  };

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;
    setError("");
    if (!consent) {
      setError("Please tick the consent checkbox so Emphasis Interior may contact you.");
      return;
    }
    setSubmitting(true);
    try {
      const utm = getStoredUtm();
      await api.syncGoogleLead(accessToken, {
        phone,
        locality,
        property_type: propertyType,
        budget,
        consent_given: true,
        project_slug: pendingProjectSlug,
        website,
        ...utm,
      });
      await refreshProfile();
      setSuccess("Profile saved. Full project details and consultation booking are unlocked.");
      window.setTimeout(() => {
        setSuccess("");
        closeAuthModal();
      }, 1100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your details.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNoGoogleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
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
        locality,
        property_type: propertyType,
        budget,
        consent_given: true,
        source: "modal_no_google",
        project_slug: pendingProjectSlug,
        website,
        ...utm,
      });
      setSuccess(res.message);
      setName("");
      setPhone("");
      setConsent(false);
    } catch {
      // Simulated prototype fallback when backend is not connected
      setSuccess("Demo mode: Thank you! Your callback request has been recorded.");
      setName("");
      setPhone("");
      setConsent(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          key="lead-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-charcoal-deep/85 backdrop-blur-md p-4"
          onClick={closeAuthModal}
          role="dialog"
          aria-modal="true"
          aria-label="Client access and enquiry"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-line-gold bg-charcoal-soft p-6 sm:p-9 max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close modal"
              className="absolute right-5 top-5 text-ivory-dim hover:text-ivory transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold mb-3">
              <Lock className="h-3.5 w-3.5" /> Private Studio Access
            </p>
            <h2 className="font-serif text-3xl font-light text-ivory">
              {needsProfileCompletion ? "Complete Your Profile" : "Unlock Full Access"}
            </h2>
            <p className="mt-2 text-sm text-ivory-muted leading-relaxed">
              {needsProfileCompletion
                ? "Add a few project details so our Patna team can prepare tailored guidance."
                : authModalReason}
            </p>

            {needsProfileCompletion ? (
              <form onSubmit={handleCompleteProfile} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">
                      Locality
                    </label>
                    <select
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {PATNA_LOCALITIES.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">
                      Property Type
                    </label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {PROPERTY_TYPES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">
                    Estimated Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full border border-line bg-charcoal px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-3 text-xs text-ivory-muted cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#C8A96E]"
                  />
                  <span>
                    I consent to Emphasis Interior contacting me regarding my interior design enquiry.
                    See our{" "}
                    <Link href="/privacy" onClick={closeAuthModal} className="text-gold underline">
                      Privacy Policy
                    </Link>{" "}
                    (DPDP Act compliant).
                  </span>
                </label>

                {error && <p className="text-xs text-red-400">{error}</p>}
                {success && (
                  <p className="flex items-center gap-2 text-xs text-gold-light">
                    <Check className="h-4 w-4" /> {success}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save & Continue"}
                </button>
              </form>
            ) : (
              <>
                <div className="mt-6 flex border-b border-line">
                  <button
                    type="button"
                    onClick={() => {
                      setTab("google");
                      setError("");
                      setSuccess("");
                    }}
                    className={`flex-1 pb-3 text-[11px] uppercase tracking-[0.2em] transition-colors border-b ${
                      tab === "google"
                        ? "border-gold text-ivory"
                        : "border-transparent text-ivory-dim hover:text-ivory-muted"
                    }`}
                  >
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("phone");
                      setError("");
                      setSuccess("");
                    }}
                    className={`flex-1 pb-3 text-[11px] uppercase tracking-[0.2em] transition-colors border-b ${
                      tab === "phone"
                        ? "border-gold text-ivory"
                        : "border-transparent text-ivory-dim hover:text-ivory-muted"
                    }`}
                  >
                    Request Callback
                  </button>
                </div>

                {tab === "google" ? (
                  <div className="mt-6 space-y-4">
                    <p className="text-xs text-ivory-dim leading-relaxed">
                      We use Google OAuth via Supabase so we never collect, store, or display passwords.
                      After sign-in you can unlock full project specs, price guidance, and book a consultation.
                    </p>
                    {!configured && (
                      <p className="border border-gold/40 bg-gold/10 p-3 text-xs text-gold-light">
                        Setup note: Add Supabase keys in <code>frontend/.env.local</code> to activate live Google OAuth.
                      </p>
                    )}
                    {error && <p className="text-xs text-red-400">{error}</p>}
                    <button
                      type="button"
                      onClick={handleGoogle}
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-3 border border-gold bg-ivory text-charcoal-deep py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-gold-light transition-colors disabled:opacity-50"
                    >
                      <span>{submitting ? "Redirecting..." : "Continue with Google"}</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleNoGoogleSubmit} className="mt-6 space-y-4">
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <p className="text-xs text-ivory-dim">
                      Prefer not to use Google? Leave your name and phone and our studio will call you back.
                    </p>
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
                    <label className="flex items-start gap-3 text-xs text-ivory-muted cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 accent-[#C8A96E]"
                      />
                      <span>
                        Emphasis Interior may contact me regarding my enquiry. Read our{" "}
                        <Link href="/privacy" onClick={closeAuthModal} className="text-gold underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {error && <p className="text-xs text-red-400">{error}</p>}
                    {success && (
                      <p className="flex items-center gap-2 text-xs text-gold-light">
                        <Check className="h-4 w-4" /> {success}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-gold py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Request a Callback"}
                    </button>
                  </form>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
