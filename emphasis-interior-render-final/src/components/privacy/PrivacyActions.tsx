"use client";

import { useState } from "react";
import { useAuth } from "@/components/lead/AuthProvider";
import { api } from "@/lib/api";

export function PrivacyActions() {
  const { user, accessToken, openAuthModal } = useAuth();
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async (type: "withdraw" | "delete") => {
    if (!accessToken) {
      openAuthModal("Sign in with the Google account linked to your enquiry to manage your DPDP rights.");
      return;
    }
    setBusy(true);
    setStatus("");
    setError("");
    try {
      const res =
        type === "withdraw"
          ? await api.withdrawConsent(accessToken, reason)
          : await api.requestDataDeletion(accessToken, reason);
      setStatus(res.message);
      setReason("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process request.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="border border-line-gold bg-charcoal-soft p-6 sm:p-8 space-y-4">
      <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
        DPDP Act Self-Service Controls
      </p>
      <h3 className="font-serif text-2xl font-light text-ivory">
        Withdraw Consent or Request Data Erasure
      </h3>
      <p className="text-sm text-ivory-muted">
        {user
          ? `Signed in as ${user.email}. You can withdraw contact consent or request permanent erasure of your enquiry record.`
          : "Sign in with the Google account you used on Emphasis Interior to submit an automated consent withdrawal or deletion request."}
      </p>
      <textarea
        rows={2}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Optional note or reason..."
        className="w-full border border-line bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => run("withdraw")}
          className="border border-gold px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-charcoal-deep transition-colors disabled:opacity-50"
        >
          Withdraw Consent
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => run("delete")}
          className="border border-red-400/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-red-300 hover:bg-red-500/20 transition-colors disabled:opacity-50"
        >
          Request Data Deletion
        </button>
      </div>
      {status && <p className="text-xs text-gold-light">{status}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
